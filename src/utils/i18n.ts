import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next/initReactI18next';
import resourcesToBackend from 'i18next-resources-to-backend';
import i18nConfig from '@/config/i18n-config';


const customT = (i18nInstance: any, locale: string, resources: any) => {
    return (key: string, options: any = {}) => {
        const partsLocale = locale.split('-');
        const partsKey = key.split(':');
        let newNamespace;
        if(partsLocale[2]){
            try {
                newNamespace = resources[partsLocale[0]][partsKey[0]][partsLocale[1]][partsLocale[2]][partsKey[1]];
                if(newNamespace) return newNamespace;
            } catch (error) {}
        }
        if (partsLocale[1]) {
            try {
                newNamespace = resources[partsLocale[0]][partsKey[0]][partsLocale[1]][partsKey[1]];
                if(newNamespace) return newNamespace;
            } catch (error) {}
        }
        return i18nInstance.t(key, options);
    };
};
export default async function initTranslations(
    locale: string,
    namespaces: any,
    i18nInstance: any,
    resources: any
) {
    i18nInstance = i18nInstance || createInstance();

    i18nInstance.use(initReactI18next);

    if (!resources) {
        i18nInstance.use(
            resourcesToBackend(
                (language: string, namespace: string) => {
                    return import(`@/../locales/${language}/${namespace}.json`)
                }
            )
        );
    }

    await i18nInstance.init({
        lng: locale,
        resources,
        fallbackLng: i18nConfig.defaultLocale,
        supportedLngs: i18nConfig.locales,
        defaultNS: namespaces[0],
        fallbackNS: namespaces[0],
        ns: namespaces,
        preload: resources ? [] : i18nConfig.locales,
    });
    resources = i18nInstance.services.resourceStore.data;
    const customT2 = customT(i18nInstance, locale, resources);

    return {
        i18n: i18nInstance,
        resources: i18nInstance.services.resourceStore.data,
        t: customT2
    };
}