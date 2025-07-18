const mongoose=require("mongoose");
const OrderSchema=new mongoose.Schema({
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
 TotalAmount:{
    type:Number,
 },
 status:{
    type:String,
    enum:["pending","paid","failed"],
    default:"pending",
 },
 paymentId:{
    type:String,
 },
 address:{
    type:String,
 },
 
UpadatedAt:{
    type:Date,
    default:Date.now,
},
});
module.exports=mongoose.model("Order",OrderSchema);