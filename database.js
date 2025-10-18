const mongoose = require('mongoose');
require('dotenv').config();

const Dbconnect = async () => {
    try{
     await mongoose.connect(process.env.MONGODB_URL);
     console.log("Db Connection sucessfully");
    }
    catch(error){
        console.log("Db connection Failed");
        console.error(error);
        process,exit(1);
    }
}

module.exports = Dbconnect