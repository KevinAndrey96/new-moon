package main

import (
	"bufio"
	"crypto/rand"
	"encoding/base64"
	"encoding/csv"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"log"
	"net/smtp"
	"os"
	"regexp"
	"strings"
	"time"
)

type Colegio struct {
	Nombre    string
	Email     string
	Telefono  string
	Localidad string
}

type EmailConfig struct {
	SMTPHost     string
	SMTPPort     string
	EmailUser    string
	EmailPass    string
	FromName     string
	Subject      string
	DelaySeconds int
}

func main() {
	if err := loadEnvFile(".env.local"); err != nil {
		log.Fatalf("loading .env.local: %v", err)
	}

	fmt.Println("==================================================")
	fmt.Println("Bulk Email Sending System")
	fmt.Println("New Moon Psicología en Evolución S.A.S.")
	fmt.Println("==================================================")
	fmt.Println()

	// Defaults; override with EMAIL_CSV and EMAIL_TEMPLATE in .env.local
	csvPath := getEnvOrDefault("EMAIL_CSV", "colegios_bogota-prod.csv")
	templatePath := getEnvOrDefault("EMAIL_TEMPLATE", "public/emails/colegios-abril/index.html")

	// Check if files exist
	if _, err := os.Stat(csvPath); os.IsNotExist(err) {
		log.Fatalf("Error: CSV file not found: %s", csvPath)
	}

	if _, err := os.Stat(templatePath); os.IsNotExist(err) {
		log.Fatalf("Error: HTML template not found: %s", templatePath)
	}

	fmt.Printf("Files found:\n")
	fmt.Printf("  CSV: %s\n", csvPath)
	fmt.Printf("  Template: %s\n\n", templatePath)

	config, err := getSMTPConfigFromEnv()
	if err != nil {
		log.Fatalf("SMTP config: %v", err)
	}

	subjectTemplate := getEnvOrDefault("EMAIL_SUBJECT", "Alianza institucional: inclusión y bienestar para {{.Nombre}}")

	fmt.Printf("\n==================================================\n")
	fmt.Printf("Configuration:\n")
	fmt.Printf("  Server: %s:%s\n", config.SMTPHost, config.SMTPPort)
	fmt.Printf("  From: %s\n", config.EmailUser)
	fmt.Printf("  Subject: %s\n", subjectTemplate)
	fmt.Printf("==================================================\n\n")

	// Confirm before sending
	reader := bufio.NewReader(os.Stdin)
	fmt.Print("Do you want to continue with sending? (y/n): ")
	confirm, _ := reader.ReadString('\n')
	confirm = strings.TrimSpace(strings.ToLower(confirm))

	if confirm != "y" && confirm != "s" {
		fmt.Println("Sending cancelled.")
		return
	}

	// Process CSV and send emails
	if err := processAndSend(csvPath, templatePath, subjectTemplate, config); err != nil {
		log.Fatalf("processing emails: %v", err)
	}
}

func getEnvOrDefault(key, fallback string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}

	return fallback
}

func loadEnvFile(path string) error {
	data, err := os.ReadFile(path)
	if err != nil {
		return err
	}

	lines := strings.Split(string(data), "\n")
	for _, line := range lines {
		line = strings.TrimSpace(line)
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}

		idx := strings.Index(line, "=")
		if idx <= 0 {
			continue
		}

		key := strings.TrimSpace(line[:idx])
		val := strings.TrimSpace(line[idx+1:])
		if key == "" {
			continue
		}

		os.Setenv(key, val)
	}

	return nil
}

func getSMTPConfigFromEnv() (EmailConfig, error) {
	host := strings.TrimSpace(os.Getenv("SMTP_HOST"))
	port := strings.TrimSpace(os.Getenv("SMTP_PORT"))
	user := strings.TrimSpace(os.Getenv("SMTP_USER"))
	pass := os.Getenv("SMTP_PASSWORD")

	if host == "" {
		return EmailConfig{}, fmt.Errorf("SMTP_HOST not set in .env.local")
	}

	if port == "" {
		port = "587"
	}

	if user == "" {
		return EmailConfig{}, fmt.Errorf("SMTP_USER not set in .env.local")
	}

	if pass == "" {
		return EmailConfig{}, fmt.Errorf("SMTP_PASSWORD not set in .env.local")
	}

	return EmailConfig{
		SMTPHost:     host,
		SMTPPort:     port,
		EmailUser:    user,
		EmailPass:    pass,
		FromName:     "New Moon Psicología en Evolución S.A.S.",
		DelaySeconds: 2,
	}, nil
}

func loadTemplate(path string) (string, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return "", fmt.Errorf("error reading template: %v", err)
	}
	return string(content), nil
}

func parseEmailList(raw string) []string {
	parts := strings.Split(raw, ";")
	list := make([]string, 0, len(parts))
	for _, p := range parts {
		e := strings.TrimSpace(p)
		if e != "" {
			list = append(list, e)
		}
	}

	return list
}

