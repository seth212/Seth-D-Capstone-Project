import { useEffect, useState } from "react";
import { getAssetById, updateAsset } from "../services/api";
import { useParams, useNavigate } from "react-router";
import AssetForm from "../components/AssetForm";

export default function EditAsset() {
const [asset, setAsset] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const {id} = useParams();

const navigate = useNavigate()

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
},[]); 

async function handleUpdate(formData) {
    setError('')
    try{
        await updateAsset(id, formData);
        navigate('/assets')
    } catch(error) {
        setError(error.message)
    }
}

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
    <main className="page-container add-edit-asset-page">
      <AssetForm asset={asset} onSubmit={handleUpdate} />
    </main>
  </>
);
}
