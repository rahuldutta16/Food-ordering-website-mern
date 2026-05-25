import mongoose from "mongoose";

export const connectDB= async ()=>{
    await mongoose.connect('mongodb+srv://rahul:rahul123@cluster0.q0ycq.mongodb.net/food-web').then(()=>console.log("DB Connected"))
}