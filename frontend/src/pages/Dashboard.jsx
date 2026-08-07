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

     // getting total number of assets to use for dashboard cards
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
        <main className="dashboard-page">
          <div className="dashboard-header">
          <h1>Dashboard</h1>
          <p>Welcome to Fleet. Here's your current asset overview.</p>
          </div>

          {loading && <p>Loading dashboard...</p>}
          {error && <p className="error-message">{error}</p>}

              {!loading && !error && (
      <div className="dashboard-grid">
        <article className="stat-card total-card">
          <p className="stat-label">Total Assets</p>
          <h2 className="stat-number">{totalAssets}</h2>
        </article>

        <article className="stat-card available-card">
          <p className="stat-label">Available</p>
          <h2 className="stat-number">{availableAssets}</h2>
        </article>

        <article className="stat-card assigned-card">
          <p className="stat-label">Assigned</p>
          <h2 className="stat-number">{assignedAssets}</h2>
        </article>

        <article className="stat-card repair-card">
          <p className="stat-label">In Repair</p>
          <h2 className="stat-number">{repairAssets}</h2>
        </article>

        <article className="stat-card retired-card">
          <p className="stat-label">Retired</p>
          <h2 className="stat-number">{retiredAssets}</h2>
        </article>
      </div>
    )}
  </main>
      </>
    );
}
