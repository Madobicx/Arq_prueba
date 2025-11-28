'use server';

export const login = async (email: string, password: string) => {

  try {
    let user = [];
    const url = `${process.env.URL_BACKEND}/auth/login`;
    let body = {
      "email": email,
      "password": password
    }
    const requestOptions = {
      method: "POST",
      headers: {
        "accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    };
    console.log("Login url:", url);
    try {
      const resp = await fetch(url, requestOptions);
      const data = await resp.json();
      if (!data.ok) {
        return {
          ok: false,
          message: 'Failed to login'
        }
      }

      user = data

    } catch (error) {
      console.error("Error: failed auth session", error);
      return {
        ok: false,
        message: 'Failed to login'
      }
    }
    return user;
  } catch (error) {
    return {
      ok: false,
      message: 'Failed to login'
    }
  }
}

