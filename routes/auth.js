//1>>>>> you need to import all the things you are using in this file ,its like a function call
//      to other file ,its dont a know a fuck about the imports of the previous files
const express=require('express');
const validateUser=require('../Validators/validateUser');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

//2>>>>> since we are only using the model we do not need to import the mongoose 
//      import mongoose only when when you are directly using the mongoose
const User=require('../Model/user');
const userAuth = require('../middleware/userAuth');
const redisClient = require('../config/redis');

// 3>>>>you don not need to import the parser as during call it first starts with index.js
//      at that time it has already executed parser commands 


const authRouter=express.Router();
//register 
// we have send the jwt token while the user is registering first time 
authRouter.post('/register',async(req,res)=>{
    // first we have to validate the user using api level validation
    try{
        validateUser(req.body);

        // now we have to post the document in the collection
        // but first we have to convert the password to hash code
        req.body.password=await bcrypt.hash(req.body.password,10);

        // now we can post the data 
        const people=await User.create(req.body);
        
        // now we have to send the jwt token ,we have to give the 
        // payload ->contains non sensetive info about the user and the secrect key for encrytion
        const token = jwt.sign({id: people._id,EmailId:people.EmailId},process.env.SECRET_KEY,{expiresIn:1800});
        res.cookie("token",token);
        res.send("User Created!");
    }
    catch(err)
    {
        res.send("Error : "+err);
    }
});

// login
authRouter.post('/login', async (req, res) => {
    try {
        const user = await User.findOne({ EmailId: req.body.EmailId });

        if (!user) {
            throw new Error("Wrong Credentials!");
        }

        const isAllowed = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!isAllowed) {
            throw new Error("Wrong Credentials!");
        }
        
        // now we have to send the jwt token as respose
        const token=jwt.sign({id:user._id,EmailId:user.EmailId},process.env.SECRET_KEY,{expiresIn:1800});
        res.cookie('token',token);
        res.send("Logged in Successfully!");
    } catch (err) {
        res.send("Error: " + err.message);
    }  
});

// logout feature
authRouter.post('/logout',userAuth,async (req,res)=>{
    // first we have to check if the token is already blocked and if the 
    // token given by the user is a valid one or not

    res.cookie("token",null,{expires:new Date(Date.now())});
    // now we have to expire the token
    const {token}=req.cookies;
    // await redisClient.set("key","value")
    await redisClient.set(`token:${token}`,"Blocked");
    // now we have to set when the token will expire 
    // the info is stored in the payload of the token 
    const payload=jwt.decode(token);
    await redisClient.expireAt(`token : ${token}`,payload.exp);

    res.send("Logged Out Successfuly!");

})

module.exports=authRouter;