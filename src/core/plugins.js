// Trusted, locally registered plugins only; no remote code execution.
export function registry(){
 const plugins=new Map();
 return {register(name,handler){if(!/^[a-z][a-z0-9_-]{0,31}$/.test(name)||typeof handler!=="function"||plugins.has(name))throw new Error("Invalid plugin");plugins.set(name,handler);},async invoke(name,context){if(!plugins.has(name))throw new Error("Unknown plugin");return plugins.get(name)(context);}};
}
