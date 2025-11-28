

import { redirect } from "next/navigation";
import { auth } from "../../../../../auth";
import { NavigationSection } from "./ui/NavigationSection";

interface Props {
    params: Promise<{ locale: string }>;
}

export default async function NavigationPage({ params }: Props) {
    const { locale } = await params;

    const session = await auth();

    if (!session?.user) {
        redirect(`/${locale}/login`)
    }

    const requestOptions = {
        method: "GET",
        headers: {
            "accept": "application/json",
            "Content-Type": "application/json",
            cache: "no-store"
        }
    }

    const urlGetLastLandingInfo = `${process.env.URL_BACKEND}/apipub/landingLastSections?status=1`;

    let dataLastLandingInfo;
    try {
        // const respLastLandingInfo = await fetch(urlGetLastLandingInfo, requestOptions);
        // dataLastLandingInfo = await respLastLandingInfo.json();

    } catch (error) {
        console.error(error);
    }

    return (
        <NavigationSection />
        // <CommunitySection lastSectionInfo={dataLastLandingInfo?.data?.[0]} token={session?.accessToken as string}/>
    )
}
