
import {test} from "node:test"; import assert from "node:assert";
import {planRoutine,demo} from "../src/core.ts"; import {grafico} from "../src/grafico.ts";
test("plan math",()=>{const p=planRoutine({inhale:4,hold:2,exhale:6,cycles:10,sessionsPerDay:2,completedDays:[true,true,false,true]});
 assert.equal(p.cycleSeconds,12);assert.equal(p.breathsPerMinute,5);assert.equal(p.sessionMinutes,2);assert.equal(p.weeklyMinutes,28);assert.equal(p.adherencePct,75);assert.equal(p.currentStreakDays,1);});
test("validation",()=>{assert.throws(()=>planRoutine({inhale:0,hold:0,exhale:4,cycles:5,sessionsPerDay:1}));assert.throws(()=>planRoutine({inhale:4,hold:0,exhale:4,cycles:99,sessionsPerDay:1}));});
test("demo deterministic + chart",()=>{assert.deepEqual(demo(),demo());assert.ok(grafico().includes("4-2-6"));assert.equal(demo("pt").headline.includes("respira"),true);});
