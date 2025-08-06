const express=require('express');
require('dotenv').config();
const mongoose=require('mongoose');
const userRouter=require('../backend/routers/userRoutes')
const dbConnect=require('./config/database');

const app=express();

const PORT=process.env.PORT||5000;

app.use(express.json());    

app.listen(function(req,res,next){
    console.log("global level middleware");
})
app.use('/api/user',userRouter)






dbConnect().then(()=>{
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
});
