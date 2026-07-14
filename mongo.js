const mongoose=require("mongoose")
mongoose.connect("").then(()=>console.log("created")).catch((e)=>console.log(e));
const userSchema=new mongoose.Schema({
    email:  String,
    age:Number
})
const user=mongoose.model('user',userSchema);

