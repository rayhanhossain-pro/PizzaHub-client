# PizzaHub — Assignment 9 Client

A responsive Next.js client for the supplied PizzaHub Express + Better Auth backend.

## Technology
- Next.js 15 App Router and React 19
- JavaScript / JSX
- Tailwind CSS
- Better Auth client (server hosted on Express)
- Framer Motion, Recharts, Lucide React, React Hot Toast

## Folder structure
- `app/` public pages, item details, payment result pages and dashboards
- `components/` reusable navigation, cards, protected dashboard and UI components
- `hooks/` current-user/session hook
- `lib/api.js` API utility, JWT retrieval and request handling
- `lib/auth-client.js` Better Auth client
- `public/` static assets (add your own local assets here)
- `types/` reserved for future shared type definitions (the required stack is JavaScript)

## 1. Requirements
- Node.js 20 or newer
- npm
- Your existing Assignment 9 server running and connected to MongoDB
- Google OAuth credentials and Stripe/ImgBB credentials configured on the SERVER only when using those features

## 2. Install and run
```bash
npm install
cp .env.example .env.local
npm run dev
```
On Windows PowerShell, create `.env.local` manually by copying `.env.example`.
Open http://localhost:3000.

## 3. Connect to your existing server
Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```
This value is the Express server origin only. Do not append `/api`; the API utility adds it.
For production, set `NEXT_PUBLIC_API_URL` in Vercel to the deployed Express API origin, e.g. `https://your-server-domain.vercel.app`.

Set the server `STRIPE_SUCCESS_URL` to your client URL ending in `/payment/success` and `STRIPE_CANCEL_URL` to your client URL ending in `/payment/cancel`. The Express server's `CLIENT_URL` must include your exact frontend origin (for local development `http://localhost:3000`, and your Vercel domain in production). Its CORS configuration uses credentials, and Better Auth uses the same trusted origin list. Update the server's environment and redeploy it; this client does not modify the server.

## 4. Better Auth and JWT
The supplied server mounts Better Auth at `/api/auth/*`, with email/password, Google OAuth and the JWT plugin. The client creates a Better Auth client with base URL `${NEXT_PUBLIC_API_URL}/api/auth`.
- Sign-in and sign-up use Better Auth email methods.
- Google sign-in uses `authClient.signIn.social({ provider: "google" })`.
- Session cookies are sent with credentials.
- Protected API requests call `GET /api/auth/token`, then send `Authorization: Bearer <token>`.
- The server verifies JWT signatures using `AUTH_JWKS_URL` and checks account status and role on each protected API.
The frontend does not store a private signing secret or attempt to verify its own role as a security boundary. Backend authorization remains authoritative.

