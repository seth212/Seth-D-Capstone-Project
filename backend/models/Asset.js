import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
    {
        deviceName: {
            type: String,
            required: true
        }, 
        serialNumber: {
            type: String, 
            required: true,
            uppercase: true,
            unique: true,
        }, 
        deviceType: {
            type: String, 
            required: true,
            enum: ['Laptop', 'Desktop', 'Phone', 'Tablet', 'Monitor', 'Other'], 
        }, 
        manufacturer: {
            type: String,
            required: true,
        }, 
        status: {
            type: String,
            enum: ['Available', 'Assigned', 'Repair', 'Retired'],
            default: 'Available',
        },

})