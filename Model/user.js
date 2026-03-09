const mongoose=require('mongoose');
const {Schema}=mongoose;


const userSchema=new Schema({
    firstName:{
        type:String,
        required:true,
        minlength:3,
        maxlength:50
    },
    
    lastName:{
        type:String,
        minlength:3,
        maxlength:50
    },

    gender:{
        type:String,
        enum:['male','female','others']
    },

    age:{
        type:Number,
        min:18,
        max:70,
        required:true
    },

    EmailId:{
        type:String,
        minlength:5,
        maxlength:50,
        required:true,
        unique:true,
        trim:true
    },

    password:{
        type:String,
        required:true
    },
    photo:{
        type:String,
        default:"This Is The User's Image",
    }
    },
        
    {
        timestamps:true
    }
);

const User=mongoose.model('user',userSchema);

module.exports=User;