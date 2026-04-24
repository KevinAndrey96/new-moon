import type { CSSProperties } from 'react'
import Link from 'next/link'
import { outreach, portfolio } from '../../lib/institutionalData'
import { buildPortfolioRequestMailto, COLORS, GRADIENTS, ROUTES } from '../../lib/constants'
import InstitutionalWhatsappCta from '../InstitutionalWhatsappCta'

const cardStyle: CSSProperties = {
  borderRadius: 10,
  boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
}

const ctaButtonMinHeight = 76
const ctaButtonRadius = 8
const ctaButtonClass =
  'btn w-100 d-flex align-items-center justify-content-center text-center px-2'

export default function ColegiosContent() {
  return (
    <>
      <section
        className="ftco-section"
        style={{ marginTop: '1.75rem', paddingTop: '0.25rem', paddingBottom: '0' }}
      >
        <div className="container">
          <div className="row g-3 justify-content-center mb-4">
            <div className="col-12 col-md-4 d-flex">
              <Link
                href={ROUTES.contact}
                className={`${ctaButtonClass} btn-secondary`}
                style={{ minHeight: ctaButtonMinHeight, borderRadius: ctaButtonRadius, fontWeight: 600 }}
              >
                Contacto general
              </Link>
            </div>
            <div className="col-12 col-md-4 d-flex">
              <a
                href={buildPortfolioRequestMailto()}
                className={`${ctaButtonClass} text-white`}
                style={{
                  minHeight: ctaButtonMinHeight,
                  borderRadius: ctaButtonRadius,
                  background: 'var(--nm-navy, #1e3a5f)',
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  lineHeight: 1.3,
                }}
              >
                Solicitar portafolio para colegios
              </a>
            </div>
            <div className="col-12 col-md-4 d-flex">
              <InstitutionalWhatsappCta
                className={`${ctaButtonClass} text-white`}
                style={{ minHeight: ctaButtonMinHeight, fontWeight: 600, fontSize: '0.9rem' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section bg-light">
        <div className="container">
          <div className="row justify-content-center mb-4">
            <div className="col-md-10 text-center heading-section ftco-animate">
              <h2 className="mb-3">{outreach.problem.title}</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-8 mx-auto">
              <ul className="list-unstyled" style={{ lineHeight: 1.8 }}>
                {outreach.problem.items.map((item) => (
                  <li key={item} className="mb-3 pl-3" style={{ borderLeft: `4px solid ${COLORS.secondary}` }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          <div className="row">
            <div className="col-md-10 mx-auto text-center mb-4">
              <h2 className="mb-3">{outreach.solution.title}</h2>
              <p style={{ textAlign: 'justify', fontSize: '1.05rem' }}>{outreach.solution.intro}</p>
            </div>
          </div>
          <div className="row">
            {outreach.solution.pillars.map((p) => (
              <div key={p.title} className="col-md-6 ftco-animate mb-3">
                <div className="bg-white p-4 h-100" style={cardStyle}>
                  <h3 className="mb-3" style={{ color: COLORS.primary, fontSize: '1.15rem' }}>
                    {p.title}
                  </h3>
                  <p className="mb-0" style={{ textAlign: 'justify' }}>
                    {p.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <h2 className="mb-4 text-center">{outreach.strategic_action_lines.title}</h2>
          <div className="row">
            {outreach.strategic_action_lines.items.map((line) => (
              <div key={line.name} className="col-md-6 col-lg-4 ftco-animate mb-3">
                <div className="bg-white p-3 h-100" style={cardStyle}>
                  <h4 className="mb-2" style={{ color: COLORS.secondary, fontSize: '1.05rem' }}>
                    {line.name}
                  </h4>
                  <p className="mb-0" style={{ fontSize: '0.95rem', textAlign: 'justify' }}>
                    {line.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          <h2 className="mb-4 text-center">{outreach.benefits.title}</h2>
          <div className="row">
            {outreach.benefits.segments.map((s) => (
              <div key={s.segment} className="col-md-6 ftco-animate mb-3">
                <div
                  className="p-4 h-100"
                  style={{ borderRadius: 10, background: GRADIENTS.primary, color: '#ffffff' }}
                >
                  <h3
                    className="mb-3"
                    style={{
                      fontSize: '1.2rem',
                      color: '#ffffff',
                      fontWeight: 700,
                      textShadow: '0 1px 2px rgba(0,0,0,0.35)',
                    }}
                  >
                    {s.segment}
                  </h3>
                  <p className="mb-0" style={{ textAlign: 'justify', color: 'rgba(255,255,255,0.95)' }}>
                    {s.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <h2 className="mb-3 text-center">{portfolio.presentation.title}</h2>
          {portfolio.presentation.paragraphs.map((p, i) => (
            <p key={i} className="mb-3" style={{ textAlign: 'justify', maxWidth: 900, margin: '0 auto' }}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          <h2 className="mb-3" style={{ color: COLORS.primary }}>{portfolio.legal_framework.title}</h2>
          <p className="mb-4" style={{ textAlign: 'justify' }}>{portfolio.legal_framework.intro}</p>
          <div className="row">
            {portfolio.legal_framework.items.map((it) => (
              <div key={it.ref} className="col-md-6 mb-3">
                <div className="p-3 h-100 bg-light" style={{ borderRadius: 8, borderLeft: `4px solid ${COLORS.secondary}` }}>
                  <strong className="d-block mb-1" style={{ color: COLORS.primary }}>{it.ref}</strong>
                  <span style={{ fontSize: '0.95rem' }}>{it.summary}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <h2 className="mb-4 text-center">{portfolio.action_axes.title}</h2>
          <div className="row">
            {portfolio.action_axes.axes.map((ax) => (
              <div key={ax.id} className="col-md-6 mb-4">
                <div className="bg-white p-4 h-100" style={cardStyle}>
                  <h3 className="mb-2" style={{ fontSize: '1.1rem', color: COLORS.primary }}>
                    {ax.id}. {ax.title}
                  </h3>
                  <p className="mb-0" style={{ textAlign: 'justify' }}>{ax.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          <h2 className="mb-3 text-center" style={{ maxWidth: 800, margin: '0 auto' }}>
            {portfolio.professional_network.title}
          </h2>
          <h3 className="h5 mb-2 text-center">{portfolio.professional_network.specialized_services.title}</h3>
          <p className="text-center text-muted mb-2">{portfolio.professional_network.specialized_services.anchor_disciplines}</p>
          <ul className="mb-4" style={{ maxWidth: 640, margin: '0 auto' }}>
            {portfolio.professional_network.specialized_services.items.map((line) => (
              <li key={line} className="mb-1">{line}</li>
            ))}
          </ul>
          <div className="row">
            {portfolio.professional_network.additional_areas.map((area) => (
              <div key={area.label} className="col-md-4 mb-3">
                <div className="p-3 bg-light h-100" style={{ borderRadius: 8 }}>
                  <h4 className="h6" style={{ color: COLORS.secondary }}>{area.label}</h4>
                  <p className="mb-0 small" style={{ textAlign: 'justify' }}>{area.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <h2 className="mb-4 text-center">{portfolio.alliance_benefits.title}</h2>
          <div className="row">
            {portfolio.alliance_benefits.items.map((b) => (
              <div key={b.title} className="col-md-6 mb-3">
                <div className="d-flex" style={{ gap: '0.75rem' }}>
                  <span style={{ color: COLORS.secondary, fontSize: '1.25rem' }}>✓</span>
                  <div>
                    <strong className="d-block" style={{ color: COLORS.primary }}>{b.title}</strong>
                    <span style={{ fontSize: '0.95rem' }}>{b.text}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {portfolio.alliance_benefits.closing && (
            <p className="text-center text-muted small mt-4 mb-0">{portfolio.alliance_benefits.closing}</p>
          )}
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          <div className="row">
            <div className="col-md-8 mx-auto">
              <h2 className="mb-3 text-center">Para instituciones y alianzas</h2>
              <p className="mb-4" style={{ textAlign: 'justify' }}>{outreach.call_to_action.quote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section bg-light" style={{ borderTop: '1px solid #dee2e6' }}>
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-3 mb-md-0">
              <h3 className="h4" style={{ color: COLORS.primary }}>Contacto</h3>
              <p className="mb-1 small">
                <a href={`mailto:${outreach.contact.email}`}>{outreach.contact.email}</a>
              </p>
              <p className="mb-1 small">
                <a href={`tel:${outreach.contact.phone.replace(/\s/g, '')}`}>{outreach.contact.phone}</a>
              </p>
              <p className="mb-0 small text-muted">{outreach.contact.coverage}</p>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <h3 className="h4" style={{ color: COLORS.primary }}>Sedes y cobertura</h3>
              <p className="mb-0 small" style={{ textAlign: 'justify' }}>{portfolio.contact_block.locations}</p>
              <p className="mb-0 small mt-2">Web: {portfolio.contact_block.web}</p>
            </div>
            <div className="col-md-4">
              <h3 className="h4" style={{ color: COLORS.primary }}>{portfolio.lead_professional.role}</h3>
              <h4 className="h5 mb-2" style={{ fontSize: '1.05rem' }}>{portfolio.lead_professional.name}</h4>
              <p className="mb-0 small" style={{ textAlign: 'justify' }}>{portfolio.lead_professional.bio}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
