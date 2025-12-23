const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["CREDIT", "DEBIT"],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    reference: {
      type: String, // for transfers or idempotency later
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);
