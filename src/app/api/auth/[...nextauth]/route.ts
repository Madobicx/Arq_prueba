import { handlers } from "../../../../../auth"

// Exporta los handlers GET y POST para NextAuth
// Estos manejan todas las rutas de autenticación:
// - /api/auth/signin
// - /api/auth/signout
// - /api/auth/callback
// - /api/auth/session
// - etc.

export const { GET, POST } = handlers