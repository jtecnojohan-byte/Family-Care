import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { signOut } from './actions'

export default async function AccountPage() {
  const supabase = await createClient()
  const { data: { claims }, error: claimsError } = await supabase.auth.getClaims()

  if (claimsError || !claims?.sub) redirect('/login')

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name, locale')
    .eq('id', user.id)
    .maybeSingle()

  const name = profile?.display_name || 'Integrante'

  return (
    <main className="account-shell">
      <header className="topbar">
        <Link className="brand" href="/">family<span>care</span></Link>
        <form action={signOut}><button className="button button-quiet" type="submit">Cerrar sesión</button></form>
      </header>
      <section className="account-card">
        <p className="eyebrow">CUENTA FAMILY CARE</p>
        <h1>¡Hola, {name}!</h1>
        <p className="lead">Tu sesión está activa y tu identidad fue verificada.</p>
        <div className="account-detail"><span>Correo</span><strong>{user.email}</strong></div>
        <div className="account-detail"><span>Idioma del perfil</span><strong>{profile?.locale || 'es-CO'}</strong></div>
        <p className="privacy-note">Este es el primer bloque funcional. La administración familiar, los dispositivos y las reglas todavía no están habilitados.</p>
      </section>
    </main>
  )
}
