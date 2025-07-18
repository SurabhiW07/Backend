const ErrorHandler=async(err,req,res,next)=>{
    const statusCode=err.statuscode|| 500;
    const errResponse={
        ...err,
        message:err.message||"Server Side Error",
    }
    res.status(statusCode).json(errResponse);
};
module.exports=ErrorHandler;