import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, 'Name is required'],
    },
    email : {
        type : String,
        required : [true, 'email is required'],
        unique : true,
        trim : true,
        match: [/^\S+@\S+\.\S+$/, "Enter a valid email"],
        lowercase : true
    },
    password : {
        type : String,
        required : [true, 'password is required'],
        trim : true,
        minlength : 6,
        match: [/^[A-Za-z0-9]{6,}$/, "Password must be at least 6 characters"]
    },
    role : {
        type : String,
        required : [true, 'role is required'],
        enum : ["STUDENT","TEACHER", "ADMIN"],
        default : "Student"
    }
}, {
    timestamps : true
})

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    } else {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt)
    }
})

userSchema.methods.matchpassword = async function (enteredpassword) {
    return await bcrypt.compare(enteredpassword, this.password)
}

const user = mongoose.model("user", userSchema)

export default user;