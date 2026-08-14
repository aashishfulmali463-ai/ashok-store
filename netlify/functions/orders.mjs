import { getStore } from "@netlify/blobs";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};

function out(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" }
  });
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
    const data = raw && typeof raw === "object"
      ? raw
      : { settings: {}, products: [], keys: [], orders: [] };

    data.orders = Array.isArray(data.orders) ? data.orders : [];

    let body = {};
    if (request.method === "POST") {
      try { body = await request.json(); } catch {}
    }

    if (!validToken(body.token)) {
      return out(401, { error: "Unauthorized" });
    }

    if (request.method === "GET") {
      return out(200, { orders: data.orders });
    }

    if (request.method === "POST") {
      const order = {
        id: crypto.randomUUID(),
        name: body.name || "",
        email: body.email || "",
        productId: body.productId || "",
        utr: body.utr || "",
        status: "pending",
        createdAt: new Date().toISOString()
      };
      data.orders.push(order);
      await store.setJSON("data", data);
      return out(200, { ok: true, orderId: order.id, status: "pending" });
    }

    return out(405, { error: "Method Not Allowed" });
  } catch (e) {
    console.error(e);
    return out(500, { error: "Server error", detail: String(e?.message || e) });
  }
};
