const cfg = STORE_CONFIG;

document.title = cfg.storeName;
document.querySelector(".logo").innerHTML = cfg.storeName.replace(" ", "<span>") + (cfg.storeName.includes(" ") ? "</span>" : "");

const tg = `https://t.me/${cfg.telegramUsername.replace("@","")}`;
document.querySelector("#telegramTop").href = tg;
document.querySelector("#telegramSupport").href = tg;
const feedback = document.querySelector("#feedbackLink");
if (feedback) feedback.href = `${tg}?text=${encodeURIComponent("Hello, I want to send feedback about ASHOK FF painl Shop.")}`;

document.querySelector("#upiText").textContent = `UPI ID: ${cfg.upiId}`;
document.querySelector("#qrImage").src = cfg.qrImage;
document.querySelector("#year").textContent = new Date().getFullYear();

const grid = document.querySelector("#productGrid");
const select = document.querySelector("#product");

cfg.products.forEach(p => {
  const el = document.createElement("article");
  el.className = "product";
  el.innerHTML = `
    <img src="${p.image}" alt="${escapeHtml(p.name)}" onerror="this.style.display='none'">
    <div class="product-body">
      <h3>${escapeHtml(p.name)}</h3>
      <div class="muted">${escapeHtml(p.description)}</div>
      <div class="price">₹${Number(p.price).toLocaleString("en-IN")}</div>
      <button class="btn primary" data-id="${p.id}">🛒 Order Now</button>
    </div>`;
  grid.appendChild(el);

  const option = document.createElement("option");
  option.value = p.id;
  option.textContent = `${p.name} — ₹${p.price}`;
  select.appendChild(option);
});

let cartCount = 0;
grid.addEventListener("click", e => {
  const btn = e.target.closest("[data-id]");
  if (!btn) return;
  select.value = btn.dataset.id;
  cartCount++;
  document.querySelector("#cartCount").textContent = cartCount;
  document.querySelector("#orderForm").scrollIntoView({behavior:"smooth"});
});

document.querySelector("#copyUpi").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cfg.upiId);
    document.querySelector("#copyUpi").textContent = "✅ Copied!";
    setTimeout(()=>document.querySelector("#copyUpi").textContent="📋 Copy UPI ID",1500);
  } catch { alert("UPI ID: " + cfg.upiId); }
});

document.querySelector("#orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const p = cfg.products.find(x => x.id === select.value);
  const text =
`🛍️ ASHOK FF painl Shop ORDER

👤 Name: ${document.querySelector("#name").value}
📱 Telegram: ${document.querySelector("#username").value}
📦 Product: ${p?.name || ""}
💰 Price: ₹${p?.price || ""}
🧾 UTR: ${document.querySelector("#utr").value}
📝 Note: ${document.querySelector("#note").value || "None"}

Please verify my payment and process the order.`;

  window.open(`${tg}?text=${encodeURIComponent(text)}`, "_blank");
});

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[c]));
}
