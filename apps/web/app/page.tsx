import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="brand" href="/">family<span>care</span></Link>
        <span className="topbar-note">Una familia, un equipo.</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">BIENESTAR DIGITAL EN FAMILIA</p>
          <h1>La tecnología funciona mejor cuando <span>la familia va en equipo.</span></h1>
          <p className="lead">Organiza acuerdos, acompaña hábitos digitales y construye rutinas con transparencia y respeto.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href={user ? '/account' : '/login'}>
              {user ? 'Ir a mi cuenta' : 'Comenzar'}
            </Link>
            {!user && <Link className="button button-quiet" href="/login">Ya tengo cuenta</Link>}
          </div>
          <p className="fine-print">Sin vigilancia oculta. Los permisos y acuerdos deben ser claros para todos.</p>
        </div>
        <div className="hero-art" aria-label="Ilustración abstracta de conexión familiar">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core"><span>FC</span></div>
          <div className="orbit-dot dot-one" />
          <div className="orbit-dot dot-two" />
          <div className="orbit-dot dot-three" />
        </div>
      </section>

      <section className="feature-row">
        <article><span className="feature-number">01</span><h2>Acuerdos claros</h2><p>Reglas familiares comprensibles, con excepciones y permisos visibles.</p></article>
        <article><span className="feature-number">02</span><h2>Hábitos saludables</h2><p>Herramientas para revisar rutinas y bienestar digital sin invadir la privacidad.</p></article>
        <article><span className="feature-number">03</span><h2>En equipo</h2><p>Cada integrante conoce qué se comparte y qué decisiones puede tomar.</p></article>
      </section>
      <footer className="footer-note">Family Care · En desarrollo. Todavía no es un servicio público.</footer>
    </main>
  )
}
