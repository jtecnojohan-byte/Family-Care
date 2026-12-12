# Family Care — Web

Primera porción funcional de Identity & Access con Next.js App Router y Supabase Auth.

## Incluye

- Registro e inicio de sesión con correo y contraseña.
- Confirmación de correo mediante callback PKCE (y compatibilidad con token hash).
- Recuperación de contraseña con respuesta neutral y enlace de un solo uso.
- Sesiones SSR mediante cookies y el proxy de Next.js.
- Creación idempotente del perfil después de confirmar o iniciar sesión.
- Página de cuenta protegida y cierre de sesión local.
- Respuestas neutrales de autenticación para no revelar si un correo ya tiene cuenta.

Los metadatos editables se usan únicamente como nombre visible. No determinan roles, permisos ni pertenencia familiar.

## Preparación local

Desde esta carpeta:

```bash
cp .env.example .env.local
npm install
npm run dev
```

Antes de arrancar, reemplaza el valor de ejemplo de `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` por la **publishable key** del proyecto Family Care. Configura `NEXT_PUBLIC_SITE_URL` como `http://localhost:3000` en desarrollo y como el origen HTTPS real al desplegar.

No uses una secret key ni una service_role key en el navegador ni en variables `NEXT_PUBLIC_`.

La instalación debe generar `package-lock.json`; revisa y confirma ese archivo junto con cualquier actualización de dependencias antes de considerar el proyecto listo para compilar.

## Ajustes pendientes en Supabase

En el proyecto Family Care:

1. Comprueba que el proveedor Email esté habilitado y que **Confirm email** permanezca activado.
2. Configura Site URL con el dominio real de despliegue.
3. Añade a Redirect URLs el callback exacto de desarrollo y del dominio real: `/auth/confirm`.
4. Configura también `/update-password` como destino permitido para el flujo de recuperación.
5. Para producción, configura SMTP propio y revisa límites de envío.
6. Comprueba los templates de confirmación y recuperación para que respeten los destinos de la aplicación.

No se han cambiado estos ajustes desde el repositorio.

## Modelo de perfil

La app utiliza la tabla existente `public.profiles`:

- `id`: UUID del usuario autenticado.
- `display_name`: nombre visible.
- `locale`: idioma, inicialmente `es-CO`.

El perfil se crea mediante `upsert` bajo la sesión autenticada. Las políticas RLS existentes restringen la operación a `auth.uid() = id`. No se añade un trigger privilegiado ni se modifica el esquema.

## Estado

El código está en GitHub, pero todavía no se ha instalado, compilado ni probado contra un navegador. No se ha habilitado el registro público, modificado SMTP, cambiado Site URL ni desplegado la aplicación.
