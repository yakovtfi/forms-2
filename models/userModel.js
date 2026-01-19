import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullname: String,
    email:String,
    age:Number,
    gender:String,
    course:String,
    termsAccepted: Boolean,
    createdAt: Date
})
export const User = mongoose.model("users",userSchema)