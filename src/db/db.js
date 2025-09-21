const mongoose = require('mongoose');


function connectDB(){
    return mongoose.connect(process.env.MONGO_URL)  
    .then(()=>{
        console.log("Connected to DB"); 
    })
}  


module.exports = connectDB;