import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema(
  {
    // Student who purchased the course
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Purchased course
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },

    // Course trainer
    trainerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Total course price
    amount: {
      type: Number,
      required: true
    },

    // Trainer receives 80%
    trainerAmount: {
      type: Number,
      required: true
    },

    // Platform/Admin receives 20%
    adminAmount: {
      type: Number,
      required: true
    },

    // Currency
    currency: {
      type: String,
      default: "usd",
      lowercase: true
    },

    // Stripe Checkout Session
    stripeSessionId: {
      type: String,
      required: true,
      unique: true
    },

    // Stripe Payment Intent
    stripePaymentIntentId: {
      type: String,
      default: null
    },

    // Payment status
    paymentStatus: {
      type: String,
      enum: [
        "pending",
        "paid",
        "failed",
        "refunded"
      ],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

const Purchase = mongoose.model(
  "Purchase",
  purchaseSchema
);

export default Purchase;