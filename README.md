# Corrected LMS - Backend + Frontend

This package is based on the uploaded LMS project and fixes the course-image and purchased-course flow.

## Main fixes
- Course image upload uses the same Multer field name on frontend/backend: `courseImage`.
- Backend automatically creates `Backend/uploads/` and serves it at `/uploads/...`.
- Image URL handling works for absolute or relative API paths.
- Trainer/Admin/Student course cards use the shared image URL helper.
- `My Courses` uses the authenticated Axios client.
- Added `GET /api/purchases/verify/:sessionId` so the payment-success page can verify Stripe payment immediately.
- Stripe webhook remains enabled and updates purchases to `paid`.
- Fixed `Config/stripe.js` imports to the actual lowercase `config/stripe.js` path.
- Added the missing `/payment-success` frontend route.
- Fixed course navigation from `/course/:id` to `/courses/:id`.
- Stripe cancel URL now points to `/courses/:id`.
- Added `.env.example` files. Real `.env` secrets are intentionally not included.
- `node_modules` are intentionally not included; run `npm install` in each app.

## Folder structure

```text
LMS-Corrected/
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   │   └── .gitkeep
│   ├── .env.example
│   ├── .gitignore
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
└── Frontand/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   │   ├── admin/
    │   │   ├── auth/
    │   │   ├── payment/
    │   │   ├── student/
    │   │   └── trainer/
    │   └── services/
    ├── .env.example
    ├── .gitignore
    ├── package.json
    └── package-lock.json
```

## Backend setup

```bash
cd Backend
npm install
```

Copy `.env.example` to `.env` and fill in your real MongoDB, JWT, Stripe secret and webhook secret values.

Then:

```bash
npm run dev
```

Backend: `http://localhost:5000`

## Frontend setup

```bash
cd Frontand
npm install
```

Copy `.env.example` to `.env`.

```bash
npm run dev
```

Frontend: normally `http://localhost:5173`

## Stripe webhook

Configure Stripe to send the Checkout webhook to:

```text
POST http://YOUR_BACKEND_HOST/api/webhook
```

Use the Stripe webhook signing secret as `STRIPE_WEBHOOK_SECRET`.

## Image upload test

1. Login as trainer.
2. Open Trainer Dashboard.
3. Add Course.
4. Select a JPG, JPEG, PNG or WEBP image under 5MB.
5. The file should appear in `Backend/uploads/`.
6. The returned image URL should be stored in the Course document as `courseImage`.
7. After admin approval, the image should display on Courses, Course Detail and My Courses.

## Purchase test

1. Login as a student.
2. Buy an approved course through Stripe test checkout.
3. Stripe webhook should mark the purchase as `paid`.
4. The payment-success page also verifies the Checkout Session.
5. Open `My Courses`; the purchased course should appear.
