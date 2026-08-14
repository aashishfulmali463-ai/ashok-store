
import { getStore } from "@netlify/blobs";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};

const out = (status, body) => new Response(JSON.stringify(body), {
  status, headers: {...cors, "Content-Type":"application/json","Cache-Control":"no-store"}
});

const defaultProducts = [
  ["☠️ DRIP CLIENT",70],["📱 DRIP PROXY APK",70],["🎯 BR MODE FF ROOT",80],["🔥 HG CHEAT APKMOD",75],
  ["⚡ PRIME HOOK APKMOD",80],["⚙️ RAPID CORE ROOT",85],["🔇 SILENT CHEAT NON ROOT",90],["🔇 SILENT CHEAT ROOT",90]
].map(([name,basePrice])=>{
  const mult=[["1 Day",1],["7 Days",320/85],["15 Days",600/85],["30 Days",940/85]];
  return {id:crypto.randomUUID(),name,description:"Premium digital product",image:"",videoUrl:"",apkUrl:"",stock:0,
    plans:mult.map(([n,m],i)=>({id:"p"+i+"-"+name.replace(/\\W+/g,"").slice(0,8),name:n,price:Math.max(5,Math.round(basePrice*m/5)*5)})),
    price:basePrice};
});

const getData = async () => {
  const store = getStore({name:"ashok-store", consistency:"strong"});
  const raw = await store.get("data", {type:"json"});
  const d = raw && typeof raw === "object" ? raw : {};
  d.settings = {...(d.settings||{})};
  const hadProducts = Array.isArray(d.products) && d.products.length > 0;
  d.products = hadProducts ? d.products : defaultProducts;
  d.keys = Array.isArray(d.keys) ? d.keys : [];
  if(!hadProducts) await store.setJSON("data",d);
  d.orders = Array.isArray(d.orders) ? d.orders : [];
  d.users = Array.isArray(d.users) ? d.users : [];
  d.payments = Array.isArray(d.payments) ? d.payments : [];
  d.promos = Array.isArray(d.promos) ? d.promos : [];
  d.sessions = Array.isArray(d.sessions) ? d.sessions : [];
  return {store,d};
};

