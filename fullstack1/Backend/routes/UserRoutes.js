import express from 'express'
import {AllData,FindDataId,signUp,login} from '../controller/UserController.js'
const router=express.Router()
router.get("/",(req,res)=>{
    res.json("Home Pages")
})
router.post("/signup", signUp)
router.post("/login", login)

// routes.get("/alldata",)
router.get('/alldata', AllData);
router.get('/products/:id',FindDataId);
router.get("/Instgrame",(req,res)=>{
    res.send("Instgrame")
})
router.get("/Facebook",(req,res)=>{
    res.send("FaceBook Page")
})

export default router