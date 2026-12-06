import stripe from "../config/stripe.js";
import Purchase from "../models/Purchase.js";

export const getMyPurchases = async (req, res) => {
  try {
    const purchases = await Purchase.find({
      studentId: req.user.id,
      paymentStatus: "paid"
    })
      .populate("courseId")
      .populate("trainerId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: purchases.length,
      courses: purchases
    });
  } catch (error) {
    console.error("Get purchases error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to get your courses",
      error: error.message
    });
  }
};

// Verify a Checkout Session after Stripe redirects the student back.
// This is a fallback/fast path; the Stripe webhook remains the source of truth.
export const verifyPurchaseSession = async (req, res) => {
  try {
    const { sessionId } = req.params;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        message: "Session ID is required"
      });
    }

    const purchase = await Purchase.findOne({
      stripeSessionId: sessionId,
      studentId: req.user.id
    });

    if (!purchase) {
      return res.status(404).json({
        success: false,
        message: "Purchase not found"
      });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === "paid") {
      purchase.paymentStatus = "paid";

      if (session.payment_intent) {
        purchase.stripePaymentIntentId = session.payment_intent;
      }

      await purchase.save();
    }

    return res.status(200).json({
      success: true,
<<<<<<< HEAD
      // paymentStatus: purchase.paymentStatus,,
      count: purchases.length,
      purchase
  //     res.status(200).json({
  // success: true,
  // count: purchases.length,
  // purchases
});
    
=======
      paymentStatus: purchase.paymentStatus,
      purchase
    });
>>>>>>> 37de7caa29246a514bf8d7c38df39d9a985cf825
  } catch (error) {
    console.error("Verify purchase session error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to verify payment",
      error: error.message
    });
  }
};

export const checkCourseAccess = async (req, res) => {
  try {
    const { courseId } = req.params;

<<<<<<< HEAD
    // const purchase = await Purchase.findOne({
    //   studentId: req.user.id,
    //   courseId,
    //   paymentStatus: "paid"
    // })
    //   .populate("courseId")
    //   .populate("trainerId", "name email");
      const purchases = await Purchase.find({
  studentId: req.user.id,
  paymentStatus: "paid"
})
  .populate("courseId")
  .populate("trainerId", "name email")
  .sort({ createdAt: -1 });
=======
    const purchase = await Purchase.findOne({
      studentId: req.user.id,
      courseId,
      paymentStatus: "paid"
    })
      .populate("courseId")
      .populate("trainerId", "name email");
>>>>>>> 37de7caa29246a514bf8d7c38df39d9a985cf825

    if (!purchase) {
      return res.status(200).json({ success: true, hasAccess: false });
    }

    return res.status(200).json({
      success: true,
      hasAccess: true,
      purchase
    });
  } catch (error) {
    console.error("Access check error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to check course access",
      error: error.message
    });
  }
};
