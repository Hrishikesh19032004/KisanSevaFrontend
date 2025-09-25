const mongoose = require("mongoose");

const FarmerSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    farmSize: {
      type: String,
      enum: ["Less than 10 acres", "10-50 acres", "50-200 acres", "200+ acres"],
      required: true,
    },
    cropType: {
      type: String,
      enum: ["corn", "wheat", "soybeans", "rice", "vegetables", "fruits", "other"],
      required: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", FarmerSchema);
