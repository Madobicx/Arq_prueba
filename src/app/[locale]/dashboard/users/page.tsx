

import { redirect } from "next/navigation";
import { auth } from "../../../../../auth";
import { UserManagement } from "@/components/dashboard/UserManagement";

interface Props {
    params: Promise<{ locale: string }>;
}

export default async function UsersPage({ params }: Props) {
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

    const urlGetUsers = `${process.env.URL_BACKEND}/apipub/users`;

    let dataUsers;
    try {
        const respUsers = await fetch(urlGetUsers, requestOptions);
        dataUsers = await respUsers.json();

    } catch (error) {
        console.error(error);
    }

    return (
        <UserManagement users={dataUsers?.data} token={session?.accessToken as string} />
    )
}
