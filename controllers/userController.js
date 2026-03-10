import User from "../models/user.js";
import jwt from "jsonwebtoken"


const generateToken = (id, role) => {

    return jwt.sign({
            id, role
        },
        process.env.JWT_SECRET,
        {
            expiresIn : "7d"
        }
    )
};


export const registerUser = async (req, res) => {
    try {

        const {name, email, password, role} = req.body

        const userExist = await User.findOne({email})

        if (userExist) {
            return res.status(401).json({
                message : "User already exist",
                success : false
            })
        }

        const user = await User.create({
            name,
            email,
            password,
            role
        })

        res.status(201).json({
            message : "User is created",
            data : {
                id : user._id,
                name : user.name,
                password : user.password,
                email : user.email,
                role : user.role
            }
        })

    } catch (error) {
        res.status(500).json({
            message : error.message,
            success : false
        })
    }
}


export const loginUser = async (req, res) => {

    try {
        
        const {email, password} = req.body

        const user = await User.findOne({email})

        if (!user) {
            return res.status(401).json({
                message : "email or user is not found",
                success : false
            })
        }

        const isPasswordMatch = await user.matchpassword(password)

        if (!isPasswordMatch) {
            return res.status(401).json({
                message : "password not matched",
                success : false
            })
        }



        const token = generateToken(user._id, user.role)

        res.cookie("token", token, {
            httpOnly : true,
            sameSite : 'lax',
            secure : false,
            maxAge : 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({
            message : "Login successfully",
            success : true,
            token : token,
            data : {
                id : user._id,
                name : user.name,
                email : user.email,
                role : user.role
            }
        })


    } catch (error) {
        res.status(500).json({
            message : error.message,
            success : false
        })
    }
}


export const logoutUser = async (req, res) => {

    res.clearCookie("token")
    res.status(200).json({
        message : "User is logout successfully",
        success : true
    })

}

// export const test = (req, res) => {
//     res.status(200).json({
//         message : "role is defined",
//         success : true
//     })
// }