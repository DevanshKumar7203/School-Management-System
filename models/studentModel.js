import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({

    name : {
        type : String,
        trim : true,
        required : [true, "Name is required"]
    },

    age : {
        type : Number,
        required : true
    },

    gender : {
        type : String,
        enum : ["Male", "Female", "Others"]
    },

    email : {
        type : String,
        trim : true,
        unique : true,
        required : [true, "email is required"]
    },

    phoneNo : {
        type : String,
        trim : true,
        unique : true,
        minlength : [10, "number should not be less than 10"],
        maxlength : [10, "number should be not greater than 10"]
    },

    admittedDate : {
        type : Date,
        default : Date.now
    },

    inchargeTeacher :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Teacher",
        required : true
    },

    createdBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user",
        required : true
    }
},{
    timestamps : true
})

const Student = new mongoose.model('Student', studentSchema)

export default Student;