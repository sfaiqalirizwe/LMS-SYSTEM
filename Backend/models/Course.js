import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    videoLink: {
      type: String,
      required: true
    },

    fees: {
      type: Number,
      required: true,
      min: 0
    },

    courseImage: {
      type: String,
      default: ""
    },

    trainerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected"
      ],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

const Course = mongoose.model(
  "Course",
  courseSchema
);

export default Course;