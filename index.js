
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const PModel=require('./models/Pmodel');
const app = express();

// Middleware
app.use(express.json());  // allows frontend → backend data transfer
app.use(cors());          // enables cross-origin requests


app.post("/login",(req,res)=>{

    const {email,password}=req.body;

    PModel.findOne({email:email})
    .then(user=>{
        if(user){
            if(user.password===password){
                res.json("Success");
            }
            else{
                res.json("Incorrect Password");
            }
        }
        else{
            res.json("No record existed")
        }
    })

})



// MongoDB connection
mongoose.connect(
  "mongodb+srv://2320030267_db_user:<db_password>cluster0.n6ec914.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.error("MongoDB Connection Error:", err));


app.post('/register',(req,res) =>{
     PModel.create(req.body)
     .then(p=>res.json(p))
     .catch(err=>res.json(err))
})



// Start server
app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
