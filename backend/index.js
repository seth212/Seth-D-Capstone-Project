import express from 'express';
import connectDB from './db.js';
import 'dotenv/config.js'

const app = express();
const port = 3000;

//starting my server
app.listen(port, () => {
    console.log('Listening on port', port)
    connectDB(); //calling database connection function
})