async function hash(value){
  const b = new TextEncoder().encode(String(value));
  const h = await crypto.subtle.digest("SHA-256", b);
  return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
function cleanUser(u){
  const {passwordHash, ...safe} = u;
  return safe;
}
function adminOk(token){
  const expected=String(process.env.ADMIN_TOKEN||"").trim();
  return Boolean(expected && typeof token==="string" && token.trim()===expected);
}
function userOk(d, token){
  const s=d.sessions.find(x=>x.token===token && new Date(x.expiresAt)>new Date());
  return s ? d.users.find(u=>u.id===s.userId) : null;
}
async function save(store,d){ await store.setJSON("data",d); }

export default async (request)=>{
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers:cors});
  try{
    const {store,d}=await getData();
    let b={}; try{b=await request.json()}catch{}
    const action=b.action;

    if(action==="register"){
      const username=String(b.username||"").trim();
      const password=String(b.password||"");
      if(username.length<3 || password.length<6) return out(400,{error:"Username 3+ chars and password 6+ chars required"});
      if(d.users.some(u=>u.username.toLowerCase()===username.toLowerCase())) return out(409,{error:"Username already exists"});
      const user={id:crypto.randomUUID(),username,passwordHash:await hash(password),balance:0,totalAdded:0,totalUsed:0,createdAt:new Date().toISOString()};
      d.users.push(user);
      const token=crypto.randomUUID()+crypto.randomUUID();
      d.sessions.push({token,userId:user.id,expiresAt:new Date(Date.now()+1000*60*60*24*7).toISOString()});
      await save(store,d);
      return out(200,{token,user:cleanUser(user)});
    }

    if(action==="login"){
      const username=String(b.username||"").trim();
      const passwordHash=await hash(String(b.password||""));
      const user=d.users.find(u=>u.username.toLowerCase()===username.toLowerCase() && u.passwordHash===passwordHash);
      if(!user) return out(401,{error:"Invalid login"});
      const token=crypto.randomUUID()+crypto.randomUUID();
      d.sessions.push({token,userId:user.id,expiresAt:new Date(Date.now()+1000*60*60*24*7).toISOString()});
      await save(store,d);
      return out(200,{token,user:cleanUser(user)});
    }

    const user=userOk(d,b.token);
    if(action==="me"){
      if(!user) return out(401,{error:"Login required"});
      const payments=d.payments.filter(p=>p.userId===user.id).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
      const orders=d.orders.filter(o=>o.userId===user.id).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
      return out(200,{user:cleanUser(user),payments,orders});
    }
    if(action==="logout"){
      d.sessions=d.sessions.filter(s=>s.token!==b.token); await save(store,d);
      return out(200,{ok:true});
    }

    if(action==="submitPayment"){
      if(!user) return out(401,{error:"Login required"});
      const amount=Number(b.amount);
      if(!(amount>0)) return out(400,{error:"Invalid amount"});
      const payment={id:crypto.randomUUID(),userId:user.id,username:user.username,amount,utr:String(b.utr||"").trim(),note:String(b.note||""),status:"pending",createdAt:new Date().toISOString()};
      if(!payment.utr) return out(400,{error:"UTR required"});
      d.payments.push(payment); await save(store,d);
      return out(200,{ok:true,payment});
    }

    if(action==="purchase"){
      if(!user) return out(401,{error:"Login required"});
      const productId=String(b.productId||"");
      const planId=String(b.planId||"");
      const product=d.products.find(p=>String(p.id)===productId);
      if(!product) return out(404,{error:"Product not found"});
      const plans=Array.isArray(product.plans)&&product.plans.length?product.plans:[{id:"default",name:"Standard",price:Number(product.price||0)}];
      const plan=plans.find(x=>String(x.id)===planId) || plans.find(x=>String(x.name)===String(b.planName||""));
      if(!plan) return out(404,{error:"Plan not found"});
      const amount=Number(plan.price);
      if(!(amount>0)) return out(400,{error:"Invalid product price"});
      if(Number(user.balance)<amount){
        return out(402,{error:"INSUFFICIENT_BALANCE",balance:Number(user.balance),required:amount,need:Math.max(0,amount-Number(user.balance))});
      }

      // Reserve one unused key for this product/plan. If no key exists, do not charge.
      const keyIndex=d.keys.findIndex(k =>
        String(k.productId)===productId &&
        !k.used &&
        (!k.planId || String(k.planId)===String(plan.id))
      );
      if(keyIndex<0){
        return out(409,{error:"OUT_OF_STOCK",message:"Is plan ki key/file abhi available nahi hai."});
      }

      user.balance=Number((Number(user.balance)-amount).toFixed(2));
      user.totalUsed=Number((Number(user.totalUsed||0)+amount).toFixed(2));
      const key=d.keys[keyIndex];
      key.used=true;
      key.usedBy=user.id;
      key.usedAt=new Date().toISOString();

      const order={
        id:crypto.randomUUID(),userId:user.id,username:user.username,
        productId,productName:String(product.name||""),planId:String(plan.id||""),
        planName:String(plan.name||""),amount,status:"paid",deliveryStatus:"delivered",
        createdAt:new Date().toISOString(),keyId:key.id
      };
      d.orders.push(order);
      await save(store,d);
      return out(200,{
        ok:true,balance:user.balance,order,
        delivery:{key:String(key.key||""),fileUrl:String(key.fileUrl||""),productName:product.name,planName:plan.name}
      });
    }

    if(action==="admin"){
      if(!adminOk(b.adminToken)) return out(401,{error:"Unauthorized"});
      return out(200,{settings:d.settings,products:d.products,keys:d.keys,orders:d.orders,users:d.users.map(cleanUser),payments:d.payments,promos:d.promos});
    }

    if(action==="adminSave"){
      if(!adminOk(b.adminToken)) return out(401,{error:"Unauthorized"});
      if(b.settings && typeof b.settings==="object") d.settings={...d.settings,...b.settings};
      if(Array.isArray(b.products)) d.products=b.products;
      if(Array.isArray(b.keys)) d.keys=b.keys;
      await save(store,d);
      return out(200,{ok:true});
    }

    if(action==="adminDeleteProduct"){
      if(!adminOk(b.adminToken)) return out(401,{error:"Unauthorized"});
      d.products=d.products.filter(p=>String(p.id)!==String(b.productId));
      await save(store,d); return out(200,{ok:true});
    }

    if(action==="adminDeleteKey"){
      if(!adminOk(b.adminToken)) return out(401,{error:"Unauthorized"});
      d.keys=d.keys.filter(k=>String(k.id)!==String(b.keyId));
      await save(store,d); return out(200,{ok:true});
    }

    if(action==="adminTogglePromo"){
      if(!adminOk(b.adminToken)) return out(401,{error:"Unauthorized"});
      const p=d.promos.find(x=>String(x.id)===String(b.promoId));
      if(!p) return out(404,{error:"Promo not found"});
      p.active=Boolean(b.active);
      await save(store,d); return out(200,{ok:true});
    }

    if(action==="adminVerifyPayment"){
      if(!adminOk(b.adminToken)) return out(401,{error:"Unauthorized"});
      const p=d.payments.find(x=>x.id===b.paymentId);
      if(!p) return out(404,{error:"Payment not found"});
      if(p.status==="verified") return out(200,{ok:true});
      if(b.status!=="verified" && b.status!=="rejected") return out(400,{error:"Invalid status"});
      p.status=b.status; p.verifiedAt=new Date().toISOString();
      if(b.status==="verified"){
        const u=d.users.find(x=>x.id===p.userId);
        if(!u) return out(404,{error:"User not found"});
        u.balance=Number((Number(u.balance||0)+Number(p.amount)).toFixed(2));
        u.totalAdded=Number((Number(u.totalAdded||0)+Number(p.amount)).toFixed(2));
      }
      await save(store,d); return out(200,{ok:true});
    }

    if(action==="adminAdjustBalance"){
      if(!adminOk(b.adminToken)) return out(401,{error:"Unauthorized"});
      const u=d.users.find(x=>x.id===b.userId); const amount=Number(b.amount);
      if(!u || !Number.isFinite(amount)) return out(400,{error:"Invalid user/amount"});
      u.balance=Number((Number(u.balance||0)+amount).toFixed(2));
      if(amount>0) u.totalAdded=Number((Number(u.totalAdded||0)+amount).toFixed(2));
      await save(store,d); return out(200,{ok:true,user:cleanUser(u)});
    }

    if(action==="adminPromo"){
      if(!adminOk(b.adminToken)) return out(401,{error:"Unauthorized"});
      const code=String(b.code||"").trim().toUpperCase();
      const amount=Number(b.amount), maxUses=Number(b.maxUses||1);
      if(!code || !(amount>0)) return out(400,{error:"Code and amount required"});
      const promo={id:crypto.randomUUID(),code,amount,maxUses:Math.max(1,maxUses),usedBy:[],active:true,expiresAt:b.expiresAt||null,createdAt:new Date().toISOString()};
      d.promos.push(promo); await save(store,d); return out(200,{ok:true,promo});
    }

    if(action==="applyPromo"){
      if(!user) return out(401,{error:"Login required"});
      const code=String(b.code||"").trim().toUpperCase();
      const p=d.promos.find(x=>x.code===code && x.active);
      if(!p) return out(404,{error:"Invalid promo code"});
      if(p.expiresAt && new Date(p.expiresAt)<new Date()) return out(400,{error:"Promo expired"});
      if((p.usedBy||[]).includes(user.id)) return out(400,{error:"Promo already used"});
      if((p.usedBy||[]).length>=Number(p.maxUses)) return out(400,{error:"Promo usage limit reached"});
      user.balance=Number((Number(user.balance||0)+Number(p.amount)).toFixed(2));
      user.totalAdded=Number((Number(user.totalAdded||0)+Number(p.amount)).toFixed(2));
      p.usedBy=[...(p.usedBy||[]),user.id];
      await save(store,d); return out(200,{ok:true,amount:p.amount,balance:user.balance});
    }

    return out(400,{error:"Unsupported action"});
  }catch(e){
    console.error(e); return out(500,{error:"Server error",detail:String(e?.message||e)});
  }
};
