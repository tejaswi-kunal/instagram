const express=require('express');
const userAuth=require('../middleware/userAuth');
const User=require('../Model/user');

const userRouter=express.Router();
userRouter.get("/info",userAuth,async (req,res)=>{
    
    try{
        console.log("here we are")
        const user=await User.findById(req.result);

        if(!user)
        {
            throw new Error("Wrong Credentials!");
        }
        res.send(user);

    }
    catch(err)
    {
        res.status(400).send("Error : " + err.message);
    }

})

userRouter.patch('/update',userAuth,async(req,res)=>{
    // we want to update the data 
    try
    {
        await User.findByIdAndUpdate(req.result,{$set:req.body},{runValidators:true});
        res.send("Updated Successfully!");
    }
    catch(err)
    {
        res.send("Error : "+err);
    }

});

userRouter.delete('/delete',userAuth,async(req,res)=>{
    // we want to delete a particular user
    try
    {
        await User.findByIdAndDelete(req.result);
        res.send("Deleted Successfully!");
    }
    catch(err)
    {
        res.send(err);
    }
});

module.exports=userRouter;