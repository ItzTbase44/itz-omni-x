import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
const secret="a".repeat(32);
function req(text,id=2){return new Request("https://example.com/telegram",{method:"POST",headers:{"X-Telegram-Bot-Api-Secret-Token":secret},body:JSON.stringify({message:{chat:{id,type:"private"},from:{id},text}})});}
test("non-owner cannot invoke AI or status",async()=>{const env={WEBHOOK_SECRET:secret,BOT_TOKEN:"test",OWNER_ID:"1",AI:{run(){throw new Error("must not run");}}};assert.equal((await worker.fetch(req("/ai hello"),env)).status,200);assert.equal((await worker.fetch(req("/status"),env)).status,200);});
test("invalid JSON rejected",async()=>{const r=await worker.fetch(new Request("https://example.com/telegram",{method:"POST",headers:{"X-Telegram-Bot-Api-Secret-Token":secret},body:"{"}),{WEBHOOK_SECRET:secret,BOT_TOKEN:"test"});assert.equal(r.status,400);});
