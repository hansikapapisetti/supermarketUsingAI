# Supermarket Online Ordering & Pickup Website

## Goal Description

Create a clean, modern web application that demonstrates the core flows of a supermarket online ordering and pickup system as outlined in the user's requirements. The site will be built with **vanilla HTML, CSS, and JavaScript** (no frameworks) and will run entirely in the browser using localStorage to mock data persistence. It will showcase:
- User login (mock)
- Product catalog & search
- Cart & checkout with discount engine logic
- Delivery/pickup scheduling UI
- Order tracking & notifications (simulated)
- Responsive design that works on phones, tablets, and desktops
- Aesthetic design with vibrant colors, smooth gradients, micro‑animations, and accessibility considerations.

---

## User Review Required
> [!IMPORTANT]
> Please review the following decisions and confirm before we start implementation:
>
> 1. **Styling approach** – Use a custom CSS design system (dark mode optional). If you prefer a different color palette or want a light‑mode default, let us know.
> 2. **Payment handling** – We'll mock the payment gateway with a simple “Enter card details” form that validates locally. If you need integration with a real payment provider (e.g., Stripe), specify it now.
> 3. **Data persistence** – We'll use `localStorage` for demo data. Confirm if you would like a JSON file exported/imported instead.
> 4. **Authentication** – Simple email‑based mock login (no backend). If you need OAuth or real auth, inform us.
> 5. **Additional pages** – Do you want separate pages (e.g., `catalog.html`, `checkout.html`) or a single‑page app with dynamic routing?
>
> Please approve or provide adjustments.

---

## Open Questions
> [!WARNING]
> - Should the **delivery/pickup scheduling** allow real‑time slot selection or just a static list?
> - Do you want **order notifications** displayed as push notifications, in‑app alerts, or email mock‑ups?
> - Any specific **branding assets** (logo, font) you would like to include?
> - Preferred **font family** (e.g., Google Font *Inter* or *Roboto*)?

---

## Proposed Changes

### New Files
- **[NEW] index.html** – Main entry point with navigation and home view.
- **[NEW] catalog.html** – Product catalog and search UI.
- **[NEW] cart.html** – Shopping cart and checkout UI.
- **[NEW] tracking.html** – Order tracking and notification UI.
- **[NEW] style.css** – Global stylesheet implementing the premium visual design (gradients, glass‑morphism, micro‑animations).
- **[NEW] script.js** – Core JavaScript handling data models, cart/discount logic, mock authentication, and UI interactions.
- **[NEW] data/products.json** – Sample product data (id, name, price, category, stock_qty, image URL).
- **[NEW] assets/** – Directory for placeholder images and icons.
- **[NEW] architecture_diagram.md** – Markdown page embedding the generated architecture diagram.

### Modified Files
- **[MODIFY] architecture_diagram.md** – Will embed the generated PNG diagram.

---

## Verification Plan

### Automated Tests
- Run a headless Chrome script (`npm run test`) that loads each page, adds items to the cart, applies a coupon, proceeds to checkout, and verifies that the order summary updates correctly.

### Manual Verification
- Open `index.html` in a browser on desktop and mobile viewports.
- Validate that:
  1. Navigation works and pages are responsive.
  2. Product search filters results.
  3. Adding/removing items updates the cart total.
  4. Coupon code "SAVE10" applies a 10% discount.
  5. Checkout validates mock payment fields.
  6. Order tracking page shows a simulated status flow.
  7. All UI elements exhibit the intended animations and styling.

---

**Next Steps**: Once you approve the above plan, we will create the file structure, implement the UI, and add the cart/discount engine logic.

