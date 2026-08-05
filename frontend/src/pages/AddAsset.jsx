import AssetForm from "../components/AssetForm";

export default function AddAsset() {
  return (
    <>
      <h1>Add Asset</h1>
      <AssetForm onSubmit={handleCreate}/>

    </>
  );
}
