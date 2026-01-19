import express from 'express';
import { register, getStudentsList } from '../controllers/userController.js';

const router = express.Router();

router.post('/register', register);
router.get('/students', getStudentsList);

export default router;
