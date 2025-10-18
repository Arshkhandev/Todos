const mongoose = require('mongoose');


const TodoSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxlength:50
    },
    description:{
        type:String,
        required:true,
        maxlength:50
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
    },
});

module.exports = mongoose.model('Todo',TodoSchema);