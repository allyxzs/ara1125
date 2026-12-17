
import {test} from "node:test"; import assert from "node:assert";
import {servidor} from "../src/servidor.ts";
test("api",async()=>{const s=servidor();await new Promise<void>(r=>s.listen(0,"127.0.0.1",r));
 const port=(s.address() as any).port;const base=`http://127.0.0.1:${port}`;
 const h=await (await fetch(base+"/api/health")).json();assert.deepEqual(h,{ok:true,agente:"ara1125",porta:11250});
 const d=await (await fetch(base+"/api/demo?lang=es")).json();assert.equal(d.pattern,"4-2-6");
 const p=await (await fetch(base+"/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({inhale:3,hold:0,exhale:3,cycles:10,sessionsPerDay:1})})).json();
 assert.equal(p.breathsPerMinute,10);const page=await (await fetch(base+"/")).text();assert.ok(page.includes("circle"));
 s.close();});
