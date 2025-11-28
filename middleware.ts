import { i18nRouter } from 'next-i18n-router';
import i18nConfig from '@/config/i18n-config';
import { NextRequest, NextResponse } from 'next/server';
import { auth } from "./auth"

export async function middleware(req: NextRequest) {
    // 1. Primero manejamos i18n (internacionalización)
    const localeCoookie = req.cookies.get('NEXT_LOCALE')?.value;
    const match = req.nextUrl.pathname.match(/^\/([^/]+)\/(.*)$/);
    let currentLocale = match?.[1] as string || req.nextUrl.pathname;
    const partsLocale = currentLocale?.split('-');
    const currentPathname = match?.[2] as string;

    if (localeCoookie && i18nConfig.locales.includes(partsLocale[0]) && currentLocale == localeCoookie) {
        // Continuar con autenticación si es necesario
    } else if (localeCoookie && currentLocale !== localeCoookie) {
        if (i18nConfig.locales.includes(partsLocale[0])) {
            return NextResponse.redirect(new URL(`/${localeCoookie}/${currentPathname}`, req.url));
        }
        return NextResponse.redirect(new URL(`/${localeCoookie}/${req.nextUrl.pathname}`, req.url));
    }

    // 2. Luego manejamos autenticación para rutas protegidas
    // Extraer el pathname sin el locale
    const pathname = currentPathname || req.nextUrl.pathname;
    
    // Verificar si estamos en una ruta protegida
    const isDashboard = pathname.startsWith('dashboard') || req.nextUrl.pathname.includes('/dashboard');
    
    if (isDashboard) {
        // Verificar autenticación
        const session = await auth();
        
        if (!session) {
            // No hay sesión, redirigir al login
            // Preservar el locale en la redirección
            const locale = currentLocale && i18nConfig.locales.includes(partsLocale[0]) 
                ? currentLocale 
                : i18nConfig.defaultLocale;
            
            return NextResponse.redirect(new URL(`/${locale}/login`, req.url));
        }
    }

    // 3. Aplicar i18n router y headers de seguridad
    const res = i18nRouter(req, i18nConfig);
    res.headers.set("Content-Security-Policy", "frame-ancestors 'self';");

    return res;
}

export const config = {
    // No usar el middleware para módulos internos o estáticos
    matcher: '/((?!api|static|.*\\..*|_next).*)'
};