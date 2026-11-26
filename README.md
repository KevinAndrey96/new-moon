# New Moon Psicología: sitio institucional en Next.js con formularios y campañas de correo

[![Next.js](https://img.shields.io/badge/Next.js-13.5-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Nodemailer](https://img.shields.io/badge/Correo-Nodemailer-22b573)](https://nodemailer.com/)
[![Go](https://img.shields.io/badge/Go-envio%20masivo-00ADD8?logo=go&logoColor=white)](https://go.dev/)

Sitio web de New Moon, un servicio de psicología con enfoque en inclusión, neurodiversidad y salud mental. Presenta los servicios para familias, empresas y colegios, recibe solicitudes por formulario y permite enviar campañas de correo a instituciones educativas.

## Qué problema resuelve

Unifica en un solo proyecto la presencia web del servicio, la captación de contactos y reuniones, y la comunicación masiva con colegios de Bogotá, con trazabilidad de cada envío.

## Funcionalidades

- **Sitio institucional**: inicio, nosotros, empresas y colegios, con contenido y precios cargados desde archivos JSON (`data/`).
- **Formularios**: contacto y solicitud de reunión, enviados por SMTP con Nodemailer (`/api/contact` y `/api/meeting-request`).
- **Restricción por país**: con `RESTRICT_COUNTRY=true`, el middleware bloquea el acceso de IP que no sean de Colombia.
- **Analítica y mapa**: Google Analytics y Google Maps opcionales.
- **Campañas de correo** (`/emails` y `send_emails.go`): programa en Go que envía una plantilla HTML a cada colegio de un CSV por SMTP, con asunto personalizado, parámetros de seguimiento por fila y un reporte de envíos.
- **Despliegue en cPanel**: `create-deploy-zip.sh` empaqueta el servidor `standalone` de Next.js (ver `DEPLOYMENT_GUIDE_CPANEL.md`).

## Estructura

```
.
├── app/                      # Rutas: /, /nosotros, /empresas, /colegios, /contact, /emails y /api
├── components/               # Componentes de interfaz y formularios
├── data/                     # Contenido, portafolio y precios en JSON
├── lib/                      # Correo, analítica, constantes y datos institucionales
├── middleware.ts             # Restricción opcional por país
├── website/                  # Plantilla estática de origen (CSS, JS, imágenes, fuentes)
├── public/                   # Recursos servidos por Next.js
├── send_emails.go            # Envío masivo de correos a colegios desde un CSV
├── colegios_bogota*.csv      # Listas de contactos institucionales
├── create-deploy-zip.sh      # Paquete de despliegue para cPanel
└── DEPLOYMENT_GUIDE_CPANEL.md
```

## Requisitos

- Node.js 18 o superior.
- Una cuenta SMTP para los formularios y el envío masivo.
- Go, solo si vas a usar el envío masivo de correos.

## Ejecución local

```bash
git clone git@github.com:KevinAndrey96/new-moon.git
cd new-moon
npm install
cp .env.local.example .env.local
```

Completa en `.env.local` los datos SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`) y, si los usas, `NEXT_PUBLIC_GA_ID` y `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`. Luego:

```bash
npm run dev
```

Abre `http://localhost:3000`. Para producción: `npm run build` y `npm run start`.

### Envío masivo de correos

```bash
go run send_emails.go
```

Usa por defecto `colegios_bogota-prod.csv` y la plantilla `public/emails/colegios-abril/index.html`; puedes cambiarlos con `EMAIL_CSV`, `EMAIL_TEMPLATE` y `EMAIL_SUBJECT` en `.env.local`.

## Seguridad

Las credenciales SMTP y las llaves de servicios se leen del entorno y `.env.local` no se versiona. Si usas Google Maps en el navegador, restringe la llave por dominio en Google Cloud.

## Licencia

Sin licencia de código abierto. Todos los derechos reservados.
