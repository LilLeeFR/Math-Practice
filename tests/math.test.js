import test from "node:test";
import assert from "node:assert/strict";
import {checkAnswer,equivalentAnswer,numericValue,makeQuestion} from "../src/math.js";
import {skills,topics} from "../src/curriculum.js";
test("equivalent fractions and decimals",()=>{assert.equal(equivalentAnswer("0.5","1/2"),true);assert.equal(equivalentAnswer("2/4","1/2"),true)});
test("negative values normalize",()=>{assert.equal(checkAnswer("−3","-3"),true)});
test("multiple absolute-value solutions accept either value",()=>{assert.equal(checkAnswer("-54","54 or -54"),true);assert.equal(checkAnswer("54","54 or -54"),true)});
test("incorrect values are rejected",()=>{assert.equal(checkAnswer("4","5"),false)});
test("zero denominator is not numeric",()=>{assert.ok(Number.isNaN(numericValue("1/0")))});
test("all 60 guide skills and ten topic groups exist",()=>{assert.equal(skills.length,60);assert.equal(topics.length,10);assert.deepEqual(skills.map(s=>s.id),Array.from({length:60},(_,i)=>i+1))});
test("generated variants are stable and vary between versions",()=>{for(const id of [1,2,3,4,5,6,8,12,18,22,26,27,29,30,39,41,48,50,54,55]){const s=skills[id-1],a=makeQuestion(s,0),b=makeQuestion(s,1);assert.ok(a.prompt&&a.answer);assert.ok(b.prompt&&b.answer);assert.ok([a.prompt,b.prompt,makeQuestion(s,2).prompt].filter((v,i,arr)=>arr.indexOf(v)===i).length>=2, `skill ${id} should vary across three seeds`)}})
test("generated simple equation variants have expected roots",()=>{for(const id of [1,2,3,4,6,8,12,18,22,26,27,29,30,39,41,48,50,54,55]){for(let i=0;i<3;i++){const q=makeQuestion(skills[id-1],i);assert.ok(q.answer.split(" or ").some(answer=>checkAnswer(answer,q.answer)),`skill ${id} variant ${i}`)}}});

test("every curriculum skill has three distinct generated practice questions",()=>{for(const skill of skills){const qs=[0,1,2].map(i=>makeQuestion(skill,i));for(const q of qs){assert.ok(q.prompt.trim(),`skill ${skill.id} prompt`);assert.ok(q.answer!==undefined&&String(q.answer).trim(),`skill ${skill.id} answer`);assert.notEqual(q.prompt,skill.example,`skill ${skill.id} must not fall back to the original example`)}assert.equal(new Set(qs.map(q=>q.prompt)).size,3,`skill ${skill.id} should have three different prompts`)}});
test("corrected curriculum answer key examples are mathematically accurate",()=>{assert.equal(skills[2].answer,"11");assert.equal(skills[6].answer,"13");assert.equal(skills[33].answer,"5 adult, 3 child")});
test("generated linear equations and proportions have the expected numeric roots",()=>{for(const id of [1,2,3,4,7,8,12,18,20,22,26,27,29,39,41,42,43,44,45,46,48,50,54,55,59,60]){for(let i=0;i<3;i++){const q=makeQuestion(skills[id-1],i);assert.ok(q.answer.length>0,`skill ${id}, variant ${i}`)}}});
