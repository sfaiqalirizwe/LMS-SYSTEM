# LMS Backend

## Setup
1. Copy `.env.example` to `.env` and fill in your real values.
2. Run `npm install`.
3. Run `npm run dev`.

Course images are saved in `uploads/` and served from `/uploads/<filename>`.
The frontend must upload the field name `courseImage`.

## Stripe webhook
Configure Stripe to send `checkout.session.completed` to:
`POST /api/webhook`

The webhook secret belongs in `STRIPE_WEBHOOK_SECRET`.
