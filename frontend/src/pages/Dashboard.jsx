import { useState, useEffect } from "react";
import { getAssets } from "../services/api";


export default function Dashboard() {

  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

     const totalAssets = assets.length;

     const availableAssets = assets.filter(
      (asset) => asset.status ==='Available').length

      const assignedAssets = assets.filter(
        (asset) => asset.status === "Assigned",
      ).length;

      const repairAssets = assets.filter(
        (asset) => asset.status === "Repair",
      ).length;

      const retiredAssets = assets.filter(
        (asset) => asset.status === "Retired",
      ).length;
     


    return (
      <>
        <h1>Dashboard</h1>
        <p>Welcome to Fleet. Here's your current asset overview.</p>
        {loading && <p>Loading dashboard...</p>}
        {error && <p className="error-message">{error}</p>}
      </>
    );
}
