import { User } from "../models/userModel.js";

export const createUser = async (fullname, email, age, gender, course, termsAccepted) => {
    const user = new User({
        fullname,
        email,
        age: age !== undefined ? Number(age) : undefined,
        gender,
        course,
        termsAccepted
    });
    return await user.save();
};

export const getAllUsers = async () => {
    return await User.find().sort({ createdAt: -1 });
};






