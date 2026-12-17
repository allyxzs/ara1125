
import {planRoutine,DEMO_INPUT} from "./core.ts";
export function grafico():string{const p=planRoutine(DEMO_INPUT);
 const bars=p.cues.map((c,i)=>{const h=c.seconds*22;return `<rect x="${90+i*150}" y="${300-h}" width="86" height="${h}" rx="10" fill="${["#22d3ee","#e0f2fe","#0ea5e9"][i]}"/><text x="${133+i*150}" y="330" text-anchor="middle" fill="#e2e8f0" font-family="sans-serif" font-size="17">${c.phase} ${c.seconds}s</text>`}).join("");
 return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="370" viewBox="0 0 640 370"><rect width="640" height="370" rx="20" fill="#04141c"/><text x="36" y="48" fill="#f1f5f9" font-family="sans-serif" font-size="24" font-weight="bold">ARA 1125 · ${p.pattern} · ${p.breathsPerMinute}/min</text>${bars}</svg>
`;}
