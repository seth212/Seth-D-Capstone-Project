import Asset from "../models/Asset.js";

//GET
//function to get all assets and sort in descending order(newest assets first)
export async function getAssets(req, res) {
  try {
    const assets = await Asset.find().sort({ createdAt: -1 });
    res.status(200).json(assets);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

//GET
// function get an asset by it's ID. 
export async function getAssetById(req, res) {
    try {
        const asset = await Asset.findById(req.params.id);

        if(!asset) {
            return res.status(404).json({message: 'Asset not found'});
        }

        res.status(200).json(asset)
    } catch(error) {
        res.status(400).json({message: error.message});
    }
}

//POST
// function to create a new asset
export async function createAsset(req, res) {
    try {
        const asset = await Asset.create(req.body);
        res.status(200).json(asset);
        
    } catch(error) {
        res.status(400).json({message: error.message});
    }
}

//PUT
//function to update an asset
export async function updateAsset(req, res) {
    try {
        const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, 
            {
            returnDocument: "after", //tells mongoose to return the modified document after update.
            runValidators: true, //enforce schema validation on update. 
        });

        if(!asset) {
            return res.status(404).json({message: 'Asset not found'})
        }
        res.status(200).json(asset)
    } catch (error) {
        res.status(400).json({message: error.message})
    }
}

//DELETE
//function to delete an asset
export async function deleteAsset(req, res) {
    try {
        const asset = await Asset.findByIdAndDelete(req.params.id);

        if(!asset) {
            res.status(404).json({message: 'Asset not found'});
        }

        res.status(200).json({message: 'Asset deleted successfully'});

    } catch(error) {
        res.status(400).json({message: 'Invalid asset ID'});
    }
}