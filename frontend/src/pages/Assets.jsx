import { useEffect, useState } from "react";
import { getAssets } from "../services/api";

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
      console.log(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAssets();
  }, []);

  return <>
  <h1>Assets</h1>
  {loading && <p>Loading...</p>}
  {error && <p>{error}</p>}
  {assets.map((asset) => (
    <div key={asset._id}>
      <h3>{asset.deviceName}</h3>
      <p>{asset.manufacturer}</p>
    </div>
  ))}
  </>;
}
