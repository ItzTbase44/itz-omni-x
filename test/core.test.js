import test from "node:test";
import assert from "node:assert/strict";
import {telegram} from "../src/core/telegram.js";
import {greeting} from "../src/core/i18n.js";
import {registry} from "../src/core/plugins.js";
test("Telegram adapter",async()=>{assert.equal(await telegram("test","getMe",{},async()=>Response.json({ok:true,result:42})),42);await assert.rejects(()=>telegram("test","getMe",{},async()=>Response.json({ok:false})));});
test("language fallback",()=>{assert.equal(greeting("xx"),greeting("en"));assert.notEqual(greeting("bn"),greeting("en"));});
test("plugin registry",async()=>{const r=registry();r.register("demo",x=>x+1);assert.equal(await r.invoke("demo",1),2);assert.throws(()=>r.register("demo",()=>0));});
