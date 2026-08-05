import { useEffect, useState } from "react";
import { getAssetById } from "../services/api";
import { useParams } from "react-router";
import AssetForm from "../components/AssetForm";

export default function EditAsset() {
const [asset, setAsset] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const {id} = useParams();

async function loadAsset() {
    try{
        setLoading(true);
        setError('')
        const data = await getAssetById(id);
        setAsset(data);
    } catch(error) {
        setError(error.message);
    } finally {
        setLoading(false)
    }
}

useEffect(() => {
    loadAsset();
},[]) 

if (loading) {
  return <p>Loading...</p>;
}

if (error) {
  return <p>{error}</p>;
}

if (!asset) {
  return <p>Asset not found.</p>;
}

return (
    <>
    <AssetForm asset={asset} onSubmit={handleUpdate} />
    </>
)
}
