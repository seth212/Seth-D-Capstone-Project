import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
    {
        deviceName: {
            type: String,
            required: true,
            trim: true,
        }, 
        serialNumber: {
            type: String, 
            required: true,
            uppercase: true,
            unique: true,
            trim: true,
        }, 
        type: {
            type: String, 
            required: true,
            enum: ['Laptop', 'Desktop', 'Phone', 'Tablet', 'Monitor', 'Other'], 
        }, 
        manufacturer: {
            type: String,
            required: true,
            trim: true,
        },
        model: {
            type: String,
            required: true,
            trim: true,
        }, 
        status: {
            type: String,
            enum: ['Available', 'Assigned', 'Repair', 'Retired'],
            default: 'Available',
        },
        assignedTo: {
            type: String,
            default: '',
            trim: true,
        },
        purchaseDate: {
            type: Date,
        },
        warrantyExpiration: {
            type: Date,
        },
        notes: {
            type: String,
            default: '',
            trim: true,
        },
    }, {
        timestamps: true,
    });

    export default mongoose.model('Asset', assetSchema); //exporting schema so we can use it in controller. 