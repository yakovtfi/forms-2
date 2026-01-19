import { registerUser, getStudents } from '../services/userService.js';

export const register = async (req, res) => {
    try {
        const { fullname, email, age, gender, course } = req.body;
        const user = await registerUser(fullname, email, age, gender, course);
        res.status(201).json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getStudentsList = async (req, res) => {
    try {
        const students = await getStudents();
        res.status(200).json({ success: true, data: students });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
