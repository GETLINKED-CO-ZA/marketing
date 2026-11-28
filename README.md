# LINK Marketing Storefront

Premium marketing package selector for GET LINK (PTY) LTD. Frontend is plain HTML/CSS/JS; backend uses Vercel serverless functions; transactional email uses Brevo; recurring card billing uses Paystack.

## Included experience
- Contact registration before package browsing; sends branded enquiry emails to LINK and the prospective client.
- LINK Visibility (R2,450/month), LINK Growth (R4,750/month), and Build Your Own swipe selector.
- Monthly or annual recurring billing. Annual billing is 12 months less 10%.
- Discount codes: `LINK10` (10%), `WELCOME5` (5%), `CUSTOM15` (15%). They apply to every package, both billing intervals, and stack after the annual 10% reduction.
- Every custom selection is billed as a recurring monthly service, as requested. Annual billing is also available for the custom basket.
- Paystack plan is created server-side for the selected amount and interval. The browser never receives the Paystack secret key.
- Branded email on successful payment through Paystack webhook.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder (not the folder wrapper if you prefer the files at repository root).
2. Import that repository into Vercel. Framework preset: **Other**. Build command: leave blank. Output directory: `.`.
3. In Vercel → Project → Settings → Environment Variables, add:
   - `PAYSTACK_SECRET_KEY` (start with your Paystack **test** secret key)
   - `BREVO_API_KEY`
   - `BREVO_SENDER_EMAIL` (must be verified in Brevo)
   - `BREVO_SENDER_NAME` = `LINK`
   - `LINK_ADMIN_EMAIL` = `office@getlinked.co.za`
4. Deploy. In Paystack dashboard, configure the webhook URL as `https://YOUR-DOMAIN/api/webhook`.
5. Test the full flow using Paystack test mode and a test card from Paystack's documentation. Confirm both enquiry emails, payment success page, and payment confirmation emails.
6. Only after successful tests, replace the test key with your **live** Paystack secret key and verify your live domain and sender setup.

## Important setup notes
- Paystack recurring subscriptions require a reusable card authorization. The checkout initializes a Paystack plan in ZAR and attaches it to the first transaction. Paystack handles subsequent billing.
- Paystack subscription billing is card-based. Check your merchant dashboard and South African account eligibility before going live.
- A `charge.success` webhook triggers payment confirmation emails. Verify the webhook is configured and the site is deployed on HTTPS.
- Failed recurring subscription charges need follow-up. Paystack does not automatically retry subscription charges; monitor the Paystack dashboard and notify clients when needed.
- Cancellation: clients can contact LINK at `office@getlinked.co.za`; LINK must cancel the subscription in Paystack. Add your final cancellation policy and service end-date rules to your client terms before launch.
- This starter does not keep a customer/order database or provide a client account portal. Paystack remains the source of truth for subscriptions and payment history. Save enquiries/orders to a CRM or database later if you need a searchable internal record.

## Pricing and discount logic
- LINK Visibility: R2,450 monthly.
- LINK Growth: R4,750 monthly.
- Build Your Own: sum of selected service prices, all billed monthly.
- Annual amount: monthly total × 12 × 0.90.
- Coupon is applied after the annual discount (if annual billing selected).
- The server validates package names, known package prices, billing interval, and coupon codes. For custom line items, see the security note below.

## Editing discount codes
Edit `COUPONS` in both `app.js` and `api/_lib.js` together. Example:
```js
const COUPONS = { LINK10: 10, WELCOME5: 5, CUSTOM15: 15 };
```
The value is the percentage discount. Keep the frontend and server values identical. Server-side validation is authoritative.

## Important before going live
1. The current custom service catalogue is based on the service prices discussed for this project. Confirm these prices and package inclusions before publishing.
2. Add signed client terms covering service scope, content approvals, photography limits, advertising availability, recurring billing, annual commitments, cancellation and refunds.
3. Do not publish test keys or secret keys in GitHub. Add secrets only in Vercel Environment Variables.
4. For stronger order integrity and auditing, add persistent storage (for example Vercel Postgres/KV or a CRM) before handling a high volume of subscriptions.
5. The initial lead email is sent before the package view. A successful registration email is not a paid order.

## File map
- `index.html`, `styles.css`, `app.js`: storefront and interactive package selection.
- `api/lead.js`: sends the two branded enquiry emails.
- `api/checkout.js`: validates prices/discounts, creates a Paystack plan, initializes subscription checkout.
- `api/webhook.js`: verifies Paystack signature and sends payment notifications.
- `payment-success.html`: checkout return page.
