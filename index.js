import express from 'express';
import 'dotenv/config';
import userRouter from './routes/user.routes.js';   
import {authMiddleware} from './middlewares/authmiddleware.js';
import urlRouter from './routes/url.routes.js';
const app = express();
app.use(express.json());




app.use('/user',userRouter, (req, res) => {
  res.send('Hello World!');
});
app.use(urlRouter);

app.listen(8000,'0.0.0.0', () => {
    console.log(process.env.DATABASE_URL);
  console.log('Server is running on port 8000');
});
