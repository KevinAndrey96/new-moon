import Header from '../../components/Header'
import Footer from '../../components/Footer'
import MeetingRequestForm from '../../components/MeetingRequestForm'
import ColegiosContent from '../../components/institutional/ColegiosContent'
import { outreach } from '../../lib/institutionalData'
import { NAV_LABELS } from '../../lib/constants'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Inclusión y colegios — Acompañamiento psicoeducativo y salud mental | New Moon',
  description:
    'Acompañamiento a colegios e I.E.: bienestar, neuropsicología, PIAR, inclusión y convivencia. Alianza estratégica sin carga de nómina, Bogotá y virtual a nivel nacional.',
}

export default function ColegiosPage() {
  return (
    <>
      <Header />

      <section
        className="hero-wrap hero-wrap-2"
        style={{
          backgroundImage: "url('/images/bg_2.jpg')",
          minHeight: '320px',
          position: 'relative',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div
          className="overlay"
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)' }}
        />
        <div className="container">
          <div className="row no-gutters slider-text align-items-center justify-content-center">
            <div className="col-md-10 ftco-animate text-center py-4">
              <h1 className="mb-3 bread" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)', lineHeight: 1.3 }}>
                {outreach.title}
              </h1>
              <p className="text-white mb-0" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)', fontSize: '1.1rem' }}>
                {outreach.tagline}
              </p>
              <p className="breadcrumbs mt-3">
                <span className="mr-2">
                  <Link href="/" className="text-white">
                    Inicio <i className="ion-ios-arrow-forward" />
                  </Link>
                </span>
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>
                  {NAV_LABELS.colegios} <i className="ion-ios-arrow-forward" />
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ColegiosContent />

      <section className="ftco-intro" style={{ backgroundImage: "url('/images/bg_3.jpg')" }} data-stellar-background-ratio="0.5">
        <div className="overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <h2 style={{ color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>Agendar sesión técnica</h2>
              <p className="mb-0" style={{ color: 'white', textShadow: '1px 1px 2px rgba(0,0,0,0.7)', fontSize: '1.05rem' }}>
                Conversemos 15 minutos para entender su contexto y cómo nuestro modelo se adapta a su institución.
              </p>
            </div>
            <div className="col-md-4 d-flex align-items-center justify-content-center">
              <p className="mb-0">
                <a href="#reunion-colegios" className="btn btn-secondary px-5 py-3" style={{ fontSize: '1rem' }}>
                  Ir al formulario
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="reunion-colegios"
        className="ftco-section ftco-consult ftco-no-pt ftco-no-pb"
        style={{ backgroundImage: "url('/images/bg_5.jpg')" }}
        data-stellar-background-ratio="0.5"
      >
        <div className="container">
          <div className="row justify-content-end">
            <div className="col-md-6 py-5 px-md-5 bg-primary">
              <div className="heading-section heading-section-white ftco-animate mb-5">
                <h2 className="mb-4">Solicite su reunión de 15 minutos</h2>
                <p>
                  Complete el formulario y lo contactaremos para coordinar. Indique su institución y, si aplica, el cargo
                  del contacto.
                </p>
              </div>
              <MeetingRequestForm source="colegios" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
