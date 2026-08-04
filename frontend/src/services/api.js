const BASE_URL = "http://localhost:3000/api/assets";

export async function getAssets(){
    const response = await fetch(BASE_URL);

    if(!response.ok) {
        throw new Error('Failed to fetch assets');
    }

    return await response.json();
}