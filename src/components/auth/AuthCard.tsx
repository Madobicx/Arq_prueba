"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Mail, Eye, EyeOff, AlertCircle } from "lucide-react"
import clsx from "clsx"

interface AuthCardProps {
  action: (formData: FormData) => Promise<void>
  error?: string
  locale?: string
}

export function AuthCard({ action, error, locale = "en" }: AuthCardProps) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="w-full max-w-sm mx-auto px-4 sm:px-0">
      <div className="bg-white/20 backdrop-blur-sm border border-white/10 rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] hover:shadow-3xl">
        <div className="flex items-center justify-end mb-6 sm:mb-8">
          <button 
            type="button"
            className="w-8 h-8 sm:w-10 sm:h-10 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10 hover:bg-black/40 transition-all duration-200 hover:scale-110 hover:rotate-90"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-white/80" />
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl font-normal text-white mb-6 sm:mb-8 transition-all duration-300">
          {locale === 'es' ? 'Bienvenido' : 'Welcome back'}
        </h1>

        {/* Mostrar error si existe */}
        {error && (
          <div className="mb-4 flex items-center p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-200 text-sm">
            <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>
              {error === 'CredentialsSignin' 
                ? (locale === 'es' 
                    ? 'Credenciales inválidas. Intenta nuevamente.' 
                    : 'Invalid credentials. Please try again.')
                : (locale === 'es'
                    ? 'Error al iniciar sesión. Intenta nuevamente.'
                    : 'Login error. Please try again.')
              }
            </span>
          </div>
        )}

        <form action={action} className="space-y-4">
          {/* Email field */}
          <div className="relative">
            <Mail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white/40 transition-colors duration-200 pointer-events-none z-10" />
            <Input
              name="email"
              type="email"
              autoComplete="email"
              className={clsx(
                "bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl h-12 sm:h-14 text-white placeholder:text-white/40 focus:border-white/30 focus:ring-0 pl-10 sm:pl-12 text-sm sm:text-base transition-all duration-200 hover:bg-black/30 focus:bg-black/30",
                {
                  "border-red-500/50": error
                }
              )}
              placeholder={locale === 'es' ? 'Ingresa tu correo' : 'Enter your email'}
              required
            />
          </div>

          {/* Password field */}
          <div className="relative">
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              className={clsx(
                "bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl h-12 sm:h-14 text-white placeholder:text-white/40 focus:border-white/30 focus:ring-0 pr-12 pl-4 text-sm sm:text-base transition-all duration-200 hover:bg-black/30 focus:bg-black/30",
                {
                  "border-red-500/50": error
                }
              )}
              placeholder={locale === 'es' ? 'Ingresa tu contraseña' : 'Enter your password'}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors duration-200 z-10"
            >
              {showPassword ? <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" /> : <Eye className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>

          {/* Sign in button */}
          <Button
            type="submit"
            className="w-full bg-white/20 backdrop-blur-sm border border-white/20 hover:bg-white/30 text-white font-medium rounded-xl sm:rounded-2xl h-12 sm:h-14 mt-6 sm:mt-8 text-sm sm:text-base transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
          >
            {locale === 'es' ? 'Iniciar sesión' : 'Sign in'}
          </Button>
        </form>

        <div className="text-center mt-4 sm:mt-6 pt-4 border-t border-white/10">
          <p className="text-center text-white/40 text-xs sm:text-sm">Enter Harmoni, the home where together we build the extraordinary</p>
        </div>
      </div>
    </div>
  )
}