const mongoose = require("mongoose");

const meterReadingSchema = new mongoose.Schema(
  {
    community_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "community_management",
      required: true,
    },
    type: {
      type: String,
      enum: ["W", "E", "G"], // Example: W = Water, E = Electricity, etc.
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },
    property_no: {
      type: String,
      required: true,
      trim: true,
    },
    current: {
      type: String, // Keeping as string to preserve leading zeros like "000002439"
      required: true,
    },
    previous: {
      type: String, // Keeping as string for same reason
      required: true,
    },
    consumed: {
      type: Number,
      required: true,
      min: 0,
    },
    remarks: {
      type: String,
      default: "",
      trim: true,
    },
    estimation: {
      type: String,
      default: "",
      trim: true,
    },
    average: {
      type: Number,
      default: 0,
    },
    low: {
      type: Number,
      default: 0,
    },
    high: {
      type: Number,
      default: 0,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt fields
  }
);

module.exports = mongoose.model("meter_reading", meterReadingSchema);
