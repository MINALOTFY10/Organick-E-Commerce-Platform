# Organick

An online shop for organic groceries. The customer store and the admin dashboard live in one Next.js app.

**[Live demo](https://organiick.vercel.app)**

![Organick home page](https://res.cloudinary.com/db5l8tzgk/image/upload/v1772045721/Home_k3uebv.png)

## For customers

- Browse products and open a page for each one
- Fill a cart and pay through Stripe Checkout
- Sign up with email, with email verification and password reset
- Sign in with Google or GitHub, when those are switched on
- Keep addresses, favourites and order history in an account
- Review products, read the blog and send a message from the contact page

## For admins

The dashboard at `/admin` manages products, categories, orders, users, reviews, blog posts, contact messages and settings. What someone can open depends on their role: customer, admin or super-admin.

## Built with

| Part | Tools |
|---|---|
| App | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Framer Motion |
| Database | PostgreSQL with Prisma |
| Sign-in | Better Auth |
| Payments | Stripe Checkout |
| Email | Nodemailer |
| Tests | Vitest, Testing Library |

## Where things are

- `src/app`: pages for the store, account, checkout, blog and admin
- `src/actions`: server actions for the cart, checkout, orders, reviews and the rest
- `prisma/migrations`: 17 migrations, including the move to storing prices as whole cents

## Run it locally

You need Node.js 22 and a PostgreSQL database.

```bash
git clone https://github.com/MINALOTFY10/Organick-E-Commerce-Platform.git
cd Organick-E-Commerce-Platform
npm install
```

Create a `.env` file:

| Variable | Needed for |
|---|---|
| `DATABASE_URL` | PostgreSQL connection |
| `BETTER_AUTH_SECRET` | Signing sessions, 32 or more random characters |
| `BETTER_AUTH_URL` | Address of the app, `http://localhost:3000` locally |
| `STRIPE_SECRET_KEY` | Checkout |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` | Sending email |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in (optional) |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | GitHub sign-in (optional) |

Then create the tables and start the app:

```bash
npx prisma migrate deploy
npx prisma generate
npm run dev
```

Run the tests with `npm run test:run`.
