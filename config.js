<!doctype html>
<html lang="hi">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>ASHOK FF painl Shop — ASHOK FF painl Shop</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', system-ui, sans-serif;
        }
        body {
            background: #0a0a12;
            color: #f0f0f5;
            padding: 16px 16px 80px;
            min-height: 100vh;
        }
        .bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(ellipse at 20% 50%, #1a1040, #0a0a12 70%);
            z-index: -1;
        }

        .topbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 0 20px;
            max-width: 900px;
            margin: auto;
            flex-wrap: wrap;
            gap: 10px;
        }
        .logo {
            font-size: 26px;
            font-weight: 800;
            text-decoration: none;
            color: #fff;
        }
        .logo span {
            color: #7c3aed;
        }
        .telegram {
            background: #1a1a2e;
            border: 1px solid #2a2a45;
            color: #fff;
            padding: 8px 18px;
            border-radius: 30px;
            text-decoration: none;
            font-size: 13px;
            font-weight: 600;
            transition: 0.3s;
        }
        .telegram:hover {
            background: #2563eb;
            border-color: #2563eb;
        }

        .hero {
            text-align: center;
            padding: 30px 20px 20px;
            max-width: 900px;
            margin: auto;
        }
        .badge {
            display: inline-block;
            background: #1a1a2e;
            color: #a78bfa;
            border: 1px solid #2a2a45;
            padding: 6px 18px;
            border-radius: 30px;
            font-size: 13px;
        }
        .hero h1 {
            font-size: clamp(36px, 8vw, 56px);
            font-weight: 900;
            margin: 12px 0 6px;
        }
        .hero h1 span {
            color: #7c3aed;
        }
        .hero p {
            color: #9ca3af;
            font-size: 16px;
            margin-bottom: 16px;
        }
        .btn {
            display: inline-block;
            padding: 12px 32px;
            border-radius: 40px;
            text-decoration: none;
            font-weight: 700;
            font-size: 15px;
            border: none;
            cursor: pointer;
            transition: 0.3s;
        }
        .btn.primary {
            background: linear-gradient(135deg, #7c3aed, #4f46e5);
            color: #fff;
        }
        .btn.primary:hover {
            transform: scale(1.04);
            box-shadow: 0 8px 30px rgba(124, 58, 237, 0.35);
        }
        .btn.success {
            background: linear-gradient(135deg, #059669, #047857);
            color: #fff;
        }
        .btn.success:hover {
            transform: scale(1.04);
            box-shadow: 0 8px 30px rgba(5, 150, 105, 0.35);
        }
        .btn.outline {
            background: transparent;
            color: #fff;
            border: 1px solid #2a2a45;
        }
        .btn.outline:hover {
            background: #1a1a2e;
            border-color: #7c3aed;
        }

        .section {
            max-width: 900px;
            margin: 28px auto;
        }
        .section-title {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
            flex-wrap: wrap;
            gap: 10px;
        }
        .section-title small {
            color: #7c3aed;
            font-size: 12px;
            letter-spacing: 1px;
        }
        .section-title h2 {
            font-size: 28px;
        }
        .cart-pill {
            background: #1a1a2e;
            border: 1px solid #2a2a45;
            padding: 8px 16px;
            border-radius: 30px;
            font-size: 14px;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
            gap: 16px;
        }
        .product-card {
            background: #11111e;
            border: 1px solid #1e1e32;
            border-radius: 20px;
            padding: 20px 16px;
            text-align: center;
            transition: 0.3s;
        }
        .product-card:hover {
            border-color: #7c3aed;
            transform: translateY(-3px);
        }
        .product-card h3 {
            font-size: 17px;
            font-weight: 700;
            margin-bottom: 4px;
            color: #a78bfa;
        }
        .product-card .price {
            color: #34d399;
            font-size: 14px;
            font-weight: 600;
            margin: 6px 0;
            line-height: 1.6;
        }
        .product-card .price span {
            display: inline-block;
            background: #0a0a12;
            padding: 2px 10px;
            border-radius: 12px;
            border: 1px solid #1a1a2e;
            margin: 2px 4px;
            font-size: 13px;
        }
        .product-card .btn {
            width: 100%;
            padding: 10px;
            font-size: 14px;
            margin-top: 8px;
        }

        /* FEATURE PANEL */
        .panel-showcase {
            background: #11111e;
            border: 1px solid #1e1e32;
            border-radius: 24px;
            padding: 28px 22px;
            text-align: center;
        }
        .panel-heading small {
            color: #7c3aed;
            font-size: 12px;
            letter-spacing: 1px;
        }
        .panel-heading h2 {
            font-size: 28px;
            margin: 4px 0;
        }
        .muted {
            color: #6b7280;
            font-size: 14px;
        }
        .feature-panel {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 10px;
            margin: 18px 0;
        }
        .feature-btn {
            background: #1a1a2e;
            border: 1px solid #2a2a45;
            border-radius: 14px;
            padding: 14px 10px;
            font-size: 14px;
            font-weight: 600;
            transition: 0.3s;
        }
        .feature-btn:hover {
            border-color: #7c3aed;
            background: #1e1e36;
        }
        .feature-btn span {
            color: #a78bfa;
        }
        .trust-row {
            display: flex;
            justify-content: center;
            gap: 30px;
            margin: 16px 0;
            font-size: 14px;
            flex-wrap: wrap;
        }
        .trust-row b {
            color: #fff;
        }
        .panel-actions {
            display: flex;
            gap: 12px;
            justify-content: center;
            flex-wrap: wrap;
            margin-top: 8px;
        }
        .panel-action {
            display: inline-block;
            background: #1a1a2e;
            border: 1px solid #2a2a45;
            color: #fff;
            padding: 10px 22px;
            border-radius: 30px;
            text-decoration: none;
            font-weight: 700;
            font-size: 14px;
            transition: 0.3s;
        }
        .panel-action:hover {
            border-color: #7c3aed;
            background: #1e1e36;
        }
        .panel-action.update {
            color: #34d399;
        }
        .panel-action.feedback {
            color: #60a5fa;
        }

        /* PLANS */
        .plan-section {
            background: #11111e;
            border: 1px solid #1e1e32;
            border-radius: 24px;
            padding: 28px 22px;
            text-align: center;
        }
        .plan-card {
            text-align: left;
            max-width: 360px;
            margin: auto;
        }
        .plan-option {
            display: flex;
            justify-content: space-between;
            padding: 12px 16px;
            border-bottom: 1px solid #1a1a2e;
            cursor: pointer;
            transition: 0.3s;
            border-radius: 10px;
        }
        .plan-option:hover {
            background: #1a1a2e;
        }
        .plan-option.selected {
            background: #1a1a2e;
            border-color: #7c3aed;
        }
        .plan-option .radio {
            color: #6b7280;
        }
        .plan-option.selected .radio {
            color: #7c3aed;
        }
        .purchase-demo {
            display: inline-block;
            margin-top: 16px;
            background: linear-gradient(135deg, #7c3aed, #4f46e5);
            color: #fff;
            padding: 14px 40px;
            border-radius: 40px;
            text-decoration: none;
            font-weight: 700;
            transition: 0.3s;
        }
        .purchase-demo:hover {
            transform: scale(1.04);
            box-shadow: 0 8px 30px rgba(124, 58, 237, 0.3);
        }

        /* PAYMENT */
        .payment {
            background: #11111e;
            border: 1px solid #1e1e32;
            border-radius: 24px;
            padding: 28px 22px;
            text-align: center;
        }
        .payment small {
            color: #7c3aed;
            font-size: 12px;
            letter-spacing: 1px;
        }
        .payment h2 {
            font-size: 26px;
            margin: 4px 0 6px;
        }
        .qr {
            display: block;
            width: min(100%, 220px);
            margin: 14px auto;
            border-radius: 16px;
            background: #fff;
            padding: 12px;
            border: 1px solid #2a2a45;
        }
        .upi {
            font-size: 20px;
            font-weight: 700;
            color: #a78bfa;
            margin: 8px 0 14px;
            background: #0a0a12;
            padding: 10px;
            border-radius: 12px;
            display: inline-block;
            border: 1px solid #1e1e32;
        }

        /* ORDER FORM */
        .order-card {
            background: #11111e;
            border: 1px solid #1e1e32;
            border-radius: 24px;
            padding: 28px 22px;
        }
        .order-card small {
            color: #7c3aed;
            font-size: 12px;
            letter-spacing: 1px;
        }
        .order-card h2 {
            font-size: 26px;
            margin: 4px 0 16px;
        }
        .order-card label {
            display: block;
            margin-bottom: 14px;
            font-weight: 600;
            font-size: 14px;
            color: #9ca3af;
        }
        .order-card input,
        .order-card select,
        .order-card textarea {
            width: 100%;
            padding: 12px 14px;
            border-radius: 12px;
            border: 1px solid #1e1e32;
            background: #0a0a12;
            color: #fff;
            font-size: 15px;
            margin-top: 4px;
            outline: none;
            transition: 0.3s;
        }
        .order-card input:focus,
        .order-card select:focus,
        .order-card textarea:focus {
            border-color: #7c3aed;
            box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.15);
        }
        .order-card textarea {
            resize: vertical;
            font-family: inherit;
        }
        .order-card .btn {
            width: 100%;
            padding: 16px;
            font-size: 17px;
        }
        .tiny {
            font-size: 12px;
            color: #6b7280;
            margin-top: 14px;
            line-height: 1.6;
        }

        .support-card {
            background: #11111e;
            border: 1px solid #1e1e32;
            border-radius: 24px;
            padding: 28px 22px;
            text-align: center;
        }
        .support-card h2 {
            font-size: 26px;
        }
        .support-card .btn {
            margin-top: 14px;
        }

        .bottom-nav {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: #0a0a12;
            border-top: 1px solid #1a1a2e;
            display: flex;
            justify-content: space-around;
            padding: 10px 0 14px;
            z-index: 100;
        }
        .bottom-nav a {
            text-decoration: none;
            color: #6b7280;
            display: flex;
            flex-direction: column;
            align-items: center;
            font-size: 20px;
            transition: 0.3s;
        }
        .bottom-nav a small {
            font-size: 10px;
            font-weight: 600;
        }
        .bottom-nav a.active {
            color: #7c3aed;
        }
        .bottom-nav a:hover {
            color: #a78bfa;
        }

        footer {
            text-align: center;
            color: #4b5563;
            font-size: 13px;
            padding: 20px 0 10px;
            max-width: 900px;
            margin: auto;
            border-top: 1px solid #11111e;
        }
        #orderConfirm {
            display: none;
            background: #064e3b;
            color: #6ee7b7;
            padding: 14px;
            border-radius: 14px;
            margin-top: 14px;
            border: 1px solid #10b981;
            text-align: center;
            font-weight: 600;
        }
        #orderConfirm.show {
            display: block;
        }

        @media (max-width: 480px) {
            body {
                padding: 10px 10px 80px;
            }
            .topbar {
                flex-direction: column;
                align-items: stretch;
                text-align: center;
            }
            .hero h1 {
                font-size: 30px;
            }
            .grid {
                grid-template-columns: 1fr;
            }
            .feature-panel {
                grid-template-columns: 1fr 1fr;
            }
            .bottom-nav a {
                font-size: 16px;
            }
            .bottom-nav a small {
                font-size: 9px;
            }
            .payment {
                padding: 20px 14px;
            }
            .order-card {
                padding: 20px 14px;
            }
            .support-card {
                padding: 20px 14px;
            }
            .section-title {
                flex-direction: column;
                align-items: flex-start;
            }
        }
        @media (max-width: 380px) {
            .feature-panel {
                grid-template-columns: 1fr;
            }
            .trust-row {
                flex-direction: column;
                gap: 8px;
            }
        }
    </style>
