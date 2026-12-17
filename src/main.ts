
import {readFileSync,writeFileSync} from "node:fs";
import {demo,planRoutine} from "./core.ts"; import {grafico} from "./grafico.ts"; import {servidor,PORTA} from "./servidor.ts";
const [cmd,arg]=process.argv.slice(2);
const lang=(process.argv.find(x=>x.startsWith("--lang="))||"--lang=en").slice(7);
if(cmd==="--version"||cmd==="version")console.log("ara1125 1.0.0");
else if(cmd==="demo"){const d=demo(lang);console.log(`ARA 1125 Breathing Companion — demo (2026-12-17)\nPattern ${d.pattern} · ${d.breathsPerMinute} breaths/min · session ${d.sessionMinutes} min · daily ${d.dailyMinutes} min · weekly ${d.weeklyMinutes} min\nAdherence ${d.adherencePct}% · streak ${d.currentStreakDays} days · pace ${d.pace}`);}
else if(cmd==="plan"){const i=JSON.parse(readFileSync(arg,"utf-8"));console.log(JSON.stringify(planRoutine(i),null,2));}
else if(cmd==="grafico"){if(arg)writeFileSync(arg,grafico());else process.stdout.write(grafico());}
else if(cmd==="serve"){servidor().listen(PORTA,"127.0.0.1",()=>console.log(`ARA 1125 at http://127.0.0.1:${PORTA}/`));}
else{console.log("Usage: ara1125 demo|plan <file.json>|grafico [out.svg]|serve|--version [--lang=en|pt|es]");process.exit(cmd?1:0);}
