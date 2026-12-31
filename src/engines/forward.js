// Planning only; caller must verify Telegram permissions and persist delivery state.
export function planForward(message, routes, stopped=false) {
 if(stopped || !message || message.has_protected_content || message.chat?.has_protected_content) return [];
 const source=String(message.chat?.id);
 return routes.filter(r=>r.enabled===1 && String(r.source_chat)===source && String(r.destination_chat)!==source).map(r=>({routeId:r.id,chat_id:r.destination_chat,from_chat_id:message.chat.id,message_id:message.message_id}));
}