</head>
<body>

    <div class="bg"></div>

    <!-- ===== TOPBAR ===== -->
    <header class="topbar">
        <a class="logo" href="#">ASHOK <span>HACK</span></a>
        <a class="telegram" href="https://t.me/ASHOKPAINL018" target="_blank">💬 Telegram Support</a>
    </header>

    <!-- ===== HERO ===== -->
    <section class="hero">
        <div class="badge">⚡ ASHOK FF painl Shop</div>
        <h1>L!ZERD <span>EXE</span></h1>
        <p>1,196 monthly users • Fast delivery • Secure payment</p>
        <a class="btn primary" href="#products">🛍️ View Products</a>
    </section>

    <!-- ===== ALL 9 PRODUCTS ===== -->
    <section class="section" id="products">
        <div class="section-title">
            <div>
                <small>OUR COLLECTION</small>
                <h2>Products</h2>
            </div>
            <div class="cart-pill">🛒 <span id="cartCount">0</span></div>
        </div>

        <div class="grid">
            
            <!-- 1. DRIP CLIENT -->
            <div class="product-card">
                <h3>☠️ DRIP CLIENT</h3>
                <div class="price">
                    <span>1D ₹70</span>
                    <span>3D ₹150</span>
                    <span>7D ₹270</span>
                    <span>15D ₹460</span>
                    <span>30D ₹680</span>
                </div>
                <button class="btn primary" onclick="selectProduct('DRIP CLIENT')">Select</button>
            </div>

            <!-- 2. DRIP PROXY APK -->
            <div class="product-card">
                <h3>📱 DRIP PROXY APK</h3>
                <div class="price">
                    <span>1D ₹70</span>
                    <span>3D ₹150</span>
                    <span>7D ₹270</span>
                    <span>15D ₹460</span>
                    <span>30D ₹680</span>
                </div>
                <button class="btn primary" onclick="selectProduct('DRIP PROXY APK')">Select</button>
            </div>

            <!-- 3. BR MODE FF ROOT -->
            <div class="product-card">
                <h3>🎯 BR MODE FF ROOT</h3>
                <div class="price">
                    <span>1D ₹80</span>
                    <span>7D ₹350</span>
                    <span>15D ₹680</span>
                    <span>30D ₹900</span>
                </div>
                <button class="btn primary" onclick="selectProduct('BR MODE FF ROOT')">Select</button>
            </div>

            <!-- 4. HG CHEAT APKMOD -->
            <div class="product-card">
                <h3>🔥 HG CHEAT APKMOD</h3>
                <div class="price">
                    <span>1D ₹75</span>
                    <span>7D ₹320</span>
                    <span>10D ₹435</span>
                    <span>30D ₹765</span>
                </div>
                <button class="btn primary" onclick="selectProduct('HG CHEAT APKMOD')">Select</button>
            </div>

            <!-- 5. PRIME HOOK APKMOD -->
            <div class="product-card">
                <h3>⚡ PRIME HOOK APKMOD</h3>
                <div class="price">
                    <span>1D ₹80</span>
                    <span>3D ₹160</span>
                    <span>7D ₹270</span>
                    <span>10D ₹500</span>
                </div>
                <button class="btn primary" onclick="selectProduct('PRIME HOOK APKMOD')">Select</button>
            </div>

            <!-- 6. RAPID CORE ROOT -->
            <div class="product-card">
                <h3>⚙️ RAPID CORE ROOT</h3>
                <div class="price">
                    <span>1D ₹85</span>
                    <span>7D ₹320</span>
                    <span>15D ₹600</span>
                    <span>30D ₹940</span>
                </div>
                <button class="btn primary" onclick="selectProduct('RAPID CORE ROOT')">Select</button>
            </div>

            <!-- 7. SILENT CHEAT NON ROOT -->
            <div class="product-card">
                <h3>🔇 SILENT CHEAT NON ROOT</h3>
                <div class="price">
                    <span>1D ₹90</span>
                    <span>3D ₹180</span>
                    <span>7D ₹350</span>
                    <span>15D ₹600</span>
                    <span>30D ₹900</span>
                </div>
                <button class="btn primary" onclick="selectProduct('SILENT CHEAT NON ROOT')">Select</button>
            </div>

            <!-- 8. MIGUEL IPHONE -->
            <div class="product-card">
                <h3>📱 MIGUEL IPHONE</h3>
                <div class="price">
                    <span>1D ₹90</span>
                    <span>3D ₹180</span>
                    <span>7D ₹350</span>
                    <span>15D ₹600</span>
                    <span>30D ₹900</span>
                </div>
                <button class="btn primary" onclick="selectProduct('MIGUEL IPHONE')">Select</button>
            </div>

            <!-- 9. SILENT CHEAT ROOT -->
            <div class="product-card">
                <h3>🔇 SILENT CHEAT ROOT</h3>
                <div class="price">
                    <span>1D ₹90</span>
                    <span>3D ₹180</span>
                    <span>7D ₹350</span>
                    <span>15D ₹600</span>
                    <span>30D ₹900</span>
                </div>
                <button class="btn primary" onclick="selectProduct('SILENT CHEAT ROOT')">Select</button>
            </div>

        </div>
    </section>

    <!-- ===== FEATURE PANEL ===== -->
    <section class="section panel-showcase" id="panels">
        <div class="panel-heading">
            <small>FEATURE PANEL</small>
            <h2>BALA MOD</h2>
            <p class="muted">Premium mod features for your game</p>
        </div>
        <div class="feature-panel">
            <div class="feature-btn">⚡ ☠️ <span>MAIN ID SAFE</span> ☠️</div>
            <div class="feature-btn">⚡ ☠️ <span>LOCATION SPOOF</span> ☠️</div>
            <div class="feature-btn">⚡ ☠️ <span>BODY HEADSHOT</span> ☠️</div>
            <div class="feature-btn">⚡ ☠️ <span>FAST REVIVE</span> ☠️</div>
        </div>
        <div class="trust-row">
            <div>🛡️ <b>Safe Payments</b></div>
            <div>✓ <b>Verified Seller</b></div>
        </div>
        <div class="panel-actions">
            <a class="panel-action update" href="#payment">⇩ <b>UPDATE</b></a>
            <a class="panel-action feedback" href="https://t.me/ASHOKPAINL018" target="_blank">▢ <b>FEEDBACK</b></a>
        </div>
    </section>

    <!-- ===== PLANS ===== -->
    <section class="section plan-section" id="plans">
        <div class="plan-card">
            <div class="plan-option selected" data-price="50" data-plan="1 Hour">
                <span>1 🔥 HOUR — ₹50</span>
                <span class="radio">◉</span>
            </div>
            <div class="plan-option" data-price="150" data-plan="6 Hours">
                <span>6 🔥 HOURS — ₹150</span>
                <span class="radio">○</span>
            </div>
            <div class="plan-option" data-price="250" data-plan="12 Hours">
                <span>12 🔥 HOURS — ₹250</span>
                <span class="radio">○</span>
            </div>
            <div class="plan-option" data-price="450" data-plan="24 Hours">
                <span>24 🔥 HOURS — ₹450</span>
                <span class="radio">○</span>
            </div>
        </div>
        <a class="purchase-demo" href="#payment">🛒 PURCHASE KEY</a>
    </section>

    <!-- ===== PAYMENT ===== -->
    <section class="section payment" id="payment">
        <small>PAYMENT</small>
        <h2>Pay & Send Order</h2>
        <p class="muted">UPI QR scan करके payment करें, फिर नीचे order details भेजें.</p>
        <img id="qrImage" class="qr" src="assets/payment-qr.png" alt="Payment QR" onerror="this.style.display='none'">
        <div class="upi" id="upiText">📱 UPI ID: YOURUPI@upi</div>
        <button class="btn outline" onclick="copyUPI()">📋 Copy UPI ID</button>
        <div style="margin-top:12px; color:#9ca3af; font-size:14px;">
            <b style="color:#a78bfa;">Selected Product:</b> <span id="selectedDisplay">None</span>
        </div>
    </section>

    <!-- ===== ORDER FORM ===== -->
    <section class="section">
        <div class="card order-card">
            <small>ORDER FORM</small>
            <h2>अपना Order भेजें</h2>
            <form id="orderForm" onsubmit="sendOrder(event)">
                <label>नाम
                    <input id="name" required placeholder="आपका नाम">
                </label>
                <label>Telegram Username
                    <input id="username" required placeholder="@username">
                </label>
                <label>Product
                    <select id="product" required>
                        <option value="">Select product...</option>
                        <option value="DRIP CLIENT">DRIP CLIENT</option>
                        <option value="DRIP PROXY APK">DRIP PROXY APK</option>
                        <option value="BR MODE FF ROOT">BR MODE FF ROOT</option>
                        <option value="HG CHEAT APKMOD">HG CHEAT APKMOD</option>
                        <option value="PRIME HOOK APKMOD">PRIME HOOK APKMOD</option>
                        <option value="RAPID CORE ROOT">RAPID CORE ROOT</option>
                        <option value="SILENT CHEAT NON ROOT">SILENT CHEAT NON ROOT</option>
                        <option value="MIGUEL IPHONE">MIGUEL IPHONE</option>
                        <option value="SILENT CHEAT ROOT">SILENT CHEAT ROOT</option>
                    </select>
                </label>
                <label>Payment UTR / Transaction ID
                    <input id="utr" required placeholder="Payment के बाद UTR डालें">
                </label>
                <label>Extra Note
                    <textarea id="note" rows="3" placeholder="कोई जरूरी जानकारी..."></textarea>
                </label>
                <button class="btn success" type="submit">📲 Telegram पर Order भेजें</button>
            </form>
            <p class="tiny">⚠️ नोट: यह static website है। Payment अपने आप verify नहीं करता; UTR को admin manually verify कर सकता है।</p>
            <div id="orderConfirm">✅ Order sent successfully! We'll confirm within 5 minutes on Telegram.</div>
        </div>
    </section>

    <!-- ===== SUPPORT ===== -->
    <section class="section support" id="support">
        <div class="card support-card">
            <h2>Need Help?</h2>
            <p class="muted">Order या payment में problem हो तो Telegram support पर message करें.</p>
            <a class="btn primary" href="https://t.me/ASHOKPAINL018" target="_blank">💬 Contact Support</a>
        </div>
    </section>

    <!-- ===== BOTTOM NAV ===== -->
    <nav class="bottom-nav">
        <a href="#" class="active"><span>⌂</span><small>HOME</small></a>
        <a href="#products"><span>🛍️</span><small>PRODUCTS</small></a>
        <a href="#support"><span>◯</span><small>SUPPORT</small></a>
    </nav>

    <footer>© <span id="year"></span> ASHOK FF painl Shop • ASHOK FF painl Shop • All Rights Reserved</footer>

    <script>
        document.getElementById('year').textContent = new Date().getFullYear();

        let cartCount = 0;
        let selectedProduct = "None";

        function selectProduct(name) {
            selectedProduct = name;
            document.getElementById('selectedDisplay').textContent = name;
            
            // Auto-select in dropdown
            const dropdown = document.getElementById('product');
            for (let opt of dropdown.options) {
                if (opt.value === name) {
                    dropdown.value = name;
                    break;
                }
            }
            
            cartCount++;
            document.getElementById('cartCount').textContent = cartCount;
            
            // Scroll to payment
            document.getElementById('payment').scrollIntoView({ behavior: 'smooth' });
        }

        function copyUPI() {
            const upiText = document.getElementById('upiText').textContent.replace('📱 UPI ID: ', '');
            navigator.clipboard.writeText(upiText).then(() => {
                alert('✅ UPI ID copied: ' + upiText);
            }).catch(() => {
                alert('📋 UPI ID: ' + upiText);
            });
        }

        function sendOrder(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const username = document.getElementById('username').value.trim();
            const product = document.getElementById('product').value;
            const utr = document.getElementById('utr').value.trim();
            const note = document.getElementById('note').value.trim();

            if (!name || !username || !product || !utr) {
                alert('⚠️ Please fill all required fields!');
                return;
            }

            const message = `🛍️ *ASHOK FF painl Shop ORDER*\n\n` +
                `👤 Name: ${name}\n` +
                `📱 Telegram: ${username}\n` +
                `🎁 Product: ${product}\n` +
                `🔢 UTR: ${utr}\n` +
                `📝 Note: ${note || 'N/A'}\n\n` +
                `✅ Please verify and confirm.`;

            const url = 'https://t.me/ASHOKPAINL018?text=' + encodeURIComponent(message);
            window.open(url, '_blank');

            document.getElementById('orderConfirm').classList.add('show');
        }

        document.querySelectorAll('.bottom-nav a').forEach(link => {
            link.addEventListener('click', function() {
                document.querySelectorAll('.bottom-nav a').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Plan selection
        document.querySelectorAll('.plan-option').forEach(el => {
            el.addEventListener('click', function() {
                document.querySelectorAll('.plan-option').forEach(opt => {
                    opt.classList.remove('selected');
                    opt.querySelector('.radio').textContent = '○';
                });
                this.classList.add('selected');
                this.querySelector('.radio').textContent = '◉';
            });
        });
    </script>

</body>
</html>