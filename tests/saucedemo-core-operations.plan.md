# Sauce Demo Core E-commerce Operations Test Plan

## Application Overview

Explore and validate five core customer operations in Sauce Demo: sign in, browse the catalog, manage a cart, complete checkout, and sign out. Each scenario is independent and starts from a fresh logged-out application state using the documented standard demo account (standard_user / secret_sauce).

## Test Scenarios

### 1. Core customer operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in with valid and invalid credentials

**File:** `tests/core-operations/login.spec.ts`

**Steps:**
  1. Start at https://www.saucedemo.com with a fresh logged-out state. Verify the Username and Password fields and Login button are visible.
    - expect: The login form is shown.
  2. Submit an invalid password for the documented standard_user account.
    - expect: Sign-in is rejected and a visible error message explains the credentials are not accepted.
    - expect: The user remains on the login page.
  3. Replace the password with secret_sauce and submit the login form.
    - expect: Sign-in succeeds and the Products catalog is displayed.
    - expect: The cart starts empty.

#### 1.2. Browse, sort, and inspect catalog products

**File:** `tests/core-operations/browse-catalog.spec.ts`

**Steps:**
  1. Start fresh at the login page and sign in with standard_user / secret_sauce.
    - expect: The Products catalog displays the product list, product names, descriptions, prices, and Add to cart controls.
  2. Change the Sort products control through Name (A to Z), Name (Z to A), Price (low to high), and Price (high to low).
    - expect: The product order updates for each selection and follows the selected sort direction.
  3. Open a product using its name or image, then select Back to products.
    - expect: The detail page shows the selected product's matching name, description, price, and purchase control.
    - expect: Back to products returns to the catalog without losing the signed-in session.

#### 1.3. Add, review, remove, and continue shopping

**File:** `tests/core-operations/manage-cart.spec.ts`

**Steps:**
  1. Start fresh and sign in with standard_user / secret_sauce. Add two different products from the catalog.
    - expect: Each selected product's control changes to Remove.
    - expect: The cart badge reflects two items.
  2. Open the cart and review the listed items, quantities, names, descriptions, and prices.
    - expect: Both selected products appear in the cart with the expected details.
  3. Remove one item from the cart.
    - expect: The removed product disappears and the cart badge/item list update to one item.
  4. Select Continue Shopping, then remove the remaining item from the catalog or cart.
    - expect: The catalog is shown after continuing shopping.
    - expect: The cart becomes empty and no removed item remains in the cart.

#### 1.4. Validate checkout details and complete an order

**File:** `tests/core-operations/checkout.spec.ts`

**Steps:**
  1. Start fresh and sign in with standard_user / secret_sauce. Add one product and open the cart, then select Checkout.
    - expect: The Checkout: Your Information form displays First Name, Last Name, and Zip/Postal Code fields.
  2. Submit the information form while all fields are blank.
    - expect: Checkout does not proceed and a visible validation error identifies First Name as required.
  3. Enter a first name only and submit again.
    - expect: Checkout remains on the information form and identifies Last Name as required.
  4. Enter a last name while leaving Zip/Postal Code blank and submit again.
    - expect: Checkout remains on the information form and identifies the postal code as required.
  5. Enter a valid postal code and submit the completed form.
    - expect: The Checkout: Overview page shows the selected product, payment and shipping information, item subtotal, tax, and total.
    - expect: The displayed total equals the item subtotal plus tax.
  6. Select Finish.
    - expect: The Checkout: Complete! page confirms the order with a thank-you message.
    - expect: The cart is empty after successful completion.

#### 1.5. Sign out and verify return to login

**File:** `tests/core-operations/logout.spec.ts`

**Steps:**
  1. Start fresh and sign in with standard_user / secret_sauce.
    - expect: The Products catalog is displayed in an authenticated session.
  2. Open the global menu and select Logout.
    - expect: The user is signed out and returned to the login page.
    - expect: The login form is visible and the authenticated catalog is no longer displayed.
