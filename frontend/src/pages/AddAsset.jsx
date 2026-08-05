import { useState } from "react";
import AssetForm from "../components/AssetForm";
import { createAsset } from "../services/api";
import {useNavigate} from "react-router" //to navigate to a new page after form submission

export default function AddAsset() {
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  async function handleCreate(form) {
    setError('');
    setSaving('true');

    try{
      await createAsset(formData)
        navigate('/assets');
      } catch(error) {
        setError(error.message)
      } finally {
        setSaving(false);
      }
  }

  return (
    <>
      <h1>Add Asset</h1>
      <AssetForm onSubmit={handleCreate}/>

    </>
  );
}
