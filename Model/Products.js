const mongoose=require("mongoose");
const ProductsSchema=new mongoose.Schema({
name:{
    type:String,

},
description:{
    type:String,

},
category:{
    type:String,
},
price:{
    type:Number,
},
rating:{
    type:Number,
    default:0,
},
quantity:{
     type:Number,
    default:0,
},
ImageUrl:{
    type:String,
},
rating:{
    type:Number,
    default:0,

},

createdAt:{
    type:Date,
    default:Date.now,
},
});
module.exports=mongoose.model("Products",ProductsSchema);