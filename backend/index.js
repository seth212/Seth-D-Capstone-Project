import express from 'express';
import connectDB from './db.js';
import 'dotenv/config.js'
import assetRoutes from './routes/assetRoutes.js'
import morgan from 'morgan';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json())
app.use(morgan('dev')) //logging middleware

app.get('/', (req, res) => {
    res.send({message: 'Fleet is up and running'})
})

app.use('/api/assets', assetRoutes);

//starting my server
app.listen(port, () => {
    console.log('Listening on port', port)
    connectDB(); //calling database connection function
})