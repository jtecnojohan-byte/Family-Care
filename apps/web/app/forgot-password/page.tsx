import Link from 'next/link'
import { requestPasswordReset } from './actions'

type Props = { searchParams: Promise<{ message?: string }> }

export default async function ForgotPasswordPage({ searchParams }: Props) {
  const params = await searchParams

  return (
    <main className="auth-shell">
      <Link className="brand auth-brand" href="/">family<span>care</span></Link>
      <section className="auth-card">
        <p className="eyebrow">RECUPERAR ACCESO</p>
        <h1>Recupera tu cuenta</h1>
        <p className="auth-description">Te enviaremos un enlace para establecer una contraseña nueva.</p>
        {params.message && <p className="notice" role="status">{params.message}</p>}
        <form className="auth-form" action={requestPasswordReset}>
          <label>
            Correo electrónico
            <input name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <button className="button button-primary button-full" type="submit">Enviar enlace</button>
        </form>
        <p className="switch-mode"><Link href="/login">Volver a iniciar sesión</Link></p>
      </section>
    </main>
  )
}
