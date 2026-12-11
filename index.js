const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config();

let app = express();
mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("MongoDb Atlas Database is Connected.");
})
.catch((err)=>{
    console.log(err)
});
app.listen(process.env.port || 3000, () => {
    console.log(`Server is running on port 3000`)
})