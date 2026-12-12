import Link from 'next/link'
import { login, signup } from './actions'

type LoginPageProps = {
  searchParams: Promise<{ mode?: string; message?: string }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams
  const isSignup = params.mode === 'signup'

  return (
    <main className="auth-shell">
      <Link className="brand auth-brand" href="/">family<span>care</span></Link>
      <section className="auth-card">
        <p className="eyebrow">IDENTITY & ACCESS</p>
        <h1>{isSignup ? 'Crea tu cuenta' : 'Qué bueno verte de nuevo'}</h1>
        <p className="auth-description">
          {isSignup
            ? 'Registra una cuenta para comenzar. La confirmación por correo estará activa.'
            : 'Inicia sesión para continuar con tu espacio familiar.'}
        </p>
        {params.message && <p className="notice" role="status">{params.message}</p>}
        <form className="auth-form" action={isSignup ? signup : login}>
          {isSignup && (
            <label>
              Nombre visible
              <input name="display_name" type="text" minLength={1} maxLength={80} autoComplete="name" required />
            </label>
          )}
          <label>
            Correo electrónico
            <input name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <label>
            Contraseña
            <input name="password" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} minLength={isSignup ? 10 : 1} required />
          </label>
          <button className="button button-primary button-full" type="submit">
            {isSignup ? 'Crear cuenta' : 'Iniciar sesión'}
          </button>
        </form>
        {!isSignup && <p className="switch-mode"><Link href="/forgot-password">¿Olvidaste tu contraseña?</Link></p>}
        <p className="switch-mode">
          {isSignup ? '¿Ya tienes cuenta?' : '¿Primera vez por aquí?'}{' '}
          <Link href={isSignup ? '/login' : '/login?mode=signup'}>
            {isSignup ? 'Inicia sesión' : 'Crear cuenta'}
          </Link>
        </p>
        <p className="privacy-note">Usamos tu nombre solo como dato de perfil. Los permisos familiares no se asignan desde metadatos editables.</p>
      </section>
    </main>
  )
}
