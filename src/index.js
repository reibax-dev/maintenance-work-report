import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import connectDB from './dataBase/connection.js';

const app = express();
const port = process.env.PORT || process.env.APP_PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api', (req, res) => {
    res.json({ message: 'Maintenance Tracker API' });
});

await connectDB();

app.listen(port, () => {
    console.log(`Server PORT ${port}`);
});