## 5. Google OAuth setup (server-side)
In Google Cloud Console, configure an OAuth 2.0 Web application:
- Authorized JavaScript origin: your server's Better Auth origin (for local development `http://localhost:5000`)
- Authorized redirect URI: `http://localhost:5000/api/auth/callback/google`
Add the production equivalents using your deployed server URL. Put `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in the server environment only. Ensure `BETTER_AUTH_URL` is the server origin and `CLIENT_URL` includes the client origin. Never put the Google client secret in this Next.js project.

## 6. MongoDB, ImgBB and Stripe
These are backend responsibilities. Configure `MONGODB_URI`, `MONGODB_DB`, `IMGBB_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PREMIUM_PRICE_ID`, `STRIPE_SUCCESS_URL`, and `STRIPE_CANCEL_URL` in the server's hosting environment. Do not add them to `.env.local` or Vercel client environment variables.
The client sends menu images as `multipart/form-data` using the exact field name `images`; the server uploads them to ImgBB.
The vendor subscription button calls `POST /api/payments/checkout` and redirects to the returned `url`. The success page explicitly does not activate Premium. The backend webhook is the source of truth.

## 7. Roles and known backend limitations
The supplied Better Auth configuration declares `role` as an additional field with `input: false`, defaulting new accounts to `customer`. Therefore, although the assignment asks for a Vendor/Customer selector, the client cannot securely create a vendor by sending a role from the browser. The sign-up UI explains this. A trusted administrator must grant vendor access using a secure server-side process. The supplied server includes `npm run create-admin` for initial admin creation. First create a normal account using the email you want to promote. Then, in the server folder with its server `.env` configured, run `npm run create-admin`, enter that same email, and follow the prompts. The script promotes the existing account; the password remains managed by Better Auth. For vendor accounts, assign `role: "vendor"` only through a trusted administrator/server-side process; the provided backend does not include a dedicated vendor-promotion command.
The backend's `/api/users/me` response uses the authenticated request user object (id, email, name, role), not the full Mongo user document. Vendor subscription data is returned by `/api/dashboard/vendor`.
The server exposes no separate business-profile creation endpoint. Profile editing uses only the fields accepted by `PATCH /api/users/profile` (`name`, `image`, `businessName`).
The backend has no pagination total/count response; menu endpoint returns `{ success, data, pagination: { page, limit } }`. This client loads up to 60 menu results and uses the backend's supported `search`, `category`, `location`, `sort`, `page`, and `limit` query fields.
The server's customer order detail API is `GET /api/orders/:id`; customer and vendor order lists are available. This client currently displays list-level order details and actions; it does not invent a separate order-detail endpoint.
The server's public menu item response does not include populated vendor profile information. The client therefore displays only fields actually returned by the API.

## 8. Implemented client pages and actions
- Home with live featured menu items, category navigation, promotional/benefit sections and motion hero
- Browse menu with name search, category/location filters, price sorting, loading, empty and error states
- Menu item details and customer order form
- Email/password and Google sign-in UI
- Customer, vendor and admin dashboard route guards
- Vendor menu create/update availability/delete, order accept/reject, subscription checkout
- Customer order list and pending-order cancellation
- Admin user search/role filter/block, menu approval/rejection/status, read-only transactions
- Profile editing, payment success/cancel pages, custom 404
- Responsive layouts and toast feedback

## 9. Deployment to Vercel
1. Push this folder to its own GitHub repository.
2. Import the repository into Vercel.
3. Set `NEXT_PUBLIC_API_URL` to the deployed server origin (without `/api`).
4. Add the Vercel site origin to server `CLIENT_URL` and Better Auth `trustedOrigins` (the latter is read from `CLIENT_URL`).
5. In Google Cloud, add the production callback `https://YOUR_SERVER_HOST/api/auth/callback/google`.
6. Redeploy the server, then deploy the client.
7. Test public menu, sign-in, JWT protected routes, file upload, orders and Stripe test checkout/webhook.

## 10. API map
| Client feature | Server endpoint |
|---|---|
| Auth | `/api/auth/*` |
| Current user / profile | `GET /api/users/me`, `PATCH /api/users/profile` |
| Public menu | `GET /api/menu`, `/api/menu/featured`, `/api/menu/:id` |
| Vendor menu | `/api/menu/mine`, `POST /api/menu`, `PATCH /api/menu/:id`, `DELETE /api/menu/:id` |
| Orders | `POST /api/orders`, `GET /api/orders/customer`, `/api/orders/vendor`, `GET /api/orders/:id` |
| Order actions | `PATCH /api/orders/:id/cancel`, `/api/orders/:id/respond` |
| Dashboards | `/api/dashboard/vendor`, `/api/dashboard/customer`, `/api/dashboard/admin` |
| Admin | `/api/users`, `/api/users/:id/block`, `/api/admin/menu`, `/api/admin/menu/:id/status`, `/api/admin/transactions` |
| Payments | `POST /api/payments/checkout` |

## 11. Common issues
- **CORS error:** ensure the exact client origin is in server `CLIENT_URL`, including scheme and port.
- **Sign-in works but protected API says 401:** check the server JWT plugin, `AUTH_JWKS_URL`, issuer/audience values, server URL and cookie credentials.
- **Google redirect error:** verify Google callback URL exactly matches `/api/auth/callback/google` on the server origin.
- **Image upload fails:** check server `IMGBB_API_KEY`, image file type/size and that the form field is `images`.
- **Stripe checkout unavailable:** check the server Stripe secret, Premium recurring Price ID and configured success/cancel URLs; test webhook delivery using Stripe CLI.
- **Vendor signup results in customer role:** this is intentional in the supplied backend; assign vendor role through trusted admin/backend tooling.

## QA status
The client source was assembled against the uploaded server route/controller contracts.
- JavaScript utility/config syntax: checked successfully with Node.js.
- JSX syntax: checked successfully with the installed TypeScript parser.
- `npm install`: attempted twice, but the package installation process timed out in this environment.
- `next build`: not run because dependencies could not be installed.
- Live authentication, Google OAuth, MongoDB, ImgBB and Stripe: not smoke-tested because your live credentials and server deployment are not available here.
Run `npm install` and `npm run build` locally after extracting the ZIP. Do not treat the project as production-verified until that build and live integration testing pass.
