type Rule = Record<string, unknown>;
const installed = new Set<string>();
const kebab = (key: string) => key.startsWith('--') ? key : key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
const unitless = new Set(['opacity','zIndex','fontWeight','lineHeight','flex','flexGrow','flexShrink','order','scale']);
function declarations(rule: Rule) { return Object.entries(rule).filter(([,v])=>v==null||typeof v!=='object').map(([k,v])=>`${kebab(k)}:${typeof v==='number'&&v!==0&&!unitless.has(k)&&!k.startsWith('--')?`${v}px`:String(v)}`).join(';'); }
function body(selector:string, rule:Rule):string { let out=declarations(rule); for(const [key,value] of Object.entries(rule)){if(!value||typeof value!=='object')continue; if(key.startsWith('@')) out+=`${key}{${body(selector,value as Rule)}}`; else out+=body(key.includes('&')?key.replaceAll('&',selector):`${selector} ${key}`,value as Rule);} return out?`${selector}{${out}}`:''; }
export function installRule(id:string,selector:string,rule:Rule,layer='tact.theme') { if(installed.has(id)||typeof document==='undefined')return; installed.add(id); let style=document.querySelector<HTMLStyleElement>(`style[data-tact-rules="${id}"]`); if(!style){style=document.createElement('style');style.dataset.tactRules=id;style.textContent=`@layer ${layer}{${body(selector,rule)}}`;document.head.append(style);} }
export function stableId(value:unknown) { const text=JSON.stringify(value);let hash=2166136261;for(let i=0;i<text.length;i++){hash^=text.charCodeAt(i);hash=Math.imul(hash,16777619);}return (hash>>>0).toString(36); }
