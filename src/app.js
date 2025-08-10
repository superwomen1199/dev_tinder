const express = require("express");
const app = express();



app.use("/test",(req,res)=>{
    res.send("Hello from Chutiya");
});

app.use("/hello",(req,res)=>{
    res.send("Hello from Prerna Singh");
});

app.use("/get",(req,res)=>{
    res.send("Take me out of this annoying world!");
});

app.use("/post",(req,res)=>{
    res.send("Save all stupid users details.");
});

app.listen(7777,()=>{
    console.log("Server is successfully listening on port 7777......");
});