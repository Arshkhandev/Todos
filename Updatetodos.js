const mongoose = require("mongoose");

const Todo = require("../model/Todos");


exports.Updatetodos = async (req,res) => {
    try{
 const{id} = req.params;
     const {title,description} = req.body;


     if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID format",
      });
    }

     const response = await Todo.findByIdAndUpdate(
          id,
          {title,description,updatedAt:Date.now()},
       {new:true},
     );
          if (!response) {
      return res.status(404).json({
        success: false,
        message: "This ID does not belong to this database",
      });
    }
          res.status(200).json({
               success:true,
               data:response,
               message:"updatewd successfully"
          })
     
    }
    catch(error){
     console.log(error);
     console.error(error);
     res.status(500).json({
          success:false,
          meassge:"updatio me gadbad hai jii"
     })
    }
}