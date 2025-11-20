import { prismaClient } from "../routes/index.js";
import {compareSync, hashSync} from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export const RegisterController = async(req,res)=>{
    try {
        const {name, email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({message:"All fields are required"})
        }

        const userExists = await prismaClient.user.findFirst({
            where:{
                email:email
            }
        })

        if(userExists){
            return res.status(400).json({message:"User Already Exists"})
        }

        const hashPassword = hashSync(password,8)

        const user = await prismaClient.user.create({
            data:{
                name:name,
                email:email,
                password:hashPassword
            }
        })

        return res.status(201).json({
            message:"User Created Successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({message:"Something Went Wrong"})
    }
}

export const LoginController = async(req,res)=>{
    try {
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({message:"All fields are required"})
        }

        const userExists = await prismaClient.user.findFirst({
            where:{
                email:email
            }
        })

        if(!userExists){
            return res.status(404).json({message:"User not found"})
        }

        const comparePassword = compareSync(password,userExists.password)

        if(!comparePassword){
            return res.status(400).json({message:"Invalid Password"})
        }

        const token = await jwt.sign({id:userExists.id},JWT_SECRET)

        return res.status(200).json({
            message:"User LoggedIn Sucessfully",
            token,
            userExists
        })
    } catch (error) {
        return res.status(500).json({message:"Something Went Wrong"})
    }
}

export const getUserInfoController = async(req,res)=>{
    try {
        const userId = req.user.id;

        const user = await prismaClient.user.findFirst({
            where:{id:userId}
        })

        return res.status(200).json({
            message:"User Info Fetched Successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({message:"Something Went Wrong"})
    }
}