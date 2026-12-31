export function authorized(request, secret) {
 return typeof secret === "string" && secret.length >= 32 && request.headers.get("X-Telegram-Bot-Api-Secret-Token") === secret;
}
export function command(text) {
 return typeof text === "string" ? text.trim().split(/\s+/)[0].split("@")[0] : "";
}
export default {
 async fetch(request, env) {
  const path = new URL(request.url).pathname;
  if (path === "/healthz" && request.method === "GET") return new Response("OK");
  if (path !== "/telegram" || request.method !== "POST") return new Response("Not found",{status:404});
  if (!authorized(request, env.WEBHOOK_SECRET)) return new Response("Unauthorized",{status:401});
  if (!env.BOT_TOKEN) return new Response("Not configured",{status:503});
  let update;
  try { update = await request.json(); } catch { return new Response("Invalid JSON",{status:400}); }
  const msg = update?.message;
  if (!msg || !Number.isSafeInteger(msg.chat?.id)) return new Response("OK");
  const cmd = command(msg.text);
  if (!["/start","/help"].includes(cmd)) return new Response("OK");
  const text = "IT’z OMNI X • Developer preview\n/start — Start\n/help — Help\nAdvanced engines are under development.";
  try {
   const r = await fetch("https://api.telegram.org/bot"+env.BOT_TOKEN+"/sendMessage",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:msg.chat.id,text})});
   if (!r.ok || !(await r.json()).ok) return new Response("Delivery failed",{status:502});
  } catch { return new Response("Delivery failed",{status:502}); }
  return new Response("OK");
 }
};
