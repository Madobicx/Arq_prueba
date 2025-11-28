"use server"

export const registerUser = async (userData: any, token: string) => {
    const url = `${process.env.URL_BACKEND}/auth/signup`;

    const body = {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: userData.role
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

    try {
        const a = await fetch(url, requestOptions);
        const data = await a.json();
        return data;
    } catch (error) {
        console.error("Error creating not delivered logs:", error);
    }

};