# Bulk Feed Supply

The website and ordering portal for a livestock feed manufacturer in Makurdi, Nigeria. It makes **poultry grower mash** and **floating fish feed** for catfish and tilapia. Farmers, distributors and private-label partners can browse products, request quotes and track orders.

**Live demo:** https://bulk-feed-supply.vercel.app

![Bulk Feed Supply home page](docs/screenshots/bulk.png)

## Features

- **Public site.** Home, product pages (poultry and fish), about, FAQ, contact, and dedicated pages for distributors and private-label partners.
- **Quote requests.** Visitors can request a bulk quote.
- **Customer dashboard.** Create new quotes, track quotes and orders, and manage a profile.
- **Admin dashboard.** Manage products, orders, quotes and customers, plus admin profile and settings.
- **Auth pages.** Login, registration and forgot password.

## Tech stack

Next.js 15 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide / React Icons

## Run it locally

```bash
git clone https://github.com/MaryAMsendoo/bulk-feed-supply.git
cd bulk-feed-supply
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/app/
  (main)/       public marketing pages
  (auth)/       login, register, forgot password
  dashboard/    customer area
  admin/        admin area
src/components/ navbar and footer
```
