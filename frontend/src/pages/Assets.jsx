import { useEffect, useState } from "react";
import { deleteAsset, getAssets } from "../services/api";
import AssetCard from "../components/AssetCard";

export default function Assets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //   function to load assets and update asset state with the results
  async function loadAssets() {
    setLoading(true);
    setError("");
    try {
      const data = await getAssets();
      setAssets(data);
      
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAssets();
  }, []);

  async function handleDelete(id) {
    setError('')
    try {
      const isconfirmed = window.confirm('Are you sure you want to delete this item?');

      if(isconfirmed){
        await deleteAsset(id);
        await loadAssets();
      }
    } catch(error) {
      setError(error.message);
    }
  }

  return (
    <>
      <main className="page-container">
        <h1>Assets: {assets.length}</h1>
        {loading && <p>Loading...</p>}
        {error && <p className="error-message">{error}</p>}
        
          {assets.map((asset) => (
            <AssetCard key={asset._id} asset={asset} onDelete={handleDelete} />
          ))}
      </main>
    </>
  );
}
