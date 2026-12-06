import stripe from "../config/stripe.js";
import Purchase from "../models/Purchase.js";

export const stripeWebhook = async (req, res) => {
  const signature = req.headers["stripe-signature"];

  if (!signature) {
    return res.status(400).send("Stripe signature missing");
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error("Webhook signature error:", error.message);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  try {
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const session = event.data.object;

      const purchase = await Purchase.findOne({
        stripeSessionId: session.id
      });

      if (!purchase) {
        console.warn("Purchase not found for session:", session.id);
        return res.json({ received: true });
      }

      if (session.payment_status === "paid") {
        purchase.paymentStatus = "paid";
      }

      if (session.payment_intent) {
        purchase.stripePaymentIntentId = session.payment_intent;
      }

      await purchase.save();
      console.log("Purchase updated:", purchase._id.toString(), purchase.paymentStatus);
    }

    if (event.type === "payment_intent.payment_failed") {
      const paymentIntent = event.data.object;
      const purchase = await Purchase.findOne({
        stripePaymentIntentId: paymentIntent.id
      });

      if (purchase) {
        purchase.paymentStatus = "failed";
        await purchase.save();
      }
    }

    return res.json({ received: true });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return res.status(500).json({
      success: false,
      message: "Webhook processing failed"
    });
  }
};
