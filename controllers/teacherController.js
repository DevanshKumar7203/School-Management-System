import Teacher from "../models/teacherModel.js";

export const createTeacher = async (req, res) => {

    try {
        
        const {name, specialization, qualification, experience, email} = req.body;

        const teacher = await Teacher.create({
            name,
            specialization,
            qualification,
            experience,
            email,
            createdBy : req.user._id
        })

        res.status(201).json({
            success : true,
            message : "Teacher is created",
            data : teacher
        })

    } catch (error) {
        res.status(500).json({
            message : error.message,
            success : false
        })
    }

}

export const getTeacher = async (req, res) => {
    try {
        
        const teacher = await Teacher.find()

        res.status(200).json({
            success : true,
            message : "Teacher List is fetched",
            data : teacher
        })

    } catch (error) {
        res.status(500).json({
            message : error.message,
            success : false
        })
    }
}

export const updateTeacher = async (req, res) => {

    try {
        
        const teacher = await Teacher.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new : true
            }
        )

        if (!teacher) {
            return res.status(404).json({
                message : "Teacher not found",
                success : false
            })
        }

        res.status(200).json({
            message : "Teacher data is Updated successfully",
            success : true,
            data : teacher
        })

    } catch (error) {
        res.status(500).json({
            message : error.message,
            success : false
        })
    }

}

export const deleteTeacher = async (req, res) => {

    try {
        
        const teacher = await Teacher.findByIdAndDelete(req.params.id);

        if (!teacher) {
            return res.status(404).json({
                message : "teacher not found",
                success : false
            })
        }

        res.status(200).json({
            message : "Teacher is deleted successfully",
            success : true,
            data : teacher
        })

    } catch (error) {
        res.status(500).json({
            message : error.message,
            success : false
        })
    }

}