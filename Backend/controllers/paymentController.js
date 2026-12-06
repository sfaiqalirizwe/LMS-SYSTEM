import stripe from "../config/stripe.js";
import Course from "../models/Course.js";
import Purchase from "../models/Purchase.js";
import User from "../models/User.js";

// ==========================================
// CREATE CHECKOUT SESSION
// Trainer = 80%
// Admin/Platform = 20%
// ==========================================

export const createCheckoutSession = async (req, res) => {
  try {
    const { courseId } = req.body;

    // ======================================
    // 1. CHECK COURSE ID
    // ======================================

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "Course ID is required"
      });
    }

    // ======================================
    // 2. FIND APPROVED COURSE
    // ======================================

    const course = await Course.findOne({
      _id: courseId,
      status: "approved"
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found or not approved"
      });
    }

    // ======================================
    // 3. FIND TRAINER
    // ======================================

    const trainer = await User.findById(course.trainerId);

    if (!trainer) {
      return res.status(404).json({
        success: false,
        message: "Trainer not found"
      });
    }

    if (trainer.role !== "trainer") {
      return res.status(400).json({
        success: false,
        message: "Course trainer is invalid"
      });
    }

    // ======================================
    // 4. CHECK STRIPE CONNECT ACCOUNT
    // ======================================

    if (!trainer.stripeAccountId) {
      return res.status(400).json({
        success: false,
        message: "Trainer Stripe account is not connected"
      });
    }

    // ======================================
    // 5. CHECK TRAINER STRIPE STATUS
    // ======================================

    if (!trainer.stripeOnboarded) {
      return res.status(400).json({
        success: false,
        message: "Trainer Stripe account is not fully connected"
      });
    }

    // ======================================
    // 6. CHECK EXISTING PURCHASE
    // ======================================

    const existingPurchase = await Purchase.findOne({
      studentId: req.user.id,
      courseId: course._id,
      paymentStatus: {
        $in: ["pending", "paid"]
      }
    });

    if (existingPurchase) {
      if (existingPurchase.paymentStatus === "paid") {
        return res.status(400).json({
          success: false,
          message: "You already purchased this course"
        });
      }

      return res.status(400).json({
        success: false,
        message: "You already have a pending payment for this course"
      });
    }

    // ======================================
    // 7. COURSE PRICE
    // ======================================

    const amount = Number(course.fees);

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid course price"
      });
    }

    // ======================================
    // 8. PAYMENT SPLIT
    //
    // Example:
    // Course = $100
    //
    // Trainer = $80
    // Admin   = $20
    // ======================================

    const trainerAmount = amount * 0.80;
    const adminAmount = amount * 0.20;

    // Stripe works in smallest currency unit
    const stripeAmount = Math.round(amount * 100);
    const stripeTrainerAmount = Math.round(trainerAmount * 100);
    const stripeAdminAmount = Math.round(adminAmount * 100);

    // ======================================
    // 9. CREATE STRIPE CHECKOUT SESSION
    // ======================================

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
<<<<<<< HEAD
      managed_payments: {
  enabled: false
},
=======
>>>>>>> 37de7caa29246a514bf8d7c38df39d9a985cf825

      line_items: [
        {
          price_data: {
            currency: "usd",

            product_data: {
              name: course.title,
              description: course.description
            },

            unit_amount: stripeAmount
          },

          quantity: 1
        }
      ],

      metadata: {
        studentId: req.user.id.toString(),
        courseId: course._id.toString(),
        trainerId: trainer._id.toString(),

        amount: amount.toString(),
        trainerAmount: trainerAmount.toString(),
        adminAmount: adminAmount.toString()
      },

      payment_intent_data: {
        // Admin / Platform = 20%
        application_fee_amount: stripeAdminAmount,

        // Trainer = 80%
        transfer_data: {
          destination: trainer.stripeAccountId
        }
      },

      success_url:
        `${process.env.FRONTEND_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url:
        `${process.env.FRONTEND_URL}/courses/${course._id}`
    });

    // ======================================
    // 10. CREATE PENDING PURCHASE
    // ======================================

    await Purchase.create({
      studentId: req.user.id,

      courseId: course._id,

      trainerId: trainer._id,

      amount: amount,

      trainerAmount: trainerAmount,

      adminAmount: adminAmount,

      currency: "usd",

      stripeSessionId: session.id,

      paymentStatus: "pending"
    });

    // ======================================
    // 11. RESPONSE
    // ======================================

    return res.status(200).json({
      success: true,

      message: "Checkout session created successfully",

      url: session.url,

      sessionId: session.id,

      breakdown: {
        coursePrice: amount,

        trainerAmount: trainerAmount,

        adminAmount: adminAmount,

        trainerPercentage: "80%",

        adminPercentage: "20%"
      }
    });

  } catch (error) {
    console.error(
      "Checkout Session Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to create checkout session",
      error: error.message
    });
  }
};