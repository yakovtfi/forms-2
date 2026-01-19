import express from 'express';
import { connectDatabase } from './config/mongoConfig.js';
import { PORT } from './config/server.js';
import userRouter from './routes/userRoutes.js';

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/',userRouter);



connectDatabase().then((connected) => {
    if (connected) {
        app.listen(PORT, () => {
            console.log(`Server is running on port http://localhost:${PORT}`);
        });
    }
});
