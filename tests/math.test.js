import test from "node:test";
import assert from "node:assert/strict";
import {checkAnswer,equivalentAnswer,numericValue} from "../src/math.js";
test("equivalent fractions and decimals",()=>{assert.equal(equivalentAnswer("0.5","1/2"),true);assert.equal(equivalentAnswer("2/4","1/2"),true)});
test("negative values normalize",()=>{assert.equal(checkAnswer("−3","-3"),true)});
test("multiple absolute-value solutions accept either value",()=>{assert.equal(checkAnswer("-54","54 or -54"),true);assert.equal(checkAnswer("54","54 or -54"),true)});
test("incorrect values are rejected",()=>{assert.equal(checkAnswer("4","5"),false)});
test("zero denominator is not numeric",()=>{assert.ok(Number.isNaN(numericValue("1/0")))});
