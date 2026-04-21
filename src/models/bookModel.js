import mongoose from 'mongoose';
const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    publishedDate:{
        type: Date,
        required:true
    },
    bookDetails:{
        language:{
            type:String,
            required:true

        },
        pages:{
            type:Number,
            required:true
        },
        publisher:{
            type:String,
            required:true
        }
    }
    
},{timestamps:true});
const book=mongoose.model('book',bookSchema);
export default book;