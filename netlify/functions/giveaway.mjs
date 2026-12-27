import { getStore } from "@netlify/blobs";
export default async (req) => {
 const store=getStore("giveaway");
 const cfg=await store.get("config",{type:"json"})||{amount:200,slots:10,type:"airtime",open:false};
 const claims=await store.get("claims",{type:"json"})||[];
 if(req.method==="GET")return Response.json({config:cfg,claimed:claims.length,left:Math.max(0,cfg.slots-claims.length)});
 const b=await req.json();
 if(b.action==="config"){if(req.headers.get("x-owner-key")!=="T07kj1SVl0zy8j3SRvrw0BQc")return Response.json({error:"unauthorized"},{status:401});const c={amount:+b.amount||200,slots:+b.slots||10,type:b.type||"airtime",open:true};await store.setJSON("config",c);await store.setJSON("claims",[]);return Response.json({ok:true,config:c});}
 if(!cfg.open)return Response.json({error:"not open"},{status:400});
 if(claims.length>=cfg.slots)return Response.json({error:"full"},{status:400});
 if(claims.find(c=>c.phone===b.phone))return Response.json({error:"already claimed"},{status:400});
 claims.push({name:b.name,phone:b.phone,network:b.network,at:new Date().toISOString()});await store.setJSON("claims",claims);
 return Response.json({ok:true,position:claims.length,left:cfg.slots-claims.length});
};
export const config={path:"/api/giveaway"};
