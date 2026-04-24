import type { Metadata } from 'next'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'
import { NAV_LABELS, ROUTES } from '../lib/constants'

export const metadata: Metadata = {
  title: 'New Moon | Inclusión escolar, neurodiversidad y salud mental',
  description:
    'Aliado técnico para colegios: PIAR, Dec. 1421, neuropsicología y red de bienestar. Atención a familias. Bogotá y virtual a nivel nacional.',
}

export default function Home() {
  return (
    <>
      <Header />

      <section className="home-slider owl-carousel" style={{ minHeight: '560px', position: 'relative' }}>
        <div
          className="slider-item"
          style={{
            backgroundImage: 'url(/images/bg_1.jpg)',
            minHeight: '560px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            position: 'relative',
          }}
        >
          <div
            className="overlay"
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: '#000', opacity: 0.35 }}
          />
          <div className="container">
            <div className="row no-gutters slider-text align-items-center justify-content-center" data-scrollax-parent="true">
              <div className="col-md-10 col-lg-9 text-center ftco-animate">
                <h1
                  className="mb-3"
                  style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.85), 0 0 10px rgba(0,0,0,0.5)', lineHeight: 1.25 }}
                >
                  Expertos en <span>inclusión y neurodiversidad</span> escolar
                </h1>
                <p
                  className="mb-4"
                  style={{
                    color: '#ffffff',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                    fontSize: '1.1rem',
                    lineHeight: 1.5,
                  }}
                >
                  Sustento científico para PIAR, cumplimiento normativo (Dec. 1421) y acompañamiento a docentes. Su
                  institución gana criterio clínico sin ampliar nómina.
                </p>
                <p className="d-flex flex-wrap justify-content-center" style={{ gap: '0.75rem' }}>
                  <Link href={ROUTES.colegios} className="btn btn-secondary px-4 py-3">
                    {NAV_LABELS.colegios}
                  </Link>
                  <Link href={ROUTES.contact} className="btn btn-outline-light px-4 py-3" style={{ borderWidth: 2 }}>
                    Atención familias
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="slider-item"
          style={{
            backgroundImage: 'url(/images/bg_2.jpg)',
            minHeight: '560px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            position: 'relative',
          }}
        >
          <div
            className="overlay"
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: '#000', opacity: 0.3 }}
          />
          <div className="container">
            <div className="row no-gutters slider-text align-items-center justify-content-center" data-scrollax-parent="true">
              <div className="col-md-8 text-center ftco-animate">
                <h1 className="mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.5)' }}>
                  Bienestar integral <span>para usted y su familia</span>
                </h1>
                <p
                  className="mb-4"
                  style={{ color: '#ffffff', textShadow: '2px 2px 4px rgba(0,0,0,0.8)', fontSize: '18px' }}
                >
                  Evaluación neuropsicológica, psicología, rehabilitación y acompañamiento. Presencial en Bogotá y
                  virtual en todo el país.
                </p>
                <p>
                  <Link href={ROUTES.contact} className="btn btn-secondary px-4 py-3 mt-1">
                    Agendar consulta
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section ftco-no-pt ftc-no-pb">
        <div className="container">
          <div className="row justify-content-center mb-3">
            <div className="col-md-10 text-center heading-section">
              <h2 className="mb-2">Nuestras soluciones</h2>
              <p className="text-muted">Dos formas de trabajar con New Moon, con el mismo rigor clínico</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 ftco-animate mb-3 mb-md-0">
              <div
                className="p-4 h-100"
                style={{
                  borderRadius: 12,
                  border: '1px solid #dee2e6',
                  background: 'var(--nm-surface, #f8f9fa)',
                }}
              >
                <h3 className="h4 mb-3" style={{ color: 'var(--nm-navy, #1e3a5f)' }}>
                  Para instituciones
                </h3>
                <ul className="pl-3 mb-4" style={{ lineHeight: 1.7 }}>
                  <li className="mb-2">Gestión y sustento de PIAR y adecuación curricular</li>
                  <li className="mb-2">Alineación con el marco de inclusión (p. ej. Dec. 1421)</li>
                  <li className="mb-2">Red de bienestar, escuela de padres y, cuando aplica, flexibilidad con colegio virtual aliado</li>
                  <li>Capacitación a docentes y acompañamiento a convivencia</li>
                </ul>
                <Link href={ROUTES.colegios} className="btn btn-primary" style={{ background: 'var(--nm-navy, #1e3a5f)', border: 'none' }}>
                  Ver {NAV_LABELS.colegios}
                </Link>
              </div>
            </div>
            <div className="col-md-6 ftco-animate">
              <div
                className="p-4 h-100"
                style={{
                  borderRadius: 12,
                  border: '1px solid #dee2e6',
                }}
              >
                <h3 className="h4 mb-3" style={{ color: 'var(--nm-navy, #1e3a5f)' }}>
                  Para familias
                </h3>
                <ul className="pl-3 mb-4" style={{ lineHeight: 1.7 }}>
                  <li className="mb-2">Evaluación neuropsicológica y perfiles de aprendizaje</li>
                  <li className="mb-2">Psicoterapia y acompañamiento emocional</li>
                  <li className="mb-2">Rehabilitación cognitiva y estimulación</li>
                  <li>Orientación y escuela de padres</li>
                </ul>
                <Link href={ROUTES.contact} className="btn btn-secondary px-4 py-2">
                  Ir a contacto
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-services ftco-no-pb">
        <div className="container-wrap">
          <div className="row no-gutters">
            <div className="col-12 text-center py-3 bg-white">
              <h3 className="h5 mb-0" style={{ color: 'var(--nm-navy, #1e3a5f)' }}>
                Especialidades clínicas
              </h3>
            </div>
            <div className="col-md-3 d-flex services align-self-stretch pb-4 px-4 ftco-animate bg-primary">
              <div className="media block-6 d-block text-center">
                <div className="icon d-flex justify-content-center align-items-center">
                  <span className="flaticon-reading" />
                </div>
                <div className="media-body p-2 mt-3">
                  <h3 className="heading">NEUROPSICOLOGÍA</h3>
                  <p>Evaluación y rehabilitación neuropsicológica; funciones cognitivas, atención y memoria.</p>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex services align-self-stretch pb-4 px-4 ftco-animate bg-tertiary">
              <div className="media block-6 d-block text-center">
                <div className="icon d-flex justify-content-center align-items-center">
                  <span className="flaticon-teacher" />
                </div>
                <div className="media-body p-2 mt-3">
                  <h3 className="heading">PSICOLOGÍA</h3>
                  <p>Acompañamiento emocional y familiar con enfoque basado en evidencia.</p>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex services align-self-stretch pb-4 px-4 ftco-animate bg-fifth">
              <div className="media block-6 d-block text-center">
                <div className="icon d-flex justify-content-center align-items-center">
                  <span className="flaticon-books" />
                </div>
                <div className="media-body p-2 mt-3">
                  <h3 className="heading">SUEROTERAPIA</h3>
                  <p>Complemento para el equilibrio mente-cuerpo en el proceso de bienestar.</p>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex services align-self-stretch pb-4 px-4 ftco-animate bg-quarternary">
              <div className="media block-6 d-block text-center">
                <div className="icon d-flex justify-content-center align-items-center">
                  <span className="flaticon-diploma" />
                </div>
                <div className="media-body p-2 mt-3">
                  <h3 className="heading">INTERVENCIÓN</h3>
                  <p>Planes de intervención personalizados para niños, adolescentes y familias.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section ftco-no-pt ftc-no-pb">
        <div className="container">
          <div className="row">
            <div className="col-md-7 mx-auto text-center py-5 ftco-animate">
              <h2 className="mb-3">¿Quiénes somos?</h2>
              <p style={{ textAlign: 'justify' }}>
                Somos un equipo de salud mental enfocado en criterio clínico, baremos y acuerdo con su institución o
                familia. Combinamos neuropsicología, psicología e intervención integral; en educación, actuamos como
                brazo técnico de la inclusión. Conozca nuestro modelo, equipo y propuesta de valor.
              </p>
              <Link href={ROUTES.nosotros} className="btn btn-secondary px-4 py-3 mt-2">
                Sobre New Moon
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-intro" style={{ backgroundImage: 'url(/images/bg_3.jpg)' }} data-stellar-background-ratio="0.5">
        <div className="overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-9">
              <h2 style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>{'Evolucionamos contigo hacia tu bienestar integral'}</h2>
              <p className="mb-0">
                Servicios en Bogotá (presencial) y en todo el país (virtual), con canales de contacto claros para
                familias y para equipos rector o de convivencia.
              </p>
            </div>
            <div className="col-md-3 d-flex align-items-center">
              <p className="mb-0 w-100 text-md-right text-center">
                <Link href={ROUTES.colegios} className="btn btn-secondary px-3 py-3 d-inline-block w-100 w-md-auto">
                  {NAV_LABELS.colegios}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          <div className="row justify-content-center mb-5 pb-2">
            <div className="col-md-8 text-center heading-section ftco-animate">
              <h2 className="mb-2">Áreas de <span>intervención</span></h2>
              <p>Enfoque clínico y educativo coordinado, según su caso o convenio con la I.E.</p>
            </div>
          </div>
          <div className="row">
            {[
              {
                img: '/images/course-1.jpg',
                title: 'Neurodesarrollo',
                sub: 'TDAH, TEA, discapacidad intelectual',
                text: 'Evaluación y orientación que habilitan ajustes en aula y familia.',
              },
              {
                img: '/images/course-2.jpg',
                title: 'Aprendizaje',
                sub: 'Dislexia, discalculia, rendimiento',
                text: 'Identificación y estrategias acordes a perfil cognitivo.',
              },
              {
                img: '/images/course-3.jpg',
                title: 'Lenguaje y habla',
                sub: 'Fonoaudiología integrada',
                text: 'Comunicación, lenguaje escolar y articulación con el colegio.',
              },
              {
                img: '/images/course-4.jpg',
                title: 'Bienestar emocional',
                sub: 'Ansiedad, ánimo, manejo emocional',
                text: 'Acompañamiento y seguimiento según criterio clínico.',
              },
            ].map((c) => (
              <div key={c.title} className="col-md-6 course d-lg-flex ftco-animate">
                <div className="img" style={{ backgroundImage: `url(${c.img})` }} role="img" aria-label={c.title} />
                <div className="text bg-light p-4">
                  <h3>
                    <Link href={ROUTES.colegios}>{c.title}</Link>
                  </h3>
                  <p className="subheading">
                    <span>Enfoque: </span>
                    {c.sub}
                  </p>
                  <p className="mb-0">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section ftco-counter img" id="section-experiencia" style={{ backgroundImage: 'url(/images/bg_4.jpg)' }}>
        <div className="overlay" />
        <div className="container">
          <div className="row justify-content-center mb-4">
            <div className="col-md-8 text-center heading-section heading-section-white ftco-animate">
              <h2 className="mb-0" style={{ color: '#ffffff', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                Por qué acompañarnos
              </h2>
            </div>
          </div>
          <div className="row d-md-flex align-items-center justify-content-center text-center">
            {['Criterio con baremos y evidencia', 'Alineación a procesos de inclusión (PIAR)', 'Coordinación I.E.–familia', 'Bogotá y modalidad virtual nacional'].map((label) => (
              <div key={label} className="col-6 col-md-3 d-flex justify-content-center counter-wrap ftco-animate mb-3">
                <div className="block-18 p-2">
                  <p className="text-white mb-0" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.6)', lineHeight: 1.3 }}>
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div id="ftco-loader" className="fullscreen" style={{ display: 'none' }}>
        <svg className="circular" width="48px" height="48px" aria-hidden>
          <circle className="path-bg" cx="24" cy="24" r="22" fill="none" strokeWidth="4" stroke="#eeeeee" />
          <circle className="path" cx="24" cy="24" r="22" fill="none" strokeWidth="4" strokeMiterlimit="10" stroke="#F96D00" />
        </svg>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function() {
  var l = document.getElementById('ftco-loader');
  if (l) { l.style.display = 'none'; l.classList.remove('show'); }
  window.addEventListener('load', function() {
    if (l) { l.style.display = 'none'; l.classList.remove('show'); }
  });
})();`,
        }}
      />

      <Footer />
    </>
  )
}
