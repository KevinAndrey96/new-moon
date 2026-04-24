export const COLORS = {
  primary: '#1e3a5f',
  secondary: '#ff6b35',
  success: '#2ecc71',
  info: '#3498db',
  warning: '#f1c40f',
  danger: '#dc3545',
  light: '#f8f9fa',
  dark: '#333333',
  white: '#ffffff',
  text: '#666666',
  textLight: '#999999',
} as const

export const GRADIENTS = {
  primary: 'linear-gradient(135deg, #1e3a5f 0%, #ff6b35 100%)',
  primaryReverse: 'linear-gradient(135deg, #ff6b35 0%, #1e3a5f 100%)',
  success: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)',
  info: 'linear-gradient(135deg, #1e3a5f 0%, #3498db 100%)',
  warning: 'linear-gradient(135deg, #f1c40f 0%, #f39c12 100%)',
} as const

export const SHADOWS = {
  small: '0 3px 10px rgba(0,0,0,0.1)',
  medium: '0 5px 15px rgba(0,0,0,0.1)',
  large: '0 10px 30px rgba(0,0,0,0.2)',
  text: '2px 2px 4px rgba(0,0,0,0.8)',
  textStrong: '2px 2px 4px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.5)',
} as const

export const SPACING = {
  xs: '0.5rem',
  sm: '1rem',
  md: '1.5rem',
  lg: '2rem',
  xl: '3rem',
} as const

export const BORDER_RADIUS = {
  small: '8px',
  medium: '10px',
  large: '15px',
  round: '50%',
} as const

export const CONTACT_INFO = {
  address: 'Calle 103 # 14a-53, Of. 303, Bogotá',
  addressFull: 'Calle 103 # 14a-53, Of. 303\nEdificio Bogotá Business Center\nBogotá',
  email: 'info@nmpsicologiaenevolucion.com',
  phone: '+57 311 294 0918',
  phoneLink: 'tel:+573112940918',
  emailLink: 'mailto:info@nmpsicologiaenevolucion.com',
  mapsLink: 'https://maps.app.goo.gl/Sd3o52KcQo84pDrb6',
  schedule: 'Lunes - Viernes\n9:00 AM - 6:00 PM\nPresencial y Virtual',
  whatsapp: '+57 320 8355239',
  whatsappNumber: '573208355239',
  whatsappMessage: 'Hola, deseo más información sobre New Moon Psicología en Evolución',
} as const

/** CTA for institutional visitors (aligns with public phone 311) */
export const INSTITUTIONAL_CTA = {
  whatsappNumber: '573112940918' as const,
  whatsappMessage: 'Hola, representamos una institución educativa y deseamos orientación sobre consultoría e inclusión escolar con New Moon' as const,
} as const

export function buildPortfolioRequestMailto(): string {
  const subject = 'Solicitud portafolio para instituciones'
  const body = `Buen día, solicito el portafolio de servicios institucionales.

Institución:
Nombre y cargo del contacto:
`
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Canonical path for the institutional / schools offering (B2B). Keep stable for SEO and shared links.
 */
export const ROUTES = {
  home: '/',
  nosotros: '/nosotros',
  colegios: '/colegios',
  empresas: '/empresas',
  contact: '/contact',
} as const

/** Main navigation and footer copy for the schools section (path remains ROUTES.colegios) */
export const NAV_LABELS = {
  colegios: 'Inclusión y colegios',
} as const

export const COMPANY = {
  name: 'New Moon Psicología en Evolución S.A.S.',
  nameShort: 'New Moon',
  tagline: 'Evolucionamos contigo hacia tu Bienestar Integral',
} as const

