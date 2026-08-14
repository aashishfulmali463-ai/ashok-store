# ASHOK STORE — Fixed Live Admin Panel

This version fixes the admin login flow and improves error messages.

## 1. Deploy the folder to Netlify

Use the folder/repository as a Netlify site. The included `netlify.toml` deploys:
- `/.netlify/functions/store`
- `/.netlify/functions/orders`
- `/api/store`
- `/api/orders`

**Important:** Netlify Functions do not run if you only upload `admin.html` as a standalone static file outside a Functions-enabled deployment.

## 2. Set the admin secret

In Netlify:
1. Open your site.
2. Go to **Project configuration → Environment variables**.
3. Add:
   - Key: `ADMIN_TOKEN`
   - Value: create your own long secret.
4. Make sure it is available to the **Production** deploy.
5. Redeploy the site after adding/changing the variable.

Do not put the secret inside `admin.html`, `config.js`, or any public JavaScript file.

## 3. Open the admin panel

Open:

`https://YOUR-SITE.netlify.app/admin.html`

Enter exactly the same value you saved as `ADMIN_TOKEN`.

## 4. What was fixed

- Admin login now sends a real authenticated request: `POST /api/store` with `{ "action": "admin" }`.
- The old code attempted a public GET request, so it could not properly verify the admin token.
- The server now authenticates admin requests before returning private data.
- Existing public `GET /api/store` remains public for storefront settings/products.
- The previous unreachable admin GET branch was fixed.
- Better 401/404/500 messages are shown instead of only `Login failed`.
- Admin session is kept in `sessionStorage`, not permanent localStorage.
- Orders can be loaded in the admin panel.
- Stored data is normalized so missing `keys`/`orders` fields do not crash the function.

## 5. If login still says 404

That means the Netlify Function is not deployed. Check Netlify's Functions page for:
- `store`
- `orders`

If they are missing, deploy the complete project/repository again, not only the HTML files.

## 6. If login says 401

The `ADMIN_TOKEN` in Netlify and the value entered on `/admin.html` do not match, or the environment variable is not available to the current deploy. Set it again and redeploy.

## Payment note

A UTR should be treated as a payment reference, not automatic proof of payment. Verify payments through an appropriate payment provider before fulfilling orders.


## 502 fix
This package uses the Netlify Functions Request/Response API. The functions return standard `Response` objects, fixing `Function returned an unsupported value. Accepted types are 'Response' or 'undefined'`.


## New user account + balance system

This version adds `/api/auth` for:
- user registration/login
- profile and payment history
- pending payment submissions
- admin payment verification
- verified balance
- balance purchases
- admin promo codes
- admin balance adjustments

A payment stays `pending` until an admin verifies it. Only a verified payment increases `balance` and `totalAdded`.

For production, keep `ADMIN_TOKEN` only in Netlify Environment Variables. Never put it in frontend code.


## Error check / important deployment notes

1. `admin.html` now saves product/settings changes through the secure `adminSave` backend action.
2. Set `ADMIN_TOKEN` in Netlify Site configuration → Environment variables. Do not put the token in `index.html`, `script.js`, or `config.js`.
3. Netlify Functions must be deployed from the `netlify/functions` folder configured in `netlify.toml`.
4. The payment status remains `pending` until an admin clicks Verify. A verified payment is added to the user's balance exactly once.
5. User purchases reject insufficient balance before subtracting anything.
