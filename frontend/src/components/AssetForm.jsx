import { useState } from "react";

const emptyForm = {
  deviceName: "",
  manufacturer: "",
  model:"",
  serialNumber: "",
  type: "",
  status: "Available",
  assignedTo: "",
  purchaseDate: "",
  warrantyExpiration: "",
  notes: "",
};

export default function AssetForm({asset, onSubmit}) {

  const [formData, setFormData] = useState(asset ?? emptyForm)

  function handleChange(event) {
    const {name, value} = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(formData)
  }
  return (
    <>
      <div className="asset-form-page">
        <form className="asset-form" onSubmit={handleSubmit}>
          <label>
            Device Name
            <input
              type="text"
              name="deviceName"
              value={formData.deviceName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Manufacturer
            <input
              type="text"
              name="manufacturer"
              value={formData.manufacturer}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Model
            <input
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Serial Number
            <input
              type="text"
              name="serialNumber"
              value={formData.serialNumber}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Type
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="">Select a type</option>
              <option value="Laptop">Laptop</option>
              <option value="Desktop">Desktop</option>
              <option value="Phone">Phone</option>
              <option value="Tablet">Tablet</option>
              <option value="Monitor">Monitor</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label>
            Status
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Available">Available</option>
              <option value="Assigned">Assigned</option>
              <option value="Repair">Repair</option>
              <option value="Retired">Retired</option>
            </select>
          </label>

          <label>
            Assigned To
            <input
              type="text"
              name="assignedTo"
              value={formData.assignedTo}
              onChange={handleChange}
            />
          </label>

          <label>
            Purchase Date
            <input
              type="date"
              name="purchaseDate"
              value={formData.purchaseDate}
              onChange={handleChange}
            />
          </label>

          <label>
            Warranty Expiration
            <input
              type="date"
              name="warrantyExpiration"
              value={formData.warrantyExpiration}
              onChange={handleChange}
            />
          </label>

          <label>
            Notes
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
            />
          </label>

          <button className="save-asset-button" type="submit">
            Save Asset
          </button>
        </form>
      </div>
    </>
  );
}
