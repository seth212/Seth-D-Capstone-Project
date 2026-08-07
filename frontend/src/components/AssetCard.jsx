import { Link } from "react-router";
import { formatDate } from "../utils/formatDate";
import { getstatusColor } from "../utils/getStatusColor";

export default function Assetcard({asset, onDelete}) {
  return (
    <>
      <div className="asset-card">
        <h3>Device Name:</h3> {asset.deviceName}
        <h3>Status: </h3>
        <span className={getstatusColor(asset.status)}>{asset.status}</span>
        <h3>Manufacturer:</h3> {asset.manufacturer}
        <h3>Model: </h3>
        {asset.model}
        <h3>Type:</h3> {asset.type}
        <h3>Serial Number: </h3>
        {asset.serialNumber}
        <h3>Assigned To: </h3> {asset.assignedTo || "Not assigned"}
        <h3>Purchase Date: </h3>
        {formatDate(asset.purchaseDate) || "Not provided"}
        <h3>Warranty Expiration: </h3>
        {formatDate(asset.warrantyExpiration) || "Not provided"}
        <div className="asset-actions">
          <Link to={`/assets/edit/${asset._id}`}>
            <button className="edit-button">Edit</button>
          </Link>
          <button className="delete-button" onClick={() => onDelete(asset._id)}>
            Delete
          </button>
        </div>
      </div>
    </>
  );
}
