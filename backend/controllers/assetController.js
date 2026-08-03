import Asset from "../models/Asset";

//function to get all assets and sort in descending order(newest assets first)
export async function getAssets(req, res) {
  try {
    const assets = await Asset.find().toSorted({ createdAt: -1 });
    res.status(200).json(assets);
  } catch (eror) {
    res.status(400).json({ message: error.message });
  }
}

export default function getAssetById(req, res) {
    try {
        const assets = await Asset.findById(req.params.id);

        if(!asset) {
            return res.status(404).json({message: 'Asset not found'});
        }
    } catch(error) {
        res.status(400).json({message: error.message});
    }
}