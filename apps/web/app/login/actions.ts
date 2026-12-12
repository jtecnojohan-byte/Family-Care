'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

function safeText(value: FormDataEntryValue | null, max = 80) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function signup(formData: FormData) {
  const displayName = safeText(formData.get('display_name'))
  const email = safeText(formData.get('email'), 254).toLowerCase()
  const rawPassword = formData.get('password')
  const password = typeof rawPassword === 'string' ? rawPassword : ''

  if (!displayName || !email || password.length < 10 || password.length > 200) {
    redirect('/login?mode=signup&message=Revisa%20los%20datos.%20La%20clave%20debe%20tener%20al%20menos%2010%20caracteres.')
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const emailRedirectTo = new URL('/auth/confirm', siteUrl).toString()
  const supabase = await createClient()
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName },
      emailRedirectTo,
    },
  })

  if (error) {
    // Keep the response neutral; do not reveal whether an email is registered.
    redirect('/login?mode=signup&message=Si%20los%20datos%20son%20válidos%2C%20recibirás%20un%20correo%20para%20continuar.')
  }

  redirect('/login?mode=signup&message=Revisa%20tu%20correo%20para%20confirmar%20la%20cuenta.')
}

export async function login(formData: FormData) {
  const email = safeText(formData.get('email'), 254).toLowerCase()
  const rawPassword = formData.get('password')
  const password = typeof rawPassword === 'string' ? rawPassword : ''

  if (!email || !password || password.length > 200) {
    redirect('/login?message=No%20se%20pudo%20iniciar%20sesión.%20Revisa%20los%20datos.')
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    redirect('/login?message=No%20se%20pudo%20iniciar%20sesión.%20Revisa%20los%20datos.')
  }

  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    const displayName =
      typeof user.user_metadata?.display_name === 'string' && user.user_metadata.display_name.trim()
        ? user.user_metadata.display_name.trim().slice(0, 80)
        : (user.email?.split('@')[0] || 'Integrante').slice(0, 80)

    const { error: profileError } = await supabase.from('profiles').upsert(
      { id: user.id, display_name: displayName, locale: 'es-CO' },
      { onConflict: 'id' }
    )

    if (profileError) {
      redirect('/login?message=La%20sesión%20se%20inició%2C%20pero%20no%20se%20pudo%20cargar%20el%20perfil.%20Intenta%20de%20nuevo.')
    }
  }

  redirect('/account')
}
