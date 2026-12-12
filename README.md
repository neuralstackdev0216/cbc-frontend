# NovaMobiles | Frontend

A responsive e-commerce web application for mobile phones and smart devices, built with React and Vite. NovaMobiles is an individual full-stack portfolio project featuring a customer storefront and a dedicated administration interface.

[![Live Demo](https://img.shields.io/badge/Live-Demo-0284c7)](https://novamobiles.vercel.app) ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)

**[Live application](https://novamobiles.vercel.app) · [Backend repository](https://github.com/neuralstackdev0216/cbc-backend)**

## Features

### Customer storefront
- Browse, search and filter products by category.
- View product details, images, ratings and verified-purchase reviews.
- Manage a shopping cart and place Cash on Delivery orders.
- Register, sign in with email or Google, and recover passwords using email verification codes.
- Manage personal details, passwords and order history.
- Receive order confirmation emails and PDF invoices after payment confirmation.

### Administration
- Create, update and delete products and manage stock.
- View customer orders, update delivery status and confirm COD payments.
- View users and manage account blocking.
- Search, filter and moderate customer reviews.
- Manage administrator profile details.

## Technology stack

| Technology | Purpose |
| --- | --- |
| React 19, Vite 8 | UI and build tooling |
| Tailwind CSS 4 | Responsive styling |
| React Router | Client-side navigation |
| Axios | REST API communication |
| Google OAuth | Google sign-in |
| React Hot Toast, React Icons, React Modal, Swiper | UI components and feedback |
| Docker | Containerized local development |
| Vercel | Production frontend hosting |

## Architecture

```mermaid
flowchart LR
    A[React frontend / Vercel] -->|HTTPS REST API| B[Express backend / Render]
    B --> C[(MongoDB Atlas)]
    A --> D[Google Identity]
    B --> E[Brevo Email API]
```

The frontend communicates with the backend using REST APIs and bearer tokens. Authorization and business rules are enforced by the backend, not by the UI alone.

## Getting started

### Prerequisites

- Git and Node.js 22.12+ (or a newer supported Node.js release)
- npm
- A running [NovaMobiles backend](https://github.com/neuralstackdev0216/cbc-backend)
- A Google OAuth web client for Google sign-in

```bash
git clone https://github.com/neuralstackdev0216/cbc-frontend.git
cd cbc-frontend
npm ci
```

Create a `.env` file in the project root:

```dotenv
VITE_BACKEND_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_web_client_id
VITE_STORE_LOCATION=
VITE_STORE_PHONE=
VITE_STORE_EMAIL=
VITE_FACEBOOK_URL=
VITE_INSTAGRAM_URL=
VITE_TIKTOK_URL=
VITE_YOUTUBE_URL=
```

The store and social variables configure public contact information. Never put private API keys, database credentials or JWT secrets in `VITE_` variables; they are exposed in the browser bundle.

```bash
npm run dev
```

Open http://localhost:5173. Configure that origin in the backend CORS settings and Google OAuth client.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build production assets into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Docker development

```bash
docker build -t novamobiles-frontend .
docker run --rm -p 5173:5173 --env-file .env novamobiles-frontend
```

The existing frontend Dockerfile runs the Vite development server. Use Vercel for the production static build.

## Deployment

The production frontend is hosted on Vercel using the `main` branch, Vite build command `npm run build`, and output directory `dist`. Set `VITE_BACKEND_URL` to the deployed Render backend and configure the remaining public environment variables in Vercel. The `vercel.json` SPA rewrite supports direct navigation to React Router pages. Redeploy after changing build-time environment variables.

## Project scope

This is an individual educational portfolio project, not a commercial payment platform. Payment is recorded manually for Cash on Delivery orders; no online payment gateway is integrated. The free backend may take longer to respond after inactivity.

## Author

**Dilshan** — Individual full-stack development project.

[GitHub profile](https://github.com/neuralstackdev0216)
