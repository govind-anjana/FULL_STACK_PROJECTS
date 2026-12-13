import express from 'express';
import dotenv from 'dotenv'
import ConnectDB from './config/db.js'
import cors from 'cors'
// import mongoose from 'mongoose';

import userRoutess from './routes/UserRoutes.js'
dotenv.config()
const app=express()
app.use(express.json())
app.use(cors())
ConnectDB()
app.use("/",userRoutess)

 
app.listen(process.env.PORT,()=>{
    console.log(`http://localhost:${process.env.PORT}`);
})
// console.log('govind')