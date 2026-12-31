import {telegram} from "./core/telegram.js";
import {greeting} from "./core/i18n.js";
import {askAI} from "./engines/ai.js";
import {isAdmin,welcomeText} from "./engines/moderation.js";
export function authorized(request, secret) {
 return typeof secret === "string" && secret.length >= 32 && request.headers.get("X-Telegram-Bot-Api-Secret-Token") === secret;
}
export function command(text) {
 return typeof text === "string" ? text.trim().split(/\s+/)[0].split("@")[0] : "";
}
export default {
 async fetch(request,env){
 const path=new URL(request.url).pathname;
 if(path==="/healthz" && request.method==="GET")return new Response("OK");
 if(path!=="/telegram"||request.method!=="POST")return new Response("Not found",{status:404});
 if(!authorized(request,env.WEBHOOK_SECRET))return new Response("Unauthorized",{status:401});
 if(!env.BOT_TOKEN)return new Response("Not configured",{status:503});
 let update;try{update=await request.json();}catch{return new Response("Invalid JSON",{status:400});}
 const m=update?.message;
 if(!m||!Number.isSafeInteger(m.chat?.id))return new Response("OK");
 const call=(method,payload)=>telegram(env.BOT_TOKEN,method,payload);
 const send=text=>call("sendMessage",{chat_id:m.chat.id,text:String(text).slice(0,4000)});
 const cmd=command(m.text);
 try{
 if(cmd==="/start"||cmd==="/help"){await send(greeting(m.from?.language_code)+"\n/start — Start\n/help — Help\n/ai — Ask AI (if configured)\n/id — Chat ID\n/status — Owner status");}
 else if(cmd==="/id"){await send("Chat ID: "+m.chat.id);}
 else if(cmd==="/status"&&m.chat.type==="private"&&env.OWNER_ID&&String(m.from?.id)===String(env.OWNER_ID)){await send("OMNI X developer preview; AI: "+(env.AI&&env.AI_MODEL?"configured":"off"));}
 else if(cmd==="/ai"&&m.chat.type==="private"&&env.OWNER_ID&&String(m.from?.id)===String(env.OWNER_ID)){
 if(!env.AI||!env.AI_MODEL)await send("AI is not configured.");
 else {const prompt=m.text.trim().replace(/^\S+\s*/,"");if(!prompt)await send("Usage: /ai your question");else await send(await askAI(env.AI,env.AI_MODEL,prompt));}
 }
 else if(cmd==="/welcome_test"&&["group","supergroup"].includes(m.chat.type)&&m.from?.id){const member=await call("getChatMember",{chat_id:m.chat.id,user_id:m.from.id});if(isAdmin(member))await send(welcomeText("Welcome, {first_name}!",m.from,m.chat));}
 }catch{return new Response("Delivery failed",{status:502});}
 return new Response("OK");
 }
};
