

import { redirect } from "next/navigation";
import { auth } from "../../../../auth";
import HomeDashboard from "./ui/HomeDashboard"

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function DashboardPage({ params }: Props) {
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
  const urlGetLandingInfo = `${process.env.URL_BACKEND}/apipub/landingSections`;

  let dataUsers;
  try {
    const respUsers = await fetch(urlGetUsers, requestOptions);
    // const respLandingInfo = await fetch(urlGetLandingInfo, requestOptions);
    // const respAnalyticLicenses = await fetch(urlGetAnalyticLicenses, requestOptions);

    // dataRescueLicenses = await respRescueLicenses.json();
    // dataAnalyticLicenses = await respAnalyticLicenses.json();
    dataUsers = await respUsers.json();
    // dataLandingInfo = await respLandingInfo.json();

  } catch (error) {
    console.error(error);
  }

  return (
    // <div>
    //   <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
    // </div>
    <HomeDashboard dataUsers={dataUsers} />
  )
}
