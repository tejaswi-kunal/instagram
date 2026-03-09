const express=require('express');
const userAuth=require('../middleware/userAuth');
const commentsRouter=express.Router();


commentsRouter.get("/read",userAuth,async (req,res)=>{
    try{
        res.status(200).send("comments readed");
    }catch(err){
        res.status(500).send(err.message);
    }
});

commentsRouter.post("/write",userAuth,async (req,res)=>{
    try{
        res.send("comments uploaded successfully");
    }catch(err){
        res.send(err.message);
    }
});

commentsRouter.patch("/edit",userAuth,async (req,res)=>{
    try{
        res.send("comments updated successfully!");
    }catch(err){
        res.send(err.message);
    }
});

module.exports=commentsRouter;