// personalizeTemplate replaces text placeholders and a per-row Google Analytics / utm_id token.
// The HTML should contain utm_id=em_salt_ie2026ab01 once; it becomes em_s2026ab_r00007 per CSV row
// (same for all To: addresses in that row) so you can attribute sessions in GA4 to the list row.
func personalizeTemplate(templateStr string, colegio Colegio, csvRow int) string {
	personalized := templateStr

	trackingUTMID := fmt.Sprintf("em_s2026ab_r%05d", csvRow)

	// Same salt string as in public/emails/colegios-abril/index.html — keep in sync
	personalized = strings.ReplaceAll(personalized, "em_salt_ie2026ab01", trackingUTMID)

	// Optional placeholders in template body
	personalized = strings.ReplaceAll(personalized, "[Nombre del Colegio]", colegio.Nombre)
	personalized = strings.ReplaceAll(personalized, "[Teléfono de Contacto]", colegio.Telefono)
	personalized = strings.ReplaceAll(personalized, "[Correo Electrónico]", colegio.Email)
	personalized = strings.ReplaceAll(personalized, "[Localidad]", colegio.Localidad)

	return personalized
}

func createSubject(subjectTemplate string, colegio Colegio) string {
	subject := subjectTemplate
	subject = strings.ReplaceAll(subject, "{{.Nombre}}", colegio.Nombre)
	return subject
}

var (
	htmlTagRe    = regexp.MustCompile(`<[^>]*>`)
	whitespaceRe = regexp.MustCompile(`\s+`)
)

func htmlToPlainText(html string) string {
	s := htmlTagRe.ReplaceAllString(html, " ")
	s = whitespaceRe.ReplaceAllString(s, " ")

	return strings.TrimSpace(s)
}

func base64Wrap(s string) string {
	const lineLen = 76
	var b strings.Builder
	for i := 0; i < len(s); i += lineLen {
		end := i + lineLen
		if end > len(s) {
			end = len(s)
		}
		b.WriteString(s[i:end])
		if end < len(s) {
			b.WriteString("\r\n")
		}
	}

	return b.String()
}

func generateMessageID(host string) string {
	b := make([]byte, 8)
	if _, err := rand.Read(b); err != nil {
		return fmt.Sprintf("<%d@%s>", time.Now().UnixNano(), host)
	}

	return fmt.Sprintf("<%d.%s@%s>", time.Now().UnixNano(), hex.EncodeToString(b), host)
}

func buildMessage(from, to, subject, htmlBody string) []byte {
	plainBody := htmlToPlainText(htmlBody)
	boundaryBytes := make([]byte, 16)
	if _, err := rand.Read(boundaryBytes); err != nil {
		boundaryBytes = []byte(fmt.Sprintf("%d", time.Now().UnixNano()))
	}

	boundary := "bound_" + hex.EncodeToString(boundaryBytes)
	date := time.Now().Format(time.RFC1123Z)
	messageID := generateMessageID("nmpsicologiaenevolucion.com")
	unsubscribeMailto := "mailto:info@nmpsicologiaenevolucion.com?subject=Baja%20env%C3%ADos%20colegios"

	plainB64 := base64.StdEncoding.EncodeToString([]byte(plainBody))
	htmlB64 := base64.StdEncoding.EncodeToString([]byte(htmlBody))

	var b strings.Builder
	b.WriteString("From: " + from + "\r\n")
	b.WriteString("To: " + to + "\r\n")
	b.WriteString("Subject: " + subject + "\r\n")
	b.WriteString("Date: " + date + "\r\n")
	b.WriteString("Message-ID: " + messageID + "\r\n")
	b.WriteString("Reply-To: " + from + "\r\n")
	b.WriteString("List-Unsubscribe: <" + unsubscribeMailto + ">\r\n")
	b.WriteString("MIME-Version: 1.0\r\n")
	b.WriteString("Content-Type: multipart/alternative; boundary=\"" + boundary + "\"\r\n")
	b.WriteString("\r\n--" + boundary + "\r\n")
	b.WriteString("Content-Type: text/plain; charset=UTF-8\r\n")
	b.WriteString("Content-Transfer-Encoding: base64\r\n")
	b.WriteString("\r\n" + base64Wrap(plainB64) + "\r\n")
	b.WriteString("--" + boundary + "\r\n")
	b.WriteString("Content-Type: text/html; charset=UTF-8\r\n")
	b.WriteString("Content-Transfer-Encoding: base64\r\n")
	b.WriteString("\r\n" + base64Wrap(htmlB64) + "\r\n")
	b.WriteString("--" + boundary + "--\r\n")

	return []byte(b.String())
}

