const mongoose = require("mongoose");

const SubtasksSchema =  new mongoose.Schema({
  title: {
    type: String,
    trim: true
  },
  finished: {
    type: Boolean,
    default: false
  }
});

const TodoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "Finished"],
    },
    dueDate: {
      type: Date,
      required: [true, "Date is required"],
    },
    priority: {
      type: String,
      enum: ["high", "medium", "low"],
      required: [true, "Priority is required"],
    },
    group: {
      type: String,
      required: [true, "Group is required"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    subtasks: [SubtasksSchema]
  },
  { timestamps: true },
);

module.exports = mongoose.model("Todo", TodoSchema);

