"use server"

export const updateSections = async (token: string, sectionInfo: any) => {
    try {

        const body = {
            description: sectionInfo.description,
            subtitle: sectionInfo.subtitle,
            title: sectionInfo.title,
            textPosition: sectionInfo.textPosition,
            status: sectionInfo.status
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
        const response = await fetch(`${process.env.URL_BACKEND}/crd/update/landingSections?code=${sectionInfo.code}`, requestOptions);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error updating sections:", error);
        throw error;
    }
}

export const updateLastSections = async (token: string, lastSectionInfo: any) => {
    try {

        const body = {
            catalog_description: lastSectionInfo.description,
            catalog_selected_sections: lastSectionInfo.selectedSections.join(','),
            catalog_title: lastSectionInfo.title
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
        const response = await fetch(`${process.env.URL_BACKEND}/crd/update/landingLastSections?id=${lastSectionInfo.id}`, requestOptions);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error updating sections:", error);
        throw error;
    }
}

export const updateCommunitySection = async (token: string, communitySection: any) => {
    try {

        const body = {
            community_description: communitySection.description,
            community_title: communitySection.title,
            community_buttons: JSON.stringify({
                Button1: {
                    text: communitySection.button1Text,
                    status: communitySection.button1Enabled
                },
                Button2: {
                    text: communitySection.button2Text,
                    status: communitySection.button2Enabled
                }
            }),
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
        const response = await fetch(`${process.env.URL_BACKEND}/crd/update/landingLastSections?id=${communitySection.id}`, requestOptions);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error updating sections:", error);
        throw error;
    }
}

export const updateFooterColor = async (token: string, color: string, id: number) => {
    try {

        const body = {
            footerColor: color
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
        const response = await fetch(`${process.env.URL_BACKEND}/crd/update/landingLastSections?id=${id}`, requestOptions);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error updating sections:", error);
        throw error;
    }
}


export const uploadImage = async (token: string, formData: FormData) => {
    try {
        console.log("Uploading to:", process.env.URL_BACKEND);

        const requestOptions = {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            body: formData,
        };

        const url = `${process.env.URL_BACKEND}/api/upload`;
        const response = await fetch(url, requestOptions);

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to upload image');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error uploading image:", error);
        return { 
            ok: false, 
            message: error instanceof Error ? error.message : "Error uploading image" 
        };
    }
};