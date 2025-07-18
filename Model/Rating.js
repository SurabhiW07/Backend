const mongoose=require("mongoose");
const RatingSchema=new mongoose.Schema({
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
 rating:{
    type:Number,
    min:3,
    max:5,
 },
review:{
    type:String,

},
 UpadatedAt:{
    type:Date,
    default:Date.now,
},
});
module.exports=mongoose.model("Rating",RatingSchema);
