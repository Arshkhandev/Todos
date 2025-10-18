const mongoose = require("mongoose");
const Todo = require("../model/Todos");

const GetTodos = async (req,res) =>{
    try{
      const todos = await Todo.find({});

      res.status(200).json({
        success:true,
        data:todos,
        message:"here your todos are"
      })
    }
    catch(error){
         console.error(error);
         console.log(error);
         res.status(500).json({
            success:false,
            message:"koi dikkat hai ji"
         })
    }
}

module.exports = GetTodos;


const GetTodosById = async(req,res) => {
  try{
      const {id} = req.params;
      const response =  await Todo.findById(id.trim());
      if(!response){
        res.status(404).json({
          success:false,
          message:"no element with this id exist",
        });
      }
      res.status(200).json({
        success:true,
        data:response,
        message:"here your element throght the id"
      });

  }
  catch(error){
      console.log(error);
      console.error(error);
      res.status(500).json({
        success:false,
        message:error.message,
      })
  }
}

module.exports = { GetTodos, GetTodosById };