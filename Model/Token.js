const mongoose=require("mongoose");
const TokenSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectID,
        ref:"User",
        required:true,
    },

Items:[
  {
    productId:{
        type:mongoose.Schema.Types.ObjectID,
        ref:"Products",
        required:true,
    },
   },
 ],
 token:{
    type:Number,
    
 },
expries:"1h",
    
 CreatedAt:{
    type:Date,
    default:Date.now,
}
})
module.exports=mongoose.model("Token",TokenSchema);