import User from "../models/userModel.js";
import bcrypt from "bcryptjs"
import genToken from "../utils/token.js";

export const signUp =async (req,res)=>{
    try{
        const {fullName,email,password,phone,role}=req.body;
        const user = await User.findOne({email})
        if(user){
            return res.status(400).json({message:"User already exists"})
        }
        if(password.length<6){
            return res.status(400).json({message:"Password must be at least 6 characters"})
        }
        if(phone.length<10){
            return res.status(400).json({message:"Phone number must be at least 10 digits"})
        }
        const hashPswd = await bcrypt.hash(password,10);
        user = await User.create({
            fullName,
            email,
            role,
            phone,
            password:hashPswd
        })
        const token = user.genToken(_id);
        res.cookie("token",token,{
            secure:false,
            sameSite:"strict",  
            httpOnly:true,
            maxAge:7*24*60*60*1000
        })
        res.status(201).json({message:"User created successfully",user})
    }catch(err){
        res.status(500).json(`Signup error ${err.message}`)
    }
}
export const signIn =async (req,res)=>{
    try{
        const {email,password}=req.body;
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"User not found"})
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"})
        }
        const token = user.genToken(_id);
        res.cookie("token",token,{
            secure:false,
            sameSite:"strict",  
            httpOnly:true,
            maxAge:7*24*60*60*1000
        })
        res.status(201).json({message:"User signed in successfully",user})
    }catch(err){
        res.status(500).json(`Signin error ${err.message}`)
    }
}
export const signOut =async (req,res)=>{
    try{
        res.clearCookie("token");
        return res.status(200).json({message:"User signed out successfully"})
    }
    catch(err){
        res.status(500).json(`Signout error ${err.message}`)
    }
}