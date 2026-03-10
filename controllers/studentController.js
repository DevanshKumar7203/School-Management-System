import Student from "../models/studentModel.js";


export const createStudent = async (req, res) => {

    try {
        
        const {name, age, gender, email, phoneNo, admittedDate, inchargeTeacher} = req.body;

        const student = await Student.create({
            name,
            age,
            gender,
            email,
            phoneNo,
            admittedDate,
            inchargeTeacher,
            createdBy : req.user._id
        });

        res.status(201).json({
            message : "student is created",
            success : true,
            data : student
        })


    } catch (error) {
        res.status(500).json({
            message : error.message,
            success : false
        })
    }
    
}


export const getStudent = async (req, res) => {

    try {
        
        let student;

        if (req.user.role === "ADMIN") {
            student = await Student.find().populate("createdBy", "name email");

            res.status(200).json({
                message : "student list is fetched",
                success : true,
                count : student.length,
                data : student
            })

        } else if (req.user.role === "TEACHER") {
            student = await Student.find({
                inchargeTeacher : req.user._id
            }).populate("inchargeTeacher", "name email").populate("createdBy", "name email");

            res.status(200).json({
                message : "assigned student list is fetched",
                success : true,
                count : student.length,
                data : student
            })
        }

    } catch (error) {
        res.status(500).json({
            message : error.message,
            success : false
        })
    }
}