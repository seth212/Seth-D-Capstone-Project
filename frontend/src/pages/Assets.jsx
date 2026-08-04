import { useEffect, useState } from "react";
import { getAssets } from "../services/api";

export default function Assets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

//   function to load assets and update asset state with the results
  async function loadAssets() {
    try {
      setLoading(true);
      const data = await getAssets();
      setAssets(data);
      console.log(assets)
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAssets();
  }, []);

  return (
    <>
      {assets}
    </>
  );
}
