import mongoose from 'mongoose'

const connectData=()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/employee").then(()=>console.log("Connected Data Base")).catch(err=>console.log(err))
}
export default connectData