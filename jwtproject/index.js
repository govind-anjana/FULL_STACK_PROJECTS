import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connextData from "./config/db.js";
import router from "./routes/UserRoutes.js";
import rigsters from "./routes/Rigster.routes.js";
import bcrypt from 'bcryptjs'
// import auth from "./middleware/auth.js";
dotenv.config();
const app = express();
app.use(cors());
const password="Govind@123"
const hashpassword=await bcrypt.hash(password,10)
const isMatch=await bcrypt.compare("Govind@123",hashpassword)
console.log(hashpassword,isMatch)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
connextData();
app.use("/user", router);
// app.use(auth);
app.use(rigsters);
app.listen(process.env.PORT, () => {
  console.log(`http://localhost:${process.env.PORT}`);
});
