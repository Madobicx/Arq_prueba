

import { redirect } from "next/navigation";
import { auth } from "../../../../../auth";
import { UserManagement } from "@/components/dashboard/UserManagement";
import { ContentManagement } from "@/components/dashboard/ContentManagement";
import { CatalogSection } from "./ui/CatalogSection";

interface Props {
    params: Promise<{ locale: string }>;
}

export default async function CatalogPage({ params }: Props) {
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
        <CatalogSection token={session?.accessToken as string} landingInfo={dataLandingInfo?.data} landingLastSections={dataLastLandingInfo?.data} />
    )
}
