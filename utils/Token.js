const jwt=require("jsonwebtoken")

function generateToken(data){
    return jwt.sign({
        ...data,

    },
process.env.JWT_SECRET,
{
    expiresIn:process.env.EXPIRY,
}
);
}
module.exports= generateToken;