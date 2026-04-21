import express from 'express';
import { middleware } from '../../middleware/middleware.js';

import { allBooks, deleteById, editBook, getAllBook, getById } from '../../controller/bookController/bookController.js';
import { validations, validators } from '../../middleware/validators.js';
const router=express.Router();
router.get('/getAllBook',middleware,getAllBook);
router.post('/addbooks',middleware,validators,validations,allBooks);
router.delete('/deleteBook/:id',middleware,deleteById);
router.get('/getById/:id',middleware,getById);
router.put("/editById/:id",validators,validations,editBook)
export default router;