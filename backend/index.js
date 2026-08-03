import express from 'express';
import connectDB from './db.js';
import 'dotenv/config.js'
import assetRoutes from './routes/assetRoutes.js'
import morgan from 'morgan';

const app = express();
const port = 3000;

app.use(express.json())
app.use(morgan('dev')) //logging middleware

app.get('/', (req, res) => {
    res.send({mesage: 'Fleet is up and running'})
})

app.use('/api/assets', assetRoutes);

//starting my server
app.listen(port, () => {
    console.log('Listening on port', port)
    connectDB(); //calling database connection function
})