import type { EmailOtpType } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const url = request.nextUrl
  const code = url.searchParams.get('code')
  const tokenHash = url.searchParams.get('token_hash')
  const requestedType = url.searchParams.get('type')
  const allowedTypes: EmailOtpType[] = ['signup', 'email', 'recovery']
  const type = allowedTypes.find((candidate) => candidate === requestedType) ?? null
  const supabase = await createClient()

  let verified = false

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    verified = !error
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
    verified = !error
  }

  if (!verified) {
    return NextResponse.redirect(new URL('/login?message=No%20se%20pudo%20validar%20el%20enlace.%20Solicita%20uno%20nuevo.', url.origin))
  }

  if (type === 'recovery') {
    return NextResponse.redirect(new URL('/update-password', url.origin))
  }

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.redirect(new URL('/login?message=Confirma%20el%20correo%20y%20luego%20inicia%20sesión.', url.origin))
  }

  const displayName =
    typeof user.user_metadata?.display_name === 'string' && user.user_metadata.display_name.trim()
      ? user.user_metadata.display_name.trim().slice(0, 80)
      : (user.email?.split('@')[0] || 'Integrante').slice(0, 80)

  const { error } = await supabase.from('profiles').upsert(
    { id: user.id, display_name: displayName, locale: 'es-CO' },
    { onConflict: 'id' }
  )

  if (error) {
    return NextResponse.redirect(new URL('/login?message=La%20cuenta%20se%20confirmó%2C%20pero%20no%20se%20pudo%20crear%20el%20perfil.%20Inicia%20sesión%20para%20reintentar.', url.origin))
  }

  return NextResponse.redirect(new URL('/account', url.origin))
}
