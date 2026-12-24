import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import userModel from "../model/model.js";

export const loginData = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
     return res.status(404).json({ success: false, message: "User not found" });
    }
    const compare = await bcrypt.compare(password, user.password);
    console.log('password:', password)
    if (!compare) {
      return res.status(401).json({ success: false, message: "Invalid Credential" });
    }
    const token = jwt.sign({ id: user._id,    role: user.role },
       process.env.JWT_SECRET_KEY, {
      expiresIn: "15m",
    });
    const isProd = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
res.cookie("token", token, {
  httpOnly: true,
  secure: isProd,                // Vercel HTTPS par true, local HTTP par false
  sameSite: isProd ? "none" : "lax", // Cross-origin HTTPS ke liye "none"
  path: "/",
  maxAge: 15 * 60 * 1000,
});

    res.cookie("token", token, {
  httpOnly: true,
  secure: isProd,             
  sameSite: isProd ? "none" : "lax", 
  path: "/",
  maxAge: 15 * 60 * 1000,
}).status(201).json({ success: true, message: "Login Successfully",user:{
        id:user._id,
        name: user.name,
        email: user.email,
        role: user.role
    }
    });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "SERVER ERROR",
        error: error.message,
      });
  }
};
