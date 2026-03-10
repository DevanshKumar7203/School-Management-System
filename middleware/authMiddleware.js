import jwt from "jsonwebtoken";
import User from '../models/user.js'



export const auth = async (req, res, next) => {

    try {
        
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message : "token is not found",
                success : false
            })
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        if (!decode) {
            return res.status(400).json({
                message : "token is wrong",
                success : false
            })
        }

        const user = await User.findById(decode.id)

        if (!user) {
            return res.status(401).json({
                message : "User is not authenticated",
                success : false
            })
        }

        req.user = user;

        next();
        

    } catch (error) {
        res.status(500).json({
            message : error.message,
            success : false
        })
    }
    
}


export const authorize = (...roles) => {
    return(req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message : `Role ${req.user.role} access is denied`,
                success : false
            })
        }
        next();
    }
}