import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import type { NextAuthConfig } from "next-auth"

// Extiende el tipo User y Session para incluir accessToken
declare module "next-auth" {
    interface User {
        accessToken?: string
        role?: string
        status?: boolean
    }
    interface Session {
        accessToken?: string
        user: any;
    }
}

// Tipos para las respuestas de tu API
interface LoginResponse {
    token: string
    ok: boolean
}

interface ProfileResponse {
    data: {
        id: string
        code: string
        email: string
        name: string
        role: string
        status: boolean
    }
}

export const authConfig: NextAuthConfig = {
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null
                }

                try {
                    // 1. Llamar a tu API de login
                    const loginResponse = await fetch(`${process.env.URL_BACKEND}/auth/login`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            email: credentials.email,
                            password: credentials.password,
                        }),
                    })
                    const loginData: LoginResponse = await loginResponse.json();

                    if (!loginData.ok) {
                        console.error("Login failed:", loginData)
                        return null
                    }


                    if (!loginData.ok || !loginData.token) {
                        console.error("Login response invalid")
                        return null
                    }

                    // 2. Obtener el perfil del usuario con el token
                    const profileResponse = await fetch(`${process.env.URL_BACKEND}/user/profile`, {
                        method: "GET",
                        headers: {
                            "Authorization": `Bearer ${loginData.token}`,
                            "Content-Type": "application/json",
                        },
                    })

                    if (!profileResponse.ok) {
                        console.error("Profile fetch failed:", profileResponse.status)
                        return null
                    }

                    const profileData: ProfileResponse = await profileResponse.json()

                    // 3. Retornar el usuario con el token
                    return {
                        id: profileData.data.id,
                        email: profileData.data.email,
                        name: profileData.data.name,
                        role: profileData.data.role,
                        accessToken: loginData.token, // ⭐ Guardar el token
                    }
                } catch (error) {
                    console.error("Error en authorize:", error)
                    return null
                }
            }
        })
    ],
    pages: {
        signIn: "/login",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user
            const isOnDashboard = nextUrl.pathname.startsWith('/dashboard')
            const isOnLogin = nextUrl.pathname.startsWith('/login')

            if (isOnDashboard) {
                if (isLoggedIn) return true
                return false
            } else if (isLoggedIn && isOnLogin) {
                return Response.redirect(new URL('/dashboard', nextUrl))
            }

            return true
        },
        async jwt({ token, user }) {
            // Cuando el usuario hace login, guardar el token en el JWT
            if (user) {
                token.id = user.id
                token.email = user.email
                token.name = user.name
                token.role = user.role
                token.status = user.status
                token.accessToken = user.accessToken
            }

            return token
        },
        async session({ session, token }) {
            // ⭐ SIEMPRE llamar a /profile en cada sesión
            if (token && token.accessToken) {
                try {

                    const response = await fetch(`${process.env.URL_BACKEND}/user/profile`, {
                        method: "GET",
                        headers: {
                            "Authorization": `Bearer ${token.accessToken}`,
                            "Content-Type": "application/json",
                        },
                        cache: "no-store", // No cachear para datos frescos
                    })


                    if (response.ok) {
                        const profileData: ProfileResponse = await response.json()

                        // Actualizar la sesión con los datos frescos
                        session.user.id = profileData.data.id
                        session.user.email = profileData.data.email
                        session.user.name = profileData.data.name
                        session.user.role = profileData.data.role
                        session.user.status = profileData.data.status
                        session.accessToken = token.accessToken as string
                        return session; //profileData
                    } else {
                        // Si el token expiró o es inválido, forzar logout
                        console.error("❌ Profile request failed:", response.status)
                        const errorText = await response.text().catch(() => "No error text")
                        console.error("Error details:", errorText)
                        return null as any // Esto forzará un logout
                    }
                } catch (error) {
                    console.error("❌ Error fetching profile:", error)
                    return null as any // Esto forzará un logout
                }
            }

            return session
        }
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 días
    },
    secret: process.env.AUTH_SECRET,
}

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig)

// Función helper para obtener perfil actualizado manualmente
export async function getUpdatedProfile(accessToken: string): Promise<ProfileResponse | null> {
    try {
        const response = await fetch(`${process.env.URL_BACKEND}/user/profile`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            cache: "no-store",
        })

        if (!response.ok) {
            console.error("Profile request failed:", response.status)
            return null
        }

        return await response.json()
    } catch (error) {
        console.error("Error fetching profile:", error)
        return null
    }
}