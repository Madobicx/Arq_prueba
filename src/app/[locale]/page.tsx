// import { redirect, usePathname, useRouter } from "next/navigation";
import initTranslations from "@/utils/i18n";
import { TranslationsProvider } from "@/components/ui/TranslationProvider";
import { Home } from "./ui/Home";
import { Header } from "@/components/ui/header";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { Footer } from "@/components/ui/footer";
import SocialMediaFAB from "@/components/ui/ButtomSocial";

type Props = {
  params: Promise<{ locale: string }>;
};

const i18namespaces = ["auth", "common"];

export default async function NamePage({ params }: Props) {
  const { locale } = await params;
  const { t, resources } = await initTranslations(locale, i18namespaces, null, null);

  const requestOptions = {
    method: "GET",
    headers: {
      "accept": "application/json",
      "Content-Type": "application/json",
      cache: "no-store"
    }
  }

  const urlGetLandingInfo = `${process.env.URL_BACKEND}/apipub/landingSections?status=1`;
  const urlGetLastLandingInfo = `${process.env.URL_BACKEND}/apipub/landingLastSections?status=1`;
  let dataLandingInfo, dataLastLandingInfo;
  try {
    const respLandingInfo = await fetch(urlGetLandingInfo, requestOptions);
    dataLandingInfo = await respLandingInfo.json();

    const respLastLandingInfo = await fetch(urlGetLastLandingInfo, requestOptions);
    dataLastLandingInfo = await respLastLandingInfo.json();

  } catch (error) {
    console.error(error);
  }

  return (
    <div>
      <TranslationsProvider
        resources={resources}
        locale={locale}
        namespaces={i18namespaces}
      >
        <Header />
        <BackToTopButton />
        <SocialMediaFAB />
        <Home landingInfo={dataLandingInfo?.data} />

        <Footer lastSectionInfo={dataLastLandingInfo?.data} landingInfo={dataLandingInfo?.data}/>
      </TranslationsProvider>
    </div>
  );
}
