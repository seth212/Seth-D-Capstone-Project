import { useEffect, useState } from "react";
import { deleteAsset, getAssets } from "../services/api";
import AssetCard from "../components/AssetCard";
import SearchBar from "../components/SearchBar";

export default function Assets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All')

  // filtering asset list for search feature and status filter
  const filteredAssets = assets.filter((asset) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch = 
      asset.deviceName.toLowerCase().includes(search) ||
      asset.manufacturer.toLowerCase().includes(search) ||
      asset.serialNumber.toLowerCase().includes(search);
    
    const matchesStatus = 
    statusFilter === 'All' ||
    asset.status === statusFilter;

    return matchesSearch && matchesStatus
  });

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
        <h1>Assets</h1>
        {loading && <p>Loading...</p>}
        {error && <p className="error-message">{error}</p>}
        <div className="search-controls">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <select className="stat-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All</option>
            <option value="Available">Available</option>
            <option value="Assigned">Assigned</option>
            <option value="Repair">Repair</option>
            <option value="Retired">Retired</option>
          </select>
        </div>

        {filteredAssets.map((asset) => (
          <AssetCard key={asset._id} asset={asset} onDelete={handleDelete} />
        ))}
      </main>
    </>
  );
}
