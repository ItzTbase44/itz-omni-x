export async function telegram(token, method, payload, transport=fetch) {
 if(!token || !/^[A-Za-z]+$/.test(method)) throw new Error("Invalid Telegram configuration");
 const r=await transport("https://api.telegram.org/bot"+token+"/"+method,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
 const body=await r.json();
 if(!r.ok || !body.ok) throw new Error("Telegram request failed");
 return body.result;
}
