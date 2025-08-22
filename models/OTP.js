const mongoose = require("mongoose");
const { Schema } = mongoose;

// Define the OTP schema
const otpSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User reference is required"],
  },
  otp: {
    type: String,
    required: [true, "OTP is required"],
  },
  expiresAt: {
    type: Date,
    required: true,
    default: () => new Date(Date.now() + 5 * 60 * 1000), // 5 minutes from now
  },
});

// Automatically delete the document after expiry
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Export the model
module.exports = mongoose.model("OTP", otpSchema);