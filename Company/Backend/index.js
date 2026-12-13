import express, { urlencoded } from "express";
import dotenv from "dotenv";
import cors from 'cors'
import userroutes from './routes/Userroutes.js';
import connectData from './config/db.js'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4003;
connectData();
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }));
app.use("/",userroutes)

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});

