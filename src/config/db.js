import mongoose from "mongoose";
// const MONGODB_URL=process.env.MONGODB_URL;
// mongoose.connect(MONGODB_URL)
// .then(()=>{
//     console.log("Mongodb is connected sucessfully")
// })
// .catch((err)=>{

//     console.log(`Error while connecting mongodb ${err}`)
// })


const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("MongoDB connected successfully");
    }catch(err){
        console.log('MongoDB connection error',err);
        process.exit(1);      //process.exit stops the node.js completely.
    }
}

export default connectDB;