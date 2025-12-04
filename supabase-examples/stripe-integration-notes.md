# SECTION 5: Integration Task – Stripe Checkout for Application Fee

**Goal:** Charge an application fee via Stripe Checkout and update the application record on success.

**Flow (8–12 lines):**

1. **Create a Checkout Session** on the server with the application ID as metadata and a fixed price for the fee.
2. **Store a payment_request** record linking the application_id, checkout_session_id, and status = pending.
3. **Return the session URL** to the client; redirect the user to Stripe Checkout.
4. **Handle the Stripe webhook** (`checkout.session.completed`) using the service role key.
5. **Verify the webhook signature** to ensure the event is legitimate.
6. **Update the payment_request status** to paid and capture the Stripe payment_intent_id.
7. **Update the application stage/timeline** (e.g., set stage = 'paid' or add a payment event to the timeline).
8. **Optionally, emit a realtime event** or send a notification to the applicant.

**Key points:**
- Use `metadata` to pass the `application_id` so the webhook can resolve the record.
- Store the session_id to prevent duplicate processing.
- Webhook handler must be idempotent and fast.
