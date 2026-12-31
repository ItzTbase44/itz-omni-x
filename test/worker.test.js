import test from "node:test";
import assert from "node:assert/strict";
import worker,{authorized,command} from "../src/worker.js";
test("health",async()=>{const r=await worker.fetch(new Request("https://example.com/healthz"),{});assert.equal(r.status,200);assert.equal(await r.text(),"OK");});
test("webhook rejects missing secret",async()=>{const r=await worker.fetch(new Request("https://example.com/telegram",{method:"POST"}),{});assert.equal(r.status,401);});
test("secret validation",()=>{const secret="a".repeat(32);assert.equal(authorized(new Request("https://example.com",{headers:{"X-Telegram-Bot-Api-Secret-Token":secret}}),secret),true);});
test("command parsing",()=>{assert.equal(command("/start@OmniBot abc"),"/start");assert.equal(command(null),"");});
