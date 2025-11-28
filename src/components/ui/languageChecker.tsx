"use client";

import { useEffect } from "react"
import { useTranslation } from "react-i18next";
import { usePathname, useRouter } from "next/navigation";
import i18nConfig from "@/config/i18n-config";

export const LanguageChecker = () => {
    const { i18n } = useTranslation();
    const currentLocale = i18n.language;
    const router = useRouter();
    const currentPathname = usePathname();

    const cookieCration = (lang: string) => {
        const days = 30;
        const date = new Date();
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
        const expires = date.toUTCString();
        document.cookie = `NEXT_LOCALE=${lang};expires=${expires};path=/`;
        router.push("/" + lang + currentPathname);
        router.refresh();
    }

    function getCookie(name: string) {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop()?.split(";").shift();
    }

    useEffect(() => {
        console.log("aqui2", currentLocale);
        let locale = getCookie("NEXT_LOCALE") || currentLocale || 'en';
        if (!i18nConfig.locales.includes(locale) || locale != currentLocale) {
            console.log("object2", locale);
            console.log("aqui", currentLocale);
            if (locale != currentLocale) cookieCration(locale);
        }
    }, []);

    return (<></>)
}