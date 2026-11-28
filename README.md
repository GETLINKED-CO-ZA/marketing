# GET LINK Marketing & Business Growth Storefront

A responsive storefront for GET LINK (PTY) LTD. It presents LINK's monthly business partnerships, website and booking-enquiry services, marketing, photography, design, The Linkage Magazine, workshops and Green Fever partnerships.

## Included

- Customer registration form with branded transactional emails through Brevo.
- Three catalogue-aligned monthly partnerships: LINK Start (R1,995), LINK Grow (R4,495) and LINK Advance (R7,995).
- Catalogue-based Build Your Own swipe builder. A card follows the user's finger while dragging on touch screens and supports undo.
- Custom selections are presented as monthly recurring services, including catalogue items that are normally priced as once-off. This follows the storefront billing instruction.
- Monthly and annual billing. Annual billing applies a 10% reduction, followed by any valid discount code.
- Discount codes: LINK10 (10%), WELCOME5 (5%), CUSTOM15 (15%).
- Paystack recurring checkout and webhook payment confirmation emails.
- Supplied LINK mark used in the site header, footer, hero planet and favicon.
- Gentle 2.35-second modal/drawer transitions and 3.4-second section reveals on scroll.
- Mobile form controls use 16px text to prevent Safari auto-zoom when focusing fields.

## Important service notes

Website prices and inclusions follow the catalogue. Booking enquiry pathways are included in the Grow presentation, while booking calendars, automated scheduling, payment integrations and specialist platform functions must be scoped and confirmed before being promised or charged. E-commerce functionality is listed as a separate website add-on.

The Build Your Own selection is charged monthly as previously specified, even where the catalogue's base item is normally a once-off price. Confirm the recurring scope and terms with the customer before activating work.

The catalogue uses "from" prices where final requirements can change the price. Photography quantities, extra locations, editing, private workshops, website functionality outside the listed package, and custom work should be scoped before confirmation. Magazine advertising remains subject to available space and publication timing. LINK Shop products are not included in this marketing checkout because supplier, branding and delivery costs must first be confirmed.

## Deploy to GitHub + Vercel

1. Extract the ZIP and upload the contents of `link-marketing-storefront` to the root of a new GitHub repository.
2. Import that repository into Vercel. Select **Other** as the framework if Vercel does not detect it automatically.
3. Leave the build command blank and set the output directory to `.`.
4. Add the environment variables from `.env.example` in Vercel Project Settings → Environment Variables.
5. Deploy the project.
6. In Paystack, configure the webhook URL as `https://YOUR-DEPLOYED-DOMAIN/api/webhook`.
7. Test the lead form, emails, custom builder, checkout, payment callback and webhook with test credentials before switching to live credentials.

## Environment variables

- `PAYSTACK_SECRET_KEY`
- `BREVO_API_KEY`
- `BREVO_SENDER_EMAIL`
- `BREVO_SENDER_NAME`
- `LINK_ADMIN_EMAIL`
- `PAYSTACK_CALLBACK_URL` (optional)

Never expose secret keys in browser-side files.

## Payment and data notes

Paystack is used for recurring card checkout. The server creates a Paystack plan for the selected total and billing interval, then initializes the transaction. Test recurring payments and subscription behaviour on the actual South African Paystack account before going live. The project does not include a permanent customer database or CRM. Lead notifications and payment confirmations are sent by email, while Paystack remains the payment and subscription record.

Customers who need to cancel should contact LINK so the subscription can be cancelled in Paystack. Publish clear service scope, billing, cancellation, refund and annual commitment terms before accepting live payments.
