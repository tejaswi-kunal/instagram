const redisClient=require('../config/redis');
const jwt=require('jsonwebtoken');

const userAuth=async (req,res,next)=>{
    // here before giving access to any of the task first we have to verify the jwt token
    try{
        // we have to also check if the token is not in the blocked list in redis
        const isBlocked=await redisClient.exists(`token:${req.cookies.token}`);

        if(isBlocked)
        {
            throw new Error("Token Is Blocked!");
        }
        const payload=jwt.verify(req.cookies.token,'darkingz');
        // if the jwt token is a valid one we will get the payload of the token as 
        // as result else error will be thrown
        const result=payload.id;
        req.result=result;
        next();
    }catch(err){
        res.send("Error : " + err);
    }
}

module.exports=userAuth;