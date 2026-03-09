require("dotenv").config();
// .config() looks for .env in the project root by default, not inside config.

const express=require('express');
const main=require('./databse');
const cookieParser = require('cookie-parser');
const authRouter=require('./routes/auth');
const commentsRouter=require('./routes/comments');
const userRouter=require('./routes/users');
const redisClient=require('./config/redis');


const app=express();

// parsers
app.use(express.json());
app.use(cookieParser());

// auth
app.use('/auth',authRouter);


// comments
app.use('/comments',commentsRouter);


// users
app.use('/user',userRouter);

// connection intialization
const intializeConnection=async()=>{
    try{
        await Promise.all([redisClient.connect(),main()]);
        console.log("DB Connected");

        app.listen(process.env.PORT,()=>{
            console.log("Listening At Port 900");
        })
    }catch(err){
        console.log(err);
    }
}

intializeConnection();