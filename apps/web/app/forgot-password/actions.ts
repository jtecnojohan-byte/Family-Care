'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function requestPasswordReset(formData: FormData) {
  const rawEmail = formData.get('email')
  const email = typeof rawEmail === 'string' ? rawEmail.trim().slice(0, 254).toLowerCase() : ''

  if (!email) {
    redirect('/forgot-password?message=Si%20el%20correo%20corresponde%20a%20una%20cuenta%2C%20recibirás%20un%20enlace.')
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const redirectTo = new URL('/auth/confirm', siteUrl).toString()
  const supabase = await createClient()

  await supabase.auth.resetPasswordForEmail(email, { redirectTo })

  // Do not reveal whether the account exists or whether delivery succeeded.
  redirect('/forgot-password?message=Si%20el%20correo%20corresponde%20a%20una%20cuenta%2C%20recibirás%20un%20enlace%20para%20continuar.')
}
