const express = require('express');
const router = express.Router();

const Createtodos = require('../controller/Createtodos');
const {GetTodos,GetTodosById} =  require("../controller/GetTodos");
const {Deletetodos} = require("../controller/Deletetodos");
const {Updatetodos} = require("../controller/Updatetodos");
router.post("/createTodo",Createtodos);
router.get("/gettodos",GetTodos);
router.get("/gettodos/:id",GetTodosById);
router.delete("/deletetodo/:id",Deletetodos);
router.put("/updatetodos/:id",Updatetodos);
module.exports = router;