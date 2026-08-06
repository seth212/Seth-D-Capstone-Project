import { Link } from "react-router";
import { formatDate } from "../utils/formatDate";
import { getstatusColor } from "../utils/getStatusColor";

export default function Assetcard({asset, onDelete}) {
  return (
    <>
      <div className="asset-card">
        <h2>Device Name: {asset.deviceName}</h2>
        <h2>
          Status:
          <span className={getstatusColor(asset.status)}>{asset.status}</span>
        </h2>
        <h2>Manufacturer: {asset.manufacturer}</h2>
        <h2>Model: {asset.model}</h2>
        <h2>Serial Number: {asset.serialNumber}</h2>
        <h2>Assigned To: {asset.assignedTo || "Not assigned"}</h2>
        <h2>
          Purchase Date: {formatDate(asset.purchaseDate) || "Not provided"}
        </h2>
        <h2>
          Warranty Expiration:{" "}
          {formatDate(asset.warrantyExpiration) || "Not provided"}
        </h2>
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
