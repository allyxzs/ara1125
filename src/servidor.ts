
import {createServer} from "node:http";
import {demo,planRoutine} from "./core.ts"; import {PAGINA} from "./pagina.ts"; import {grafico} from "./grafico.ts";
export const PORTA=11250;
const json=(res:any,code:number,obj:any)=>{res.writeHead(code,{"Content-Type":"application/json; charset=utf-8"});res.end(JSON.stringify(obj));};
export function servidor(){return createServer((req,res)=>{const u=new URL(req.url||"/","http://127.0.0.1");
 if(u.pathname==="/"){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(PAGINA);}
 else if(u.pathname==="/assets/grafico.svg"){res.writeHead(200,{"Content-Type":"image/svg+xml"});res.end(grafico());}
 else if(u.pathname==="/api/health")json(res,200,{ok:true,agente:"ara1125",porta:PORTA});
 else if(u.pathname==="/api/demo")json(res,200,demo(u.searchParams.get("lang")||"en"));
 else if(u.pathname==="/api/plan"&&req.method==="POST"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{try{json(res,200,planRoutine(JSON.parse(b)));}catch(e:any){json(res,400,{error:String(e.message||e)});}});}
 else json(res,404,{error:"not found"});});}
