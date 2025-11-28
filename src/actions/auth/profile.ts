
"use server";

export const profileUser = async (token: string): Promise<any | null> => {
    const url = `${process.env.URL_BACKEND}/user/profile`;
    
    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${token}`);
    myHeaders.append("Cookie", `access_token=${token}`);

    const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow" as RequestRedirect
    };
    
    try {
        const resp = await fetch(url, requestOptions);
        const data = await resp.json();

        return data;
    } catch (error) {
        console.error(error);
    }    

}