
import {test} from "node:test"; import assert from "node:assert"; import {readFileSync} from "node:fs";
import {PAGINA} from "../src/pagina.ts";
test("trilingual dictionaries equal keys",()=>{const m=PAGINA.match(/const I18N=(\{.*?\});let lang/s);assert.ok(m);
 const d=JSON.parse(m[1]);const ks=Object.keys(d.en).sort();
 assert.deepEqual(Object.keys(d.pt).sort(),ks);assert.deepEqual(Object.keys(d.es).sort(),ks);
 assert.ok(PAGINA.includes('data-lang="en"')&&PAGINA.includes('data-lang="pt"')&&PAGINA.includes('data-lang="es"'));
 assert.ok(PAGINA.includes("localStorage")&&PAGINA.includes("ara1125-lang"));
 assert.ok(d.en.disclaimer.includes("chest pain")&&d.pt.disclaimer.includes("dor no peito")&&d.es.disclaimer.includes("dolor en el pecho"));});
test("readmes linked",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){const s=readFileSync(new URL("../"+f,import.meta.url),"utf-8");
 assert.ok(s.includes("README.pt-BR.md")&&s.includes("README.es.md")&&s.includes("assets/demo.gif"));}});
