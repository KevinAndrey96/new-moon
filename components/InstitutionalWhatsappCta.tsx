'use client'

import type { CSSProperties } from 'react'
import { INSTITUTIONAL_CTA } from '../lib/constants'
import { trackEvent } from '../lib/analytics'

type Props = {
  className?: string
  style?: CSSProperties
}

export default function InstitutionalWhatsappCta({ className, style }: Props) {
  const href = `https://wa.me/${INSTITUTIONAL_CTA.whatsappNumber}?text=${encodeURIComponent(INSTITUTIONAL_CTA.whatsappMessage)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? 'btn text-white px-3 py-3 d-inline-flex align-items-center justify-content-center'}
      style={{ background: '#25D366', fontWeight: 600, borderRadius: 8, border: 'none', ...style }}
      aria-label="Abrir consultoría para colegios en WhatsApp"
      onClick={() => {
        trackEvent('whatsapp_click', {
          event_category: 'contact',
          event_label: 'whatsapp_institutional_cta',
        })
      }}
    >
      <span className="mr-2" aria-hidden></span> Consultoría para colegios
    </a>
  )
}
