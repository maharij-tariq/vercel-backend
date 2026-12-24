import mongoose from "mongoose";
import AddressModel from "../model/Address.js";

export const addressAdd = async(req,res)=>{
    try {
     const user = await AddressModel.create(req.body);
     res.status(201).json({message:'Address save successfully',Address:user})
    } catch (error) {
    res.status(500).json({message: 'Server Error', Error: error.message})
    }
}

export const getAddress = async(req,res)=>{
    try {
       const userId = req.params.userId;
    const  data = await AddressModel.findOne({userId: userId});
    if(!data){
        res.status(404).json({message:'User Not Found'})
    }
    res.status(200).json({message:'Address fetched successfully',User: data})
    } catch (error) {
     res.status(500).json({message:'Server Error:',Error: error.message})   
    }
}