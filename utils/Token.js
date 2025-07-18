const jwt=require("jsonwebtoken")

function generateToken(data){
    return jwt.sign({
        ...data,

    },
process.env.SECRAT_KEY,
{
    expiresIn:process.env.EXPIRY,
}
);
}
module.exports= generateToken;