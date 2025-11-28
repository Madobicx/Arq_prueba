'use client';

import { I18nextProvider } from 'react-i18next';
import initTranslations from '@/utils/i18n';
import { createInstance } from 'i18next';
import { createContext, useContext } from 'react';

const CustomTContext = createContext<(key: string, options?: any) => any>(() => {
    //throw new Error('customT no aparece');
});

export const TranslationsProvider = ({
    children,
    locale,
    namespaces,
    resources
}: { children: any, locale: string, namespaces: string[], resources: any }) => {
    const i18n = createInstance();

    initTranslations(locale, namespaces, i18n, resources);

    const customT = (key: string, options?: any) => {
        const partsLocale = locale.split('-');        
        const partsKey = key.split(':');
        let newNamespace;
        if (partsLocale[2]) {
            try {
                newNamespace = resources[partsLocale[0]][partsKey[0]][partsLocale[1]][partsLocale[2]][partsKey[1]];
                if (newNamespace) return newNamespace;
            } catch (error) { }
        }
        if (partsLocale[1]) {
            try {
                newNamespace = resources[partsLocale[0]][partsKey[0]][partsLocale[1]][partsKey[1]];
                if (newNamespace) return newNamespace;
            } catch (error) { }
        }
        return i18n.t(key, options);
    };

    return (
        <I18nextProvider i18n={i18n} >
            <CustomTContext.Provider value={customT}>
                {children}
            </CustomTContext.Provider>
        </I18nextProvider>
    );
}

export const useTranslations = () => {
    return useContext(CustomTContext);
};