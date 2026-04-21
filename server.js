import express from 'express';
import 'dotenv/config';
import connectDB from './src/config/db.js';
import authRouter from "./src/routes/authRoutes/authRoutes.js";
import userRoutes from './src/routes/userRoutes/userRoutes.js';
import bookRoutes from './src/routes/bookRoutes/bookRoutes.js'
const app=express();



//middlewareto parse data  that is coming from frontent 
app.use(express.json());


//db connection
connectDB();

//api
app.use('/api',authRouter)
app.use('/api',userRoutes)
app.use('/api',bookRoutes)



//listening to server
const PORT=process.env.PORT||3000;
app.listen(PORT,()=>{
    console.log(`Server is listening on  port ${PORT} `)
});

