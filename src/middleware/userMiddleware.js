import {body,validationResult} from 'express-validator';
export const userValidation=()=>{
    return[
        body('name')
        .notEmpty().withMessage("name is required")
        .bail()
        .isString().withMessage("Name must be string")
        .bail()
        .isAlpha().withMessage("Name should be in alphabetic character")
        ,

        body('email')
        .notEmpty().withMessage("Email is required")
        .bail()
        .isEmail().withMessage('Invalid email')
        .bail()
        .normalizeEmail(),

        body('address')
        .notEmpty().withMessage("Address is required"),
        
        body('photo').custom((value, { req }) => {
         if (!req.file) {
            throw new Error("Photo is required");
         }
         return true;
           })
    ]
}
//Middleware to check error
export const Validations=(req,res,next)=>{
    const error=validationResult(req);
    if(!error.isEmpty()){
        return res.status(400).json({error:error.array()})
    }
    next();//back to routes


}