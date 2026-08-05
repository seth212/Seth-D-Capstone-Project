const BASE_URL = "http://localhost:3000/api/assets";

export async function getAssets(){
    const response = await fetch(BASE_URL);

    if(!response.ok) {
        throw new Error('Failed to fetch assets');
    }

    return await response.json();
}


export async function deleteAsset(id) {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method:'DELETE'
    }); 

    if(!response.ok) {
        throw new Error('Failed to delete asset');
    }
    return await response.json();
}

export async function createAsset(assetData) {
    const response = await fetch(BASE_URL, {
        method: 'POST',
        headers:{
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(assetData),
    });

    if(!response.ok) {
        throw new Error('Failed to create asset')
    }
    return await response.json();
}

export async function getAssetById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch asset");
  }

  return await response.json();
}

export async function updateAsset(id, formData) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update asset");
  }

  return await response.json();
}
