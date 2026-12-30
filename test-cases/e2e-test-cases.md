# GreenKart End-to-End Test Cases

**Target:** [GreenKart Selenium Practise](https://rahulshettyacademy.com/seleniumPractise/#/)  
**Scope:** product search, quantity, cart, checkout, country, terms consent, and order placement  
**Browsers/viewports:** Desktop Chrome initially; expand to approved Playwright projects and viewports  
**Test data:** Product `Brocolli - 1 Kg`; country `India`

## Test execution prerequisites

- Open the target in a clean browser profile.
- Start with an empty cart.
- Search is case-insensitive unless live behavior demonstrates otherwise.
- No credentials or personal data are required.
- Third-party analytics/CORS errors observed in the browser should not be classified as application
  failures unless they prevent the user journey.

## Traceability

| Flow area | Test case IDs |
|---|---|
| Search product | GK-SRCH-001, GK-SRCH-002 |
| Quantity controls | GK-QTY-001, GK-QTY-002 |
| Add to cart/cart review | GK-CART-001, GK-CART-002 |
| Checkout/place order | GK-CHK-001 |
| Country/terms/process | GK-ORD-001, GK-ORD-002, GK-ORD-003 |
| Complete happy path | GK-E2E-001 |

## GK-SRCH-001 - Search for an existing product

- **Priority:** P1
- **Type:** Functional/positive
- **Automation:** Candidate
- **Preconditions:** Home page is open and cart is empty.
- **Test data:** `Brocolli`

| Step | Action | Expected result |
|---|---|---|
| 1 | Enter `Brocolli` in **Search for Vegetables and Fruits**. | Matching product results are displayed. |
| 2 | Verify the Brocolli card. | `Brocolli - 1 Kg`, price `₹ 120`, quantity control, and **ADD TO CART** are visible. |
| 3 | Verify unrelated products. | Unrelated products are not displayed while the filtered search is active. |

**Postconditions:** Search remains active; no cart state is changed.  
**Observed live result:** Brocolli is filtered and displayed as described.

## GK-SRCH-002 - Search for a product that does not exist

- **Priority:** P2
- **Type:** Functional/negative
- **Automation:** Candidate
- **Preconditions:** Home page is open.
- **Test data:** `NotARealProductXYZ`

| Step | Action | Expected result |
|---|---|---|
| 1 | Enter `NotARealProductXYZ` in search. | No matching product card is displayed. |
| 2 | Observe the page feedback. | An appropriate no-results or empty-state indication is shown; no unrelated product is falsely matched. |

**Postconditions:** Clear search for subsequent tests.  
**Unresolved:** Confirm the exact no-results/empty-state behavior and text.

## GK-QTY-001 - Increase quantity

- **Priority:** P1
- **Type:** Functional/positive
- **Automation:** Candidate
- **Preconditions:** Search for `Brocolli`.
- **Test data:** Initial quantity `1`.

| Step | Action | Expected result |
|---|---|---|
| 1 | Verify the Brocolli quantity. | Quantity is `1`. |
| 2 | Click **+** once. | Quantity changes to `2`. |
| 3 | Add or inspect the product after increment. | Cart/order calculations use quantity `2` when the product is added. |

**Observed live result:** Clicking **+** changed the quantity from `1` to `2`.

## GK-QTY-002 - Decrease quantity

- **Priority:** P1
- **Type:** Functional/boundary
- **Automation:** Candidate
- **Preconditions:** Search for `Brocolli`.

| Step | Action | Expected result |
|---|---|---|
| 1 | Click **+** once so quantity is `2`. | Quantity is `2`. |
| 2 | Click **–** once. | Quantity returns to `1`. |
| 3 | Continue clicking **–** while at the minimum. | Quantity cannot become invalid/negative and minimum behavior is consistent. |

**Observed live result:** Clicking **–** from `2` changed the quantity to `1`.  
**Unresolved:** Confirm and document the minimum-quantity boundary behavior.

## GK-CART-001 - Add product to cart

- **Priority:** P1
- **Type:** Functional/positive
- **Automation:** Candidate
- **Preconditions:** Search for `Brocolli`; quantity is `1`; cart is empty.

| Step | Action | Expected result |
|---|---|---|
| 1 | Click **ADD TO CART**. | Button changes to **ADDED** and cart count increments. |
| 2 | Verify cart count. | Cart indicator shows `1`. |
| 3 | Open cart. | Brocolli cart item is present with quantity and totals consistent with the selected quantity. |

**Observed live result:** Add changed the button to **ADDED** and cart count to `1`.

## GK-CART-002 - Remove or adjust cart item

- **Priority:** P2
- **Type:** Functional/negative/alternate
- **Automation:** Candidate
- **Preconditions:** Brocolli is in the cart.

| Step | Action | Expected result |
|---|---|---|
| 1 | Open cart. | Cart shows Brocolli and the selected quantity/amount. |
| 2 | Use the available cart remove/control action. | Item is removed or adjusted according to available behavior. |
| 3 | Verify totals/cart count. | Cart count and amount totals update consistently. |

**Unresolved:** Confirm remove/control semantics and exact labels on the live cart.

## GK-CHK-001 - Proceed to checkout

- **Priority:** P1
- **Type:** Functional/navigation
- **Automation:** Candidate
- **Preconditions:** Brocolli is added to the cart.

| Step | Action | Expected result |
|---|---|---|
| 1 | Click the cart. | Cart preview/summary opens. |
| 2 | Verify Brocolli, quantity, price, and total. | Values match the selected product and quantity. |
| 3 | Click **PROCEED TO CHECKOUT**. | Checkout/cart page route opens and table totals are displayed. |
| 4 | Verify total summary. | Number of items and total amount match the cart. |
| 5 | Click **Place Order**. | Country selection page opens. |

**Observed live result:** Checkout route was `#/cart`; Place Order opened `#/country`.

## GK-ORD-001 - Complete order without terms consent

- **Priority:** P1
- **Type:** Functional/negative
- **Automation:** Candidate
- **Preconditions:** Place Order has opened the country page.

| Step | Action | Expected result |
|---|---|---|
| 1 | Select `India` from **Choose Country**. | Country is selected. |
| 2 | Leave **Agree to Terms & Conditions** unchecked. | Checkbox remains unchecked. |
| 3 | Click **Proceed**. | Order is not placed; application provides a clear validation message or prevents submission. |

**Unresolved:** Confirm the live validation behavior/message.

## GK-ORD-002 - Complete order without country

- **Priority:** P1
- **Type:** Functional/negative
- **Automation:** Candidate
- **Preconditions:** Place Order has opened the country page.

| Step | Action | Expected result |
|---|---|---|
| 1 | Leave country at `Select`. | Country is not selected. |
| 2 | Select **Agree to Terms & Conditions**. | Checkbox is checked. |
| 3 | Click **Proceed**. | Order is not placed; application provides a clear country validation message or prevents submission. |

**Observed live result:** The order succeeds and displays the success message even when no country is selected.

**Defect:** GreenKart does not validate country selection before proceeding.

## GK-ORD-003 - Complete order with country and terms consent

- **Priority:** P1
- **Type:** Functional/positive
- **Automation:** Candidate
- **Preconditions:** Place Order has opened the country page.

| Step | Action | Expected result |
|---|---|---|
| 1 | Select `India` from **Choose Country**. | Country is selected. |
| 2 | Check **Agree to the Terms & Conditions**. | Checkbox is checked. |
| 3 | Click **Proceed**. | Success text is displayed: `Thank you, your order has been placed successfully`. |
| 4 | Verify redirect guidance. | Redirect message `You'll be redirected to Home page shortly!!` is displayed. |

**Observed live result:** Selecting India, checking terms, and clicking Proceed displayed the success text.

## GK-E2E-001 - Complete purchase flow

- **Priority:** P0
- **Type:** End-to-end smoke/positive
- **Automation:** High priority
- **Preconditions:** Clean browser profile and empty cart.

| Step | Action | Expected result |
|---|---|---|
| 1 | Open the target URL. | GreenKart home page loads. |
| 2 | Search `Brocolli`. | Brocolli product is displayed. |
| 3 | Click **+**, verify quantity `2`, then click **–**, verify quantity `1`. | Quantity control returns to `1` and no invalid value is shown. |
| 4 | Click **ADD TO CART**. | Brocolli is added and cart count increments. |
| 5 | Open cart and verify item. | Brocolli quantity and amount are correct. |
| 6 | Click **PROCEED TO CHECKOUT**. | Checkout/cart page displays correct totals. |
| 7 | Click **Place Order**. | Country selection page opens. |
| 8 | Select `India`. | India is selected. |
| 9 | Check Terms & Conditions. | Checkbox is checked. |
| 10 | Click **Proceed**. | Order success message is displayed. |

**Postconditions:** Clear/reload or use a clean profile for subsequent tests.  
**Automation note:** Use accessible roles/labels where possible, stable product locators/test IDs if added,
and independent setup rather than relying on state from earlier tests.

## Executor handoff

Implement P0/P1 cases first, starting with `GK-E2E-001`, `GK-SRCH-001`, `GK-QTY-001`,
`GK-QTY-002`, `GK-CART-001`, `GK-CHK-001`, `GK-ORD-001`, `GK-ORD-002`, and `GK-ORD-003`.
Capture screenshot and trace on failure, and report observed/assumed behavior separately.
