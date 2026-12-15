const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      required: [true, "title required"],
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
      enum: ["High", "Medium", "Low"],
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
  },
  { timestamps: true },
);

module.exports = mongoose.model("Todo", TodoSchema);
