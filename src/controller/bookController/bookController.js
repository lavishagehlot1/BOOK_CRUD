
import book from "../../models/bookModel.js";
//add book details
export const allBooks=async(req,res)=>{
    try{
        const bookData=req.body;
        console.log("Book Data from postman-",bookData);
        const{title,author,price,publishedDate,bookDetails}=req.body;
        
        if(!title||!author||!price||!publishedDate||!bookDetails?.language||!bookDetails?.pages||!bookDetails?.publisher){
            return res.status(400).json({message:"All fields are required"})
        }

        const books=await book.create({
            title,
            author,
            price,
            publishedDate,
            bookDetails,
            
            
        })
        console.log(books.id);
        return res.status(201).json({message:"Book addedd successfully",BookId:books._id})
    }catch(err){
        console.log("ERROR----",err);
        return res.status(500).json({message:"Server error---",Error:err.name})
    }
}








//get all books 
export const getAllBook=async(req,res)=>{
    try{
        const books=await book.find({});//blank object to get all data

        if(books.length===0){ //find alwys returns an array so we are using books.length
            return res.status(404).json({message:"book is not found"})
        }
        return res.status(200).json({message:"Book data fetch successfully",books})

    }catch(err){
        console.log("ERROR----",err);
        return res.status(500).json({mesage:"Server error",Error:err.name})
    }
}


//delete by id
export const deleteById=async(req,res)=>{
    try{
        const bookId=req.params.id;
        console.log("hiiiii---",req.params.id)
        console.log("Book id-",bookId);
        const getId=await book.findByIdAndDelete(bookId);
        console.log("book---",getId)
        if(!getId){
            return res.status(404).json({message:"Book id won't found",getId});

        }
        return res.status(200).json({message:"Book deleted successfully",
            book:{
                bookName:book.title,
                
            }
        })

    }catch(err){
        console.log("ERROR--",err);
        return res.status(500).json({message:"Server Error",Error:err.name})
    }
}


//get by id
export const getById=async(req,res)=>{
    try{
        const id=req.params.id;
        console.log("ID---",id);
        const Id=await book.findById(id);
        if(!Id){
            return res.status(404).json({message:"Book id won't found"}) //404 cozcilent askedfor specificresource here.
        }
        return res.status(200).json({message:"Book data fetched sucessfully",Id})
    }catch(err){
        console.log("Error---",err);
        return res.status(500).json({json:"Server error-",err});
    }
};

//edit book data
export const editBook=async(req,res)=>{
try{
    const Id=req.params.id;
    console.log("ID---",Id);
    const{title,author,price,publishedDate,bookDetails}=req.body;

    const editId=await book.findByIdAndUpdate(
        Id,
        {
        title,
        author,
        price,
        publishedDate,
        bookDetails
        },{new:true}
        
    )
    if(!editId){
        return res.status(404).json({message:"Not found"})
    }
    return res.status(200).json({message:"BookData updated successfully",editId});

}catch(err){
    console.log("Error--",err);
    return res.status(500).json({message:"Server error:",err})
}
}