import app from './app.js';
import connectDB from './db/db.js';

import dotenv from 'dotenv'


dotenv.config()

const PORT = process.env.PORT || 8000;

connectDB();




app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})