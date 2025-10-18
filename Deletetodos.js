const mongoose = require("mongoose");
const Todo = require("../model/Todos");

exports.Deletetodos = async (req, res) => {
  try {
    const { id } = req.params; // keep using body as in your original code
    const trimid = id.trim();
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(trimid)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID format",
      });
    }

    const deletedTodo = await Todo.findByIdAndDelete(trimid);

    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: `${trimid} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: `${trimid} deleted successfully`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Todo deletion failed",
    });
  }
};
