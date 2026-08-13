import { getStore, setStore } from "@netlify/blobs";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS"
};

const json = (statusCode, body) => ({
  statusCode,
  headers: { ...cors, "Content-Type": "application/json" },
  body: JSON.stringify(body)
});

function auth(event) {
  const expected = process.env.ADMIN_TOKEN;
  const got = (event.headers.authorization || "").replace(/^Bearer\s+/i, "");
  return !!expected && got === expected;
}

const initial = {
  settings: { storeName: "ASHOK STORE", profileName: "Store Admin" },
  products: [],
  keys: [],
  orders: []
};

export default async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: cors };
  const store = getStore({ name: "ashok-store", consistency: "strong" });
  let data = (await store.get("data", { type: "json" })) || initial;

  if (event.httpMethod === "GET") {
    return json(200, {
      settings: data.settings,
      products: data.products.map(({privateFile, ...p}) => p)
    });
  }

  if (!auth(event)) return json(401, { error: "Unauthorized" });

  let body = {};
  try { body = JSON.parse(event.body || "{}"); } catch { return json(400, {error:"Invalid JSON"}); }

  if (event.httpMethod === "POST" && body.action === "save") {
    data.settings = body.settings || data.settings;
    data.products = Array.isArray(body.products) ? body.products : data.products;
    await store.setJSON("data", data);
    return json(200, { ok: true });
  }

  if (event.httpMethod === "POST" && body.action === "addKey") {
    data.keys.push({
      id: crypto.randomUUID(),
      productId: body.productId,
      key: body.key,
      fileUrl: body.fileUrl || "",
      used: false,
      createdAt: new Date().toISOString()
    });
    await store.setJSON("data", data);
    return json(200, { ok: true });
  }

  if (event.httpMethod === "GET" && body.admin) {
    return json(200, { settings:data.settings, products:data.products, keys:data.keys, orders:data.orders });
  }

  return json(400, {error:"Unsupported request"});
};
