import express from 'express';
import router from './routes/userRoutes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import teacherRoutes from './routes/teacherRoutes.js'

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(cors());

app.use('/auth', router);

app.use('/auth/api', teacherRoutes)

app.get('/', (req, res) => {
    res.send("Hello");
})

export default app;