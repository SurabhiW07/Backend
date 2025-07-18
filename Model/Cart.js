const mongoose=require("mongoose");
const CartSchema=new mongoose.Schema({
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
 quantity:{
     type:Number,
    
},
UpadatedAt:{
    type:Date,
    default:Date.now,
},
});
module.exports=mongoose.model("Cart",CartSchema);