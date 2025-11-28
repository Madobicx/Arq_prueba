
import { Dot } from "@/types/catalog";
import { ModernKitchensLanding } from "./ui/modernKitchens"

export default async function ModernKitchenPage() {


  const urlAreas = `${process.env.URL_BACKEND}/apipub/areas?type=kitchens&status=1`;

  const requestOptions = {
    method: "GET",
    headers: {
      "accept": "application/json",
      "Content-Type": "application/json",
      cache: "no-store"
    }
  }

  let dataAreas: any = null, dataDots: any = null, dotsInfo: Dot[] = [];

  try {
    const respAreas = await fetch(urlAreas, requestOptions);
    dataAreas = await respAreas.json();

    const dataCodes = dataAreas.data?.map((item: any) => item?.code).filter(Boolean).join(",");

    const urlDots = `${process.env.URL_BACKEND}/apipub/dots?code_area=${dataCodes}&status=1`;
    const respDots = await fetch(urlDots, requestOptions);
    dataDots = await respDots.json();
  } catch (error) {
    console.error(error);
  }

  const areasWithDots = dataAreas.data.map((area: any) => ({
    ...area,
    dots: dataDots.data
      .filter((dot: any) => dot.code_area === area.code)
      .map((item: any) => ({
        ...item,
        x: parseFloat(item.x_coord),
        y: parseFloat(item.y_coord),
        status: "existing"
      }))
  }));

  return (
    <div >
      <ModernKitchensLanding itemsCatalog={areasWithDots} />
    </div>
  )
}
