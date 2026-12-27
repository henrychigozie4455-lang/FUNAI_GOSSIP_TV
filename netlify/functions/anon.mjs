import { getStore } from "@netlify/blobs";
export default async (req) => {
 const store=getStore("anon");
 if(req.method==="POST"){const b=await req.json();const msg=String(b.message||"").trim().slice(0,1000);if(!msg)return Response.json({error:"empty"},{status:400});await store.setJSON(Date.now()+"-"+Math.random().toString(36).slice(2),{message:msg,createdAt:new Date().toISOString()});return Response.json({ok:true});}
 if(req.headers.get("x-owner-key")!=="funai-owner"&&req.headers.get("x-owner-key")!=="T07kj1SVl0zy8j3SRvrw0BQc")return Response.json({error:"unauthorized"},{status:401});
 const {blobs}=await store.list();const messages=[];for(const b of blobs.slice(-200)){const v=await store.get(b.key,{type:"json"});if(v)messages.push(v);}
 messages.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));return Response.json({messages});
};
export const config={path:"/api/anon"};
