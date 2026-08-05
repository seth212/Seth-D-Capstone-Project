import { Link } from "react-router";

export default function Assetcard({asset, onDelete}) {
  return (
    <>
      <div className="asset-card"></div>
      <h2>{asset.deviceName}</h2>
      <h2>Status: {asset.status}</h2>
      <h2>Manufacturer: {asset.manufacturer}</h2>
      <h2>Serial Number: {asset.serialNumber}</h2>
      <h2>Assigned To: {asset.assignedTo || 'Not assigned'}</h2>
      <h2>Purchase Date: {asset.purchaseDate || 'Not provided'}</h2>
      <h2>Warranty Expiration: {asset.warrantyExpiration || 'Not provided'}</h2>
      <button onClick={() => onDelete(asset._id)}>Delete</button>
      <Link to={`/assets/edit/${asset._id}`}>
      <button>Edit</button></Link>
    </>
  );
}
