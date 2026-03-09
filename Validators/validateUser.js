const validator=require('validator');

// why ap level validation
// time bachega or db ka pass baar baar requiest nhi jyegi
function validateUser(data)
{
    if(!data || typeof data !== 'object')
    {
        throw new Error('Invalid input data!');
    }
    // first we have to check if all the require feilds are present
    const mandotaryFeilds=['firstName','age','EmailId','password'];

    // now we have to check if these feilds are present in the users given data 
    const isAllowed=mandotaryFeilds.every((info)=>Object.keys(data).includes(info));

    if(!isAllowed)
    {
        throw new Error('All Mandotary Feilds Are Not Present!');
    }

    //now we have to check other feilds if they satisfy the validation
    if(!(data.firstName.length>3 && data.firstName.length<50))
    {
        throw new Error('min Length of Name should be 3 and max 50!');
    }

    if(data.age<18 || data.age>70)
    {
        throw new Error('min age should be 18 and max 70!');
    }

    if(!validator.isEmail(data.EmailId))
    {
        throw new Error('Invalid Email Formate!');
    }

    if(!validator.isStrongPassword(data.password))
    {
        throw new Error('Weak Password!');
    }

    if(!(data.gender=='male' || data.gender=='female' || data.gender=='others'))
    {
        throw new Error("Gender can only one of these -> [male,female,others]");
    }

}

module.exports=validateUser;