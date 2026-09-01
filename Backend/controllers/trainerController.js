import stripe from "../config/stripe.js";
import User from "../models/User.js";

// ==========================================
// CREATE STRIPE CONNECT ACCOUNT - V2
// ==========================================

export const createConnectAccount = async (req, res) => {
  try {
    const trainer = await User.findById(req.user.id);

    if (!trainer) {
      return res.status(404).json({
        success: false,
        message: "Trainer not found"
      });
    }

    if (trainer.role !== "trainer") {
      return res.status(403).json({
        success: false,
        message: "Only trainers can connect Stripe"
      });
    }

    // ======================================
    // ALREADY HAS STRIPE ACCOUNT
    // ======================================

    if (trainer.stripeAccountId) {
      const accountLink =
        await stripe.v2.core.accountLinks.create({
          account: trainer.stripeAccountId,

          use_case: {
            type: "account_onboarding",

            account_onboarding: {
              configurations: ["recipient"],

              refresh_url:
                `${process.env.FRONTEND_URL}/trainer/dashboard`,

              return_url:
                `${process.env.FRONTEND_URL}/trainer/dashboard`
            }
          }
        });

      return res.status(200).json({
        success: true,
        url: accountLink.url
      });
    }

    // ======================================
    // CREATE NEW ACCOUNT - ACCOUNTS V2
    // ======================================

    const account =
      await stripe.v2.core.accounts.create({
        contact_email: trainer.email,

        display_name: trainer.name,

        dashboard: "express",

        identity: {
          country: "us"
        },

        configuration: {
          recipient: {
            capabilities: {
              stripe_balance: {
                stripe_transfers: {
                  requested: true
                }
              }
            }
          }
        },

        defaults: {
          responsibilities: {
            fees_collector: "application",
            losses_collector: "application"
          }
        }
      });
    // ======================================
    // SAVE ACCOUNT ID IN MONGODB
    // ======================================

    trainer.stripeAccountId = account.id;
    trainer.stripeOnboarded = false;

    await trainer.save();

    // ======================================
    // CREATE V2 ONBOARDING LINK
    // ======================================

    const accountLink =
      await stripe.v2.core.accountLinks.create({
        account: account.id,

        use_case: {
          type: "account_onboarding",

          account_onboarding: {
            configurations: ["recipient"],

            refresh_url:
              `${process.env.FRONTEND_URL}/trainer/dashboard`,

            return_url:
              `${process.env.FRONTEND_URL}/trainer/dashboard`
          }
        }
      });

    return res.status(200).json({
      success: true,
      message: "Stripe Connect account created successfully",
      url: accountLink.url
    });

  } catch (error) {

    console.error(
      "Stripe Connect V2 Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to create Stripe Connect account"
    });
  }
};


// ==========================================
// GET STRIPE ACCOUNT STATUS - V2
// ==========================================
// ==========================================
// GET STRIPE ACCOUNT STATUS - V2
// ==========================================

export const getAccountStatus = async (req, res) => {
  try {
    const trainer = await User.findById(req.user.id);

    if (!trainer) {
      return res.status(404).json({
        success: false,
        message: "Trainer not found"
      });
    }

    if (trainer.role !== "trainer") {
      return res.status(403).json({
        success: false,
        message: "Only trainers can access Stripe status"
      });
    }

    // ======================================
    // NOT CONNECTED
    // ======================================

    if (!trainer.stripeAccountId) {
      return res.status(200).json({
        success: true,
        status: "not_connected",
        onboarded: false,
        transferStatus: null
      });
    }

    // ======================================
    // RETRIEVE V2 ACCOUNT
    // ======================================

   const account = await stripe.v2.core.accounts.retrieve(
  trainer.stripeAccountId,
  {
    include: [
      "configuration.recipient",
      "requirements"
    ]
  }
);

    console.log(
      "STRIPE ACCOUNT:",
      JSON.stringify(account, null, 2)
    );

    // ======================================
    // GET TRANSFER CAPABILITY
    // ======================================

    const transferStatus =
      account?.configuration
        ?.recipient
        ?.capabilities
        ?.stripe_balance
        ?.stripe_transfers
        ?.status;

    console.log(
      "TRANSFER STATUS:",
      transferStatus
    );

    // ======================================
    // CHECK ONBOARDING
    // ======================================

    const onboarded =
      transferStatus === "active";

    // ======================================
    // UPDATE DATABASE
    // ======================================

    trainer.stripeOnboarded = onboarded;

    await trainer.save();

    let status = "pending";

    if (onboarded) {
      status = "connected";
    }

    // ======================================
    // RESPONSE
    // ======================================

    return res.status(200).json({
      success: true,
      status,
      onboarded,
      stripeAccountId: trainer.stripeAccountId,
      transferStatus
    });

  } catch (error) {
    console.error(
      "Stripe V2 Status Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to check Stripe account status"
    });
  }
};