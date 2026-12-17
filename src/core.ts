
export interface RoutineInput{inhale:number;hold:number;exhale:number;cycles:number;sessionsPerDay:number;completedDays?:boolean[]}
const r2=(x:number)=>Math.round(x*100)/100;
export function planRoutine(i:RoutineInput){
 for(const [k,v,lo,hi] of [["inhale",i.inhale,1,12],["hold",i.hold,0,12],["exhale",i.exhale,1,12],["cycles",i.cycles,1,60],["sessionsPerDay",i.sessionsPerDay,1,6]] as const)
  if(!Number.isFinite(v)||v<lo||v>hi) throw new Error(k+" out of range "+lo+"-"+hi);
 const cycleSeconds=i.inhale+i.hold+i.exhale;
 const sessionMinutes=r2(cycleSeconds*i.cycles/60);
 const done=(i.completedDays||[]).filter(Boolean).length, total=(i.completedDays||[]).length;
 let streak=0; for(let k=(i.completedDays||[]).length-1;k>=0;k--){if((i.completedDays||[])[k])streak++;else break;}
 const bpm=r2(60/cycleSeconds);
 return {pattern:`${i.inhale}-${i.hold}-${i.exhale}`,cycleSeconds,sessionMinutes,dailyMinutes:r2(sessionMinutes*i.sessionsPerDay),
  weeklyMinutes:r2(sessionMinutes*i.sessionsPerDay*7),breathsPerMinute:bpm,breathsPerDay:i.cycles*i.sessionsPerDay,
  pace:bpm<=5?"slow":bpm<=8?"calm":"brisk",adherencePct:total?r2(done/total*100):null,currentStreakDays:streak,
  cues:[{phase:"inhale",seconds:i.inhale},{phase:"hold",seconds:i.hold},{phase:"exhale",seconds:i.exhale}].filter(c=>c.seconds>0),
  tip:i.exhale>=i.inhale?"longer-exhale":"consider-longer-exhale"};
}
export const DEMO_INPUT:RoutineInput={inhale:4,hold:2,exhale:6,cycles:10,sessionsPerDay:2,completedDays:[true,true,false,true,true,true,false]};
export function demo(lang="en"){const p=planRoutine(DEMO_INPUT);
 const head={en:"5.0 breaths/min · 2 min/session",pt:"5,0 respirações/min · 2 min/sessão",es:"5,0 respiraciones/min · 2 min/sesión"}[lang]||"5.0 breaths/min";
 return {agente:"ara1125",referencia:"2026-12-17",ficticio:true,headline:head,...p};}
