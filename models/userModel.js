import { verify } from "crypto";
import mongoose, { mongo } from "mongoose";
import { unique } from "next/dist/build/utils";


const userSchema= new mongoose.Schema({
  username : {
    type : String,
    required : [true,"Please Provide a Username"],
    unique : [true,"This Username already exists"] 
  },
  email : {
    type : String,
    required : [true,"Please Provide an email"],
    unique : [true,"This email already exists"] 
  },
  password : {
    type : String,
    required : [true,"Please Provide a password "]
  },
  isVerified : {
    type : Boolean,
    default : false,
  },
  isAdmin :{
    type : Boolean,
    default : false,
  },
  forgotPasswordToken : String,
  forgotPasswordTokenExpiry : Date,
  verifyToken : String,
  verifyTokenExpiry : Date,

})


const User = mongoose.models.users || mongoose.model("users",userSchema)

export default User 