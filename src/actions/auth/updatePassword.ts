'use server';

export const updatePassword = async (token: string, email: string, password: string, newPassword: string) => {
    const url = `https://devservice.eatcloud.info/user/updatePassword`;
    let body = {
        "email": email,
        "password": password,
        "newPassword": newPassword,
        "_cache": new Date().getTime()
    }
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
        const update = await fetch(url, requestOptions);
        const response = await update.json();

        return response;
    } catch (error) {
        return {
            ok: false,
            message: 'Fallo el fetch de updatePassword'
        }
    }
}