import initTranslations from "@/utils/i18n";
import { TranslationsProvider } from "@/components/ui/TranslationProvider";
import { Montserrat, Italiana, Cormorant_Garamond } from "next/font/google";
import ClientLayout from "./ClientLayout";

const i18namespaces = ["auth", "common"];

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const italiana = Italiana({
  variable: "--font-italiana",
  subsets: ["latin"],
  weight: ["400"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, i18namespaces, null, null);

  return (
    <TranslationsProvider
      resources={resources}
      locale={locale}
      namespaces={i18namespaces}
    >
      <div className={`${montserrat.variable} ${italiana.variable} ${cormorantGaramond.variable} antialiased font-sans`}>
        <ClientLayout>{children}</ClientLayout>
      </div>
    </TranslationsProvider>
  );
}