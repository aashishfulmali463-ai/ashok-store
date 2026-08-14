import { getStore } from "@netlify/blobs";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};

function out(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}

const initial = {
  settings: {
    storeName: "ASHOK FF painl Shop", profileName: "Store Admin", telegramUsername: "",
    upiId: "", qrImage: "assets/payment-qr.png",
    badgeText: "⚡ PREMIUM DIGITAL STORE", heroTitle: "ASHOK FF painl Shop",
    heroSubtitle: "Fast delivery • Secure payment • Telegram support",
    shopButtonText: "🛍️ Shop Now", productsTitle: "Products", productsLabel: "OUR COLLECTION",
    panelTitle: "FEATURE PANEL", panelSubtitle: "Premium features",
    supportTitle: "Need Help?", supportText: "Order या payment में problem हो तो Telegram support पर message करें.",
    footerText: "All Rights Reserved", paymentSmall: "SECURE UPI PAYMENT", paymentTitle: "Pay ₹", paymentText: "PhonePe, Paytm या Google Pay चुनें। App न खुले तो QR scan करें.", orderSmall: "ORDER FORM", orderTitle: "अपना Order भेजें", orderNote: "⚠️ Payment पहले Pending रहेगा। Admin Verify करने के बाद ही आपके Profile में Balance add होगा।", supportButtonText: "💬 Contact Support"
  },
  products: [],
  keys: [],
  orders: []
};

const defaultProducts = [
  ["☠️ DRIP CLIENT",70],["📱 DRIP PROXY APK",70],["🎯 BR MODE FF ROOT",80],["🔥 HG CHEAT APKMOD",75],
  ["⚡ PRIME HOOK APKMOD",80],["⚙️ RAPID CORE ROOT",85],["🔇 SILENT CHEAT NON ROOT",90],["🔇 SILENT CHEAT ROOT",90]
].map(([name,basePrice])=>{
  const multipliers=[["1 Day",1],["7 Days",320/85],["15 Days",600/85],["30 Days",940/85]];
  return {id:crypto.randomUUID(),name,description:"Premium digital product",image:"",stock:0,
    plans:multipliers.map(([n,m],i)=>({id:"p"+i+"-"+name.replace(/\\W+/g,"").slice(0,8),name:n,price:Math.max(5,Math.round(basePrice*m/5)*5)})),
    price:basePrice};
});

function normalize(raw) {
  const d = raw && typeof raw === "object" ? raw : {};
  return {
    settings: { ...initial.settings, ...(d.settings || {}) },
    products: Array.isArray(d.products) && d.products.length ? d.products : defaultProducts,
    keys: Array.isArray(d.keys) ? d.keys : [],
    orders: Array.isArray(d.orders) ? d.orders : []
  };
}

function validToken(token) {
  const expected = String(process.env.ADMIN_TOKEN || "").trim();
  return Boolean(expected && typeof token === "string" && token.trim() === expected);
}

export default async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: cors });
  }

  try {
    const store = getStore({ name: "ashok-store", consistency: "strong" });
    const raw = await store.get("data", { type: "json" });
    const data = normalize(raw);
    if (!raw || !Array.isArray(raw.products) || raw.products.length === 0) {
      await store.setJSON("data", data);
    }

    // One-time migration for the older branding used by the previous site.
    if (/^ASHOK FF painl Shop$/i.test(String(data.settings.storeName||"")) || /ASHOK FF painl Shop/i.test(String(data.settings.storeName||""))) {
      data.settings.storeName = "ASHOK FF painl Shop";
      data.settings.heroTitle = "ASHOK FF painl Shop";
      data.settings.footerText = "All Rights Reserved";
      await store.setJSON("data", data);
    }

    if (request.method === "GET") {
      const url = new URL(request.url);
      if (url.searchParams.get("admin") === "1") {
        return out(401, { error: "Use the admin POST login." });
      }
      const products = data.products.map(({ privateFile, ...p }) => ({
        ...p,
        available: data.keys.some(k => String(k.productId)===String(p.id) && !k.used)
      }));
      return out(200, { settings: data.settings, products });
    }

    if (request.method !== "POST") return out(405, { error: "Method Not Allowed" });

    let body;
    try {
      body = await request.json();
    } catch {
      return out(400, { error: "Invalid JSON" });
    }

    // Token is sent in JSON instead of an HTTP header. This avoids browser
    // RequestInit header encoding errors when a password field is mishandled.
    if (!validToken(body.token)) {
      return out(401, { error: "Unauthorized" });
    }

    if (body.action === "admin") return out(200, data);

    if (body.action === "save") {
      data.settings = { ...data.settings, ...(body.settings || {}) };
      if (Array.isArray(body.products)) data.products = body.products;
      await store.setJSON("data", data);
      return out(200, { ok: true });
    }

    if (body.action === "addKey") {
      if (!body.productId || !body.key) {
        return out(400, { error: "productId and key are required" });
      }
      data.keys.push({
        id: crypto.randomUUID(),
        productId: String(body.productId),
        key: String(body.key),
        fileUrl: String(body.fileUrl || ""),
        used: false,
        createdAt: new Date().toISOString()
      });
      await store.setJSON("data", data);
      return out(200, { ok: true });
    }

    return out(400, { error: "Unsupported action" });
  } catch (e) {
    console.error(e);
    return out(500, { error: "Server error", detail: String(e?.message || e) });
  }
};
