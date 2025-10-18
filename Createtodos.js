const Todo = require('../model/Todos');

const CreateTodo = async (req,res) => {
    try  
    {
      const {title,description} = req.body
      const response = await Todo.create({title,description});

      res.status(200).json({
        success:true,
        data:response,
        message:"todo created successfully",
      })
    }
    catch(error){
        console.error(error);
        console.log("todos creation unsucessfull");
        res.status(500).json({
            success:false,
            message:"todo creation failed",
        })
    }
}

module.exports = CreateTodo;