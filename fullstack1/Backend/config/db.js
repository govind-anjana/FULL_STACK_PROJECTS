import mongoose from 'mongoose'

const connectData =()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/e-comm").then(()=>console.log("connected Successfully")).catch(err=>console.log(err))
}

export default connectData