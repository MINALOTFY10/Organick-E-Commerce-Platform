# Organick

An online organic grocery store. This repository is the website, built with Next.js.
All data, sign-in and business rules live in a separate ASP.NET Core API:
[OrganickAPI](https://github.com/MINALOTFY10/OrganickAPI).

## How it fits together

    Browser -> Next.js (this repository) -> ASP.NET Core API -> PostgreSQL

The browser never calls the API directly. Next.js calls it from the server and keeps
the sign-in tokens in httpOnly cookies, so page scripts cannot read them.

## Features

- Store: products, categories, search, product reviews, favourites, blog, contact form
- Shopping: cart (also before signing in), checkout with cash on delivery, order history, reorder
- Account: sign up, email verification, password reset and change, profile, address book
- Admin: products, categories, orders, blog, review moderation, contact messages

Prices are in Egyptian pounds (EGP).

## Technology

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Vitest.

## Running locally

1. Start the API (see its repository). It listens on `http://localhost:5000`.
2. Copy `.env.example` to `.env`.
3. Install and start:

       npm install
       npm run dev

The site opens on `http://localhost:3000`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run test:run` | Tests |
| `npm run lint` | Lint |
| `npm run api:types` | Regenerate the API types (the API must be running) |

## Code layout

| Folder | Contents |
|---|---|
| `src/app` | Pages and their components |
| `src/actions` | Server actions (everything that changes data) |
| `src/lib/api` | Typed API client |
| `src/lib/session` | Sign-in cookies and token refresh |
| `src/mappers` | Turn API responses into what the pages show |

## Screenshot

![Home Banner](https://res.cloudinary.com/db5l8tzgk/image/upload/v1772045721/Home_k3uebv.png)
