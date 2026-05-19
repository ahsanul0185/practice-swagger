import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export const authMiddleware = async(req,res,next)=>{
    try {
        const token = req.header("auth-token");

        console.log(token);
        

        if(token === "mytoken") {
            return next();
        }
        // if(!token){
        //     return res.status(401).json({message:"Unauthorized"})
        // }

        // const user = jwt.verify(token,JWT_SECRET);

        // if(!user){
        //     return res.status(401).json({message:"Unauthorized"})
        // }

        // req.user = user;
        return res.status(401).json({message:"Unauthorized"})
    } catch (error) {
        return res.status(401).json({message:"Unauthorized"})
    }
}