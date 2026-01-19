import { createUser, getAllUsers } from '../dal/mongoDAL.js';

export const registerUser = async (fullname, email, age, gender, course, termsAccepted) => {
    return await createUser(fullname, email, age, gender, course, termsAccepted);
};

export const getStudents = async () => {
    return await getAllUsers();
};
