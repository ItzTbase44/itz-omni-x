// Optional Workers AI adapter. Not connected to Telegram yet.
export async function askAI(binding, model, prompt) {
 if(!binding || typeof binding.run!=="function" || !model) throw new Error("AI not configured");
 if(typeof prompt!=="string" || !prompt.trim() || prompt.length>4000) throw new Error("Invalid prompt");
 const result=await binding.run(model,{messages:[{role:"user",content:prompt}],max_tokens:512});
 if(typeof result?.response!=="string") throw new Error("Unexpected AI response");
 return result.response;
}
