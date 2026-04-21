import {body,validationResult} from "express-validator"

export const validators=[
    //Title validation
    body('title').trim().notEmpty().withMessage("Title is required").isString().withMessage("Title must be String"),
    //author validation
    body('author').trim().notEmpty().withMessage("author is required").isString().withMessage("author must be String"),
    //price validation
    body('price').notEmpty().withMessage("Price is required").isFloat({gt:0}).withMessage("Price must be a positive number"),
    //publishedDate validation
    body('publishedDate').notEmpty().withMessage("publishedDate is required").isDate().withMessage("Date must be in write format"),
    //BookDetails-lenguage
    body('bookDetails.language').trim().notEmpty().withMessage("language  is required").isString().withMessage("language  must be String"),
    //BookdETAILS-PAGES
      body('bookDetails.pages').notEmpty().withMessage("pages is required").isInt({gt:0}).withMessage("Pages must be a positive number"),
    //BookDetails-publisher
    body('bookDetails.publisher').trim().notEmpty().withMessage("publisher name is required").isString().withMessage("publisher name must be String"),
]


//Middleware to check error
export const validations=(req,res,next)=>{
    const error=validationResult(req);
    if(!error.isEmpty()){
        return res.status(400).json({error:error.array()})
    }
    next();//back to routes


}