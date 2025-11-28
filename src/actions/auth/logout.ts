"use server"

import { signOut, auth } from "../../../auth"

export async function logout() {
  try {
    // Obtener la sesión actual para tener el token
    const session = await auth()
    
    // Si hay token, llamar al API de logout
    if (session?.accessToken) {
      try {
        await fetch(`${process.env.URL_BACKEND}/auth/logout`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${session.accessToken}`,
            "Content-Type": "application/json",
          },
        })
      } catch (error) {
        // Si falla el logout en el backend, continuar de todas formas
        console.error("Error calling API logout:", error)
      }
    }
    
    // Cerrar sesión de NextAuth (esto limpia las cookies y sesión)
    await signOut({ 
      redirect: false // No redirigir automáticamente
    })
    
    return { success: true }
  } catch (error) {
    console.error("Error in logout:", error)
    return { success: false, error: "Failed to logout" }
  }
}