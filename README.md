# ASHOK HACK

यह एक ready-to-upload static e-commerce style website है।

## 1. अपनी details बदलें

`config.js` खोलें:

- `telegramUsername` में अपना Telegram username डालें
- `upiId` में अपनी UPI ID डालें
- products के नाम, price और description बदलें

उदाहरण:

```js
telegramUsername: "ashok_store",
upiId: "ashok@upi",
```

## 2. Images

`assets` folder में:
- `qr.png` = अपना payment QR
- `product1.jpg`
- `product2.jpg`
- `product3.jpg`

रखें।

## 3. GitHub Pages पर publish

1. GitHub पर नया public repository बनाएं।
2. ZIP extract करके सभी files repository में upload करें।
3. Settings → Pages → Deploy from branch चुनें।
4. Branch: `main` और folder: `/ (root)` चुनें।
5. Save करें।

कुछ समय बाद आपकी website का GitHub Pages URL मिल जाएगा।

## Important

यह frontend/static website है। इसमें payment gateway या automatic payment verification नहीं है।
UTR को Telegram के जरिए admin manually verify कर सकता है।

अगर automatic payment verification, admin panel, downloadable files, database या Telegram bot चाहिए, तो backend अलग से जोड़ना होगा।


### Added
- Responsive visual feature-panel section inspired by the supplied screenshots.
- Bottom mobile navigation and feedback button.
- Telegram support set to @ASHOKPAINL018.
- The panel is visual-only; it does not implement game-cheat functionality.


## Payment update
- Added PhonePe, Paytm and Google Pay buttons.
- The selected product price is passed to the UPI payment intent.
- QR code is available as a fallback for scanning.
- Returning from a payment app returns to the browser when supported by Android/app behavior.
- Payment is **not automatically verified** by this static site; the customer must submit the UTR/Transaction ID and the admin should verify it.
