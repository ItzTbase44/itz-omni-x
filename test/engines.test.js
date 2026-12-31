import test from "node:test";
import assert from "node:assert/strict";
import {planForward} from "../src/engines/forward.js";
import {isAdmin,welcomeText} from "../src/engines/moderation.js";
import {askAI} from "../src/engines/ai.js";
test("forward respects stop and protection",()=>{const m={chat:{id:1},message_id:2};const r=[{id:"r",source_chat:"1",destination_chat:"3",enabled:1}];assert.equal(planForward(m,r).length,1);assert.equal(planForward(m,r,true).length,0);assert.equal(planForward({...m,has_protected_content:true},r).length,0);});
test("moderation helpers",()=>{assert.equal(isAdmin({status:"member"}),false);assert.equal(isAdmin({status:"creator"}),true);assert.equal(welcomeText("Hi {first_name}",{first_name:"Sam"},{}),"Hi Sam");});
test("AI adapter",async()=>{await assert.rejects(()=>askAI(null,"model","hi"));assert.equal(await askAI({run:async()=>({response:"ok"})},"model","hi"),"ok");});
