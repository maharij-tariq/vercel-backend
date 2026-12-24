import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique: true
    },
    password:{
        type: String,
        required : true
    },
     role: {
    type: String,
    enum: ["customer", "admin"],
    default: "customer"
  }
});

const userModel = mongoose.model("user", userSchema);

export default userModel;