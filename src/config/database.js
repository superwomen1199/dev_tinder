const mongoose = require('mongoose');

const connectDB = async() =>{
        await mongoose.connect("mongodb+srv://prernasingh11199:lzQhJrH79jPlzR3b@cluster0.kxbkuby.mongodb.net/dev_tinder");
};

module.exports = connectDB;