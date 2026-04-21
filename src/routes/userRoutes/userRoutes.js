import express from 'express';
import { middleware } from '../../middleware/middleware.js';
import { editUser } from '../../controller/userController/userController.js';
import upload from '../../services/uploadFiles.js';
import { userValidation, Validations } from '../../middleware/userMiddleware.js';
const router=express.Router();
router.put('/updateUser',upload.single('profile'),
    middleware,userValidation(),Validations,editUser);
export default router;