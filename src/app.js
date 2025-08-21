const express = require("express");
const app = express();
const connectDB = require("./config/database.js");
const User = require("./models/user");

connectDB().then(() =>{
    console.log("Database connection established!");
    app.listen(7777,()=>{
        console.log("Server is successfully listening on port 7777......");
    });
}).catch((err) =>{
    console.log("Database cann't be connected!");
});

app.post("/signup",async(req,res) =>{
        
        const user = new User({
            firstName: "Prakriti",
            lastName: "Singh",
            emailId:"prakritiKrishna@gmail.com",
            password:"heaven@123",
            gender:"female",
            age:"28"
        });
        try{
            await user.save();
            res.send("User added successfully!");
        }catch(err){
            res.status("Error saving data!")
        }
        
});