func sendEmail(config EmailConfig, toEmail string, subject string, htmlBody string) error {
	auth := smtp.PlainAuth("", config.EmailUser, config.EmailPass, config.SMTPHost)
	from := fmt.Sprintf("%s <%s>", config.FromName, config.EmailUser)
	message := buildMessage(from, toEmail, subject, htmlBody)
	addr := fmt.Sprintf("%s:%s", config.SMTPHost, config.SMTPPort)

	return smtp.SendMail(addr, auth, config.EmailUser, []string{toEmail}, message)
}

func processAndSend(csvPath, templatePath, subjectTemplate string, config EmailConfig) error {
	// Load template
	templateStr, err := loadTemplate(templatePath)
	if err != nil {
		return err
	}

	// Open CSV
	file, err := os.Open(csvPath)
	if err != nil {
		return fmt.Errorf("opening csv: %w", err)
	}
	defer file.Close()

	reader := csv.NewReader(file)
	reader.Comma = ','

	// Read header
	headers, err := reader.Read()
	if err != nil {
		return fmt.Errorf("reading csv headers: %w", err)
	}

	// Create column index map
	colIndex := make(map[string]int)
	for i, header := range headers {
		colIndex[strings.ToLower(strings.TrimSpace(header))] = i
	}

	// Counters and report
	sentCount := 0
	errorCount := 0
	skippedCount := 0
	rowNum := 0
	var errorLines []string

	fmt.Println("\nStarting email sending...")

	// Process each row
	for {
		record, err := reader.Read()
		if err != nil {
			if errors.Is(err, io.EOF) {
				break
			}

			return fmt.Errorf("csv read row: %w", err)
		}

		rowNum++

		// Extract school data
		colegio := Colegio{}

		if idx, ok := colIndex["nombre_colegio"]; ok && idx < len(record) {
			colegio.Nombre = strings.TrimSpace(record[idx])
		}

		if idx, ok := colIndex["email"]; ok && idx < len(record) {
			colegio.Email = strings.TrimSpace(record[idx])
		}

		if idx, ok := colIndex["telefono"]; ok && idx < len(record) {
			colegio.Telefono = strings.TrimSpace(record[idx])
		}

		if idx, ok := colIndex["localidad"]; ok && idx < len(record) {
			colegio.Localidad = strings.TrimSpace(record[idx])
		}

		// Validate email exists and split multiple addresses (separated by ;)
		rawEmail := strings.TrimSpace(colegio.Email)
		if rawEmail == "" {
			fmt.Printf("⚠ Skipped (no email): %s\n", colegio.Nombre)
			skippedCount++
			continue
		}

		emails := parseEmailList(rawEmail)
		if len(emails) == 0 {
			fmt.Printf("⚠ Skipped (no valid email): %s\n", colegio.Nombre)
			skippedCount++
			continue
		}

		// Personalize template and subject once per row (rowNum matches CSV data rows)
		htmlBody := personalizeTemplate(templateStr, colegio, rowNum)
		subject := createSubject(subjectTemplate, colegio)

		for _, to := range emails {
			if err := sendEmail(config, to, subject, htmlBody); err != nil {
				fmt.Printf("✗ Error sending to %s (%s): %v\n", to, colegio.Nombre, err)
				errorCount++
				errorLines = append(errorLines, fmt.Sprintf("row %d | %s | %s | %v", rowNum, to, colegio.Nombre, err))
			} else {
				fmt.Printf("✓ Sent to: %s (%s)\n", to, colegio.Nombre)
				sentCount++
			}

			time.Sleep(time.Duration(config.DelaySeconds) * time.Second)
		}
	}

	// Summary
	fmt.Printf("\n%s\n", strings.Repeat("=", 50))
	fmt.Printf("Summary:\n")
	fmt.Printf("  Sent: %d\n", sentCount)
	fmt.Printf("  Errors: %d\n", errorCount)
	fmt.Printf("  Skipped (no email): %d\n", skippedCount)
	fmt.Printf("%s\n", strings.Repeat("=", 50))

	if err := writeReport(errorLines, sentCount, errorCount, skippedCount); err != nil {
		log.Printf("writing report file: %v", err)
	}

	return nil
}

func writeReport(failed []string, sentCount, errorCount, skippedCount int) error {
	name := fmt.Sprintf("email_report_%s.txt", time.Now().Format("20060102_150405"))
	f, err := os.Create(name)
	if err != nil {
		return err
	}
	defer f.Close()

	b := strings.Builder{}
	b.WriteString(fmt.Sprintf("Email send report — %s\n", time.Now().Format("2006-01-02 15:04:05")))
	b.WriteString(strings.Repeat("=", 60) + "\n\n")
	b.WriteString(fmt.Sprintf("Summary: sent=%d errors=%d skipped=%d\n\n", sentCount, errorCount, skippedCount))
	b.WriteString("--- ERRORS ---\n")
	for _, line := range failed {
		b.WriteString(line + "\n")
	}
	b.WriteString("\n")

	_, err = f.WriteString(b.String())

	return err
}
