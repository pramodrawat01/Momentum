import { model, Schema } from "mongoose";
import validator from "validator"
const userSchema = new Schema({
    firstName : {
        type : String,
        required : true
    },
    lastName : {
        type : String,
    },
    userName : {
        type : String,
        required : true,
        unique : true
    }, 
    password : {
        type : String,
        required :true,
        minlength : 8,
        maxlength : 15,
        validate : (val) => {
            return validator.isStrongPassword(val)
        } 
    },
    email : {
        type  : String,
        required : true,
        validate : (val) =>{
            validator.isEmail(val)
        }
    },
    otp : {
        type : String
    },
    otpExpires : {
        type : Date
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    bio : {
        type : String,
        default : "",
        maxlength : 500
    },
    profilePicture : {
        type : String,
        default : null
    }
})

const userModel = model('Users', userSchema)
export default userModel