const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    mobile: {
      type: String,
      required: false,
      match: [/^\d{10,15}$/, "Mobile must be 10 to 15 digits"],
    },
    course: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["contact", "consultation"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inquiry", inquirySchema);