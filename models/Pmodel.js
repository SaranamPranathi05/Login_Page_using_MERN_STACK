const mongoose=require('mongoose')


const PSchema =new mongoose.Schema({
    name:String,
    email:String,
    password:String
})



const PModel=mongoose.model("P",PSchema)

module.exports=PModel