

import { redirect } from "next/navigation";
import { auth } from "../../../../../auth";
import { UserManagement } from "@/components/dashboard/UserManagement";
import { ContentManagement } from "@/components/dashboard/ContentManagement";

interface Props {
    params: Promise<{ locale: string }>;
}

export default async function ContentPage({ params }: Props) {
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

    const urlGetLandingInfo = `${process.env.URL_BACKEND}/apipub/landingSections`;

    let dataLandingInfo;
    try {
        const respLandingInfo = await fetch(urlGetLandingInfo, requestOptions);
        dataLandingInfo = await respLandingInfo.json();

    } catch (error) {
        console.error(error);
    }

    return (
        <ContentManagement token={session?.accessToken as string} landingInfo={dataLandingInfo?.data} />
    )
}
