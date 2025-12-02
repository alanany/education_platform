const mongoose = require("mongoose");
const customerchema=new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    duration: {
      type: String, // ex: "3 Months", "20 Hours"
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Programming", "Design", "Science", "Quran", "Languages", "Other"],
    },

    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },

    teacherName: {
      type: String,
      required: true,
    },

    teacherEmail: {
      type: String,
      //required: true,
    },

    image: {
      type: String, // URL for uploaded image
      //default: "default-course.png",
    }
  },
  {
    timestamps: true,
  }
);
module.exports=mongoose.model("Course",customerchema);
