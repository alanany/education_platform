const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  sessionsPerWeek: Number,
  sessionDuration: Number,
  startDate: { type: Date },
  notes: { type: String },
  paymentMethod: { type: String, enum: ["now", "later"], default: "later" },
  paymentStatus: {
    type: String,
    enum: ["pending", "paid"],
    default: "pending",
  },
  userInfo: { name: String, email: String, phone: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  schedule: [
    {
      day: String,
      time: String,
      meetingLink: { type: String, default: "" },
      date:{ type: Date },
    },
  ],
});

module.exports = mongoose.model("Subscription", subscriptionSchema);
