const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config()

let app = express()
app.use(express.json())

let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        minlength:[3,"Name must be at least 3 characters "]
    },
    age:{
        type:Number,
        required:[true,"Age is required"],
        min:[18,"Age must be at least 18 years old"]    
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"Email already exists"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[8,"Password must be atleast 8 characters"]
    },
    height:{
        type:Number,
        required:[true,"Height is required"],
    },
    weight:{
        type:Number,
        required:[true,"Weight is required"],
    },
    role:{
        type:String,
        required:[true,"Role is required"],
        enum:["user","admin"]
    }
},{timestamps:true});

let  userModel = mongoose.model("users",userSchema);

app.post("/register" , (req , res) => {
    let body = req.body;
    userModel.create(body)
    .then(() => {
        res.sendg("user Registered")
    })
    .catch((err) => {
        console.log(err)
    })
})

app.get("/users" , (req , res) => {
    userModel.find
    .then((data) => {
        res.send(data)
    })
    .catch((err) => {
        console.log(err)
    })
})



mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Atlas db connected")
})
.catch((err) => {
    console.log(err)
})

app.listen(process.env.port || 3000 , () => {
    console.log("Server is running on port 3000")
})