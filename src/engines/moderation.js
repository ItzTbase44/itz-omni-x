export function isAdmin(member) {
 return member?.status==="creator" || member?.status==="administrator";
}
export function welcomeText(template, member, group) {
 return String(template || "Welcome, {first_name}!").replace(/\{(first_name|username|group_name)\}/g,(_,key)=>String(({first_name:member?.first_name,username:member?.username,group_name:group?.title})[key]??"")).slice(0,800);
}
