import { getStore } from "@netlify/blobs";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};

const response=(statusCode,body)=>({statusCode,headers:{...cors,"Content-Type":"application/json"},body:JSON.stringify(body)});
const isAdmin=(event)=>process.env.ADMIN_TOKEN && (event.headers.authorization||"").replace(/^Bearer\s+/i,"")===process.env.ADMIN_TOKEN;

export default async (event)=>{
  if(event.httpMethod==="OPTIONS") return {statusCode:204,headers:cors};
  const store=getStore({name:"ashok-store",consistency:"strong"});
  const data=(await store.get("data",{type:"json"}))||{settings:{},products:[],keys:[],orders:[]};

  if(event.httpMethod==="POST"){
    let b; try{b=JSON.parse(event.body||"{}")}catch{return response(400,{error:"Invalid JSON"})}
    const order={
      id:crypto.randomUUID(), name:b.name||"", email:b.email||"",
      productId:b.productId||"", utr:b.utr||"", status:"pending",
      createdAt:new Date().toISOString()
    };
    data.orders.push(order);
    await store.setJSON("data",data);
    return response(200,{ok:true,orderId:order.id,status:"pending"});
  }

  if(event.httpMethod==="GET" && isAdmin(event)) return response(200,{orders:data.orders});
  return response(401,{error:"Unauthorized"});
};
