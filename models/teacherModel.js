import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    specialization : {
        type : String,
        required : true
    },
    qualification : {
        type : String,
        required : true
    },
    experience : {
        required : true,
        type : Number
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    createdBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user"
    }
},{
    timestamps : true
})

const Teacher = mongoose.model("Teacher", teacherSchema);

export default Teacher;