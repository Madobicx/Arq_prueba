import { Dot } from "@/types/catalog";

export const editDots = async (token: string, dotsInfo: Dot, code: string) => {
    try {

        const body = {
            x_coord: dotsInfo.x.toString(),
            y_coord: dotsInfo.y.toString(),
        };
        const requestOptions = {
            method: "POST",
            headers: {
                "accept": "application/json",
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                "Cookie": `access_token=${token}`,
                cache: "no-store"
            },
            body: JSON.stringify(body)
        };
        const response = await fetch(`${process.env.URL_BACKEND}/crd/update/dots?code=${code}`, requestOptions);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error updating sections:", error);
        throw error;
    }
};

export const createDots = async (token: string, dotsInfo: Dot[], code: string) => {
    try {
        const dotsCreate = dotsInfo?.map((item: Dot) => {
            return ({
                code: item.id,
                name: item.name,
                x_coord: item.x.toString(),
                y_coord: item.y.toString(),
            })
        })

        const body = {
            data: dotsCreate
        };
        const requestOptions = {
            method: "POST",
            headers: {
                "accept": "application/json",
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                "Cookie": `access_token=${token}`,
                cache: "no-store"
            },
            body: JSON.stringify(body)
        };
        const response = await fetch(`${process.env.URL_BACKEND}/crd/create/dots`, requestOptions);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error updating sections:", error);
        throw error;
    }
};

export const deleteDots = async (token: string, dotsInfo: Dot, code: string) => {
    try {

        const body = {
            status: 0
        };
        const requestOptions = {
            method: "POST",
            headers: {
                "accept": "application/json",
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                "Cookie": `access_token=${token}`,
                cache: "no-store"
            },
            body: JSON.stringify(body)
        };
        const response = await fetch(`${process.env.URL_BACKEND}/crd/update/dots?code=${code}`, requestOptions);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error updating sections:", error);
        throw error;
    }
};