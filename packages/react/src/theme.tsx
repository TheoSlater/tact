import { createContext, createElement, useContext, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import type { ButtonProps } from './button/Button';
import { installRule, stableId } from './styleRule';

type Scalar = string | number;
export type Theme = {
  colors: Record<'background'|'foreground'|'surface'|'muted'|'border'|'primary'|'primaryForeground'|'secondary'|'danger'|'success'|'warning'|'focusRing', Scalar>;
  typography: { fontFamily: Scalar; fontSize: Scalar };
  spacing: { xs: Scalar; sm: Scalar; md: Scalar; lg: Scalar };
  radius: { sm: Scalar; md: Scalar; lg: Scalar };
  border: { width: Scalar; style: string };
  shadow: { sm: Scalar; md: Scalar };
  control: { height: Scalar };
  motion: { duration: Scalar; easing: string };
  zIndex: { dropdown: number; modal: number; tooltip: number };
  colorSchemes: { light?: Partial<{ colors: Partial<Theme['colors']> }>; dark?: Partial<{ colors: Partial<Theme['colors']> }> };
  components: { Button?: { defaultProps?: Partial<ButtonProps>; styleOverrides?: { root?: Record<string, unknown> } } };
};
type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };
export type ThemeOptions = DeepPartial<Theme>;
const defaults: Theme = {
  colors: { background:'#fff', foreground:'#171717', surface:'#fff', muted:'#737373', border:'#d4d4d4', primary:'#171717', primaryForeground:'#fff', secondary:'#e5e5e5', danger:'#dc2626', success:'#16a34a', warning:'#d97706', focusRing:'#6366f1' },
  typography:{fontFamily:'inherit',fontSize:14}, spacing:{xs:4,sm:8,md:16,lg:24}, radius:{sm:4,md:6,lg:12}, border:{width:1,style:'solid'}, shadow:{sm:'0 1px 2px rgb(0 0 0 / .08)',md:'0 4px 12px rgb(0 0 0 / .12)'}, control:{height:36}, motion:{duration:150,easing:'cubic-bezier(.2,0,0,1)'}, zIndex:{dropdown:1000,modal:1100,tooltip:1200}, colorSchemes:{dark:{colors:{background:'#171717',foreground:'#f5f5f5',surface:'#171717',muted:'#a3a3a3',border:'#525252',primary:'#f5f5f5',primaryForeground:'#171717'}}}, components:{}
};
function merge<T extends object>(a:T,b?: unknown):T { const out={...a} as T; if(b && typeof b==='object') for(const key of Object.keys(b) as (keyof T)[]) { const av=a[key], bv=(b as T)[key]; (out as any)[key]=av && bv && typeof av==='object' && typeof bv==='object' ? merge(av as object,bv) : bv; } return out; }
export function createTheme(options: ThemeOptions = {}): Theme { return merge(defaults, options); }
const ThemeContext = createContext<Theme>(createTheme());
const SchemeContext = createContext<{mode:ColorScheme;resolvedMode:'light'|'dark';setMode:(m:ColorScheme)=>void}>({mode:'light',resolvedMode:'light',setMode:()=>{}});
export type ColorScheme='light'|'dark'|'system';
const cssValue=(v:Scalar,key:string)=>typeof v==='number' && !['fontSize','zIndex'].includes(key) ? `${v}px` : String(v);
function vars(theme:Theme,scheme:'light'|'dark') { const values=merge(theme.colors,theme.colorSchemes[scheme]?.colors); const out:Record<string,string>={}; const add=(group:string,obj:Record<string,Scalar>)=>Object.entries(obj).forEach(([k,v])=>out[`--tact-${group}-${k.replace(/[A-Z]/g,m=>`-${m.toLowerCase()}`)}`]=cssValue(v,k)); add('color',values); add('typography',theme.typography); add('spacing',theme.spacing); add('radius',theme.radius); add('border',theme.border as any); add('shadow',theme.shadow); add('control',theme.control); add('motion',theme.motion); Object.entries(theme.zIndex).forEach(([k,v])=>out[`--tact-z-${k}`]=String(v)); return out; }
export function useTheme(){return useContext(ThemeContext)}
export function useColorScheme(){return useContext(SchemeContext)}
export function useButtonDefaults(){return useContext(ThemeContext).components.Button?.defaultProps ?? {}}
export function ThemeProvider({theme,children,mode,defaultMode='light',onModeChange,storageKey}: {theme:Theme;children:ReactNode;mode?:ColorScheme;defaultMode?:ColorScheme;onModeChange?:(mode:ColorScheme)=>void;storageKey?:string}) {
 const controlled=mode!==undefined; const [local,setLocal]=useState<ColorScheme>(defaultMode); const active=mode ?? local;
 const [system,setSystem]=useState(false);
 useEffect(()=>{if(typeof window==='undefined')return;const mq=window.matchMedia('(prefers-color-scheme: dark)');const update=()=>setSystem(mq.matches);update();mq.addEventListener?.('change',update);return()=>mq.removeEventListener?.('change',update)},[]);
 useEffect(()=>{if(!storageKey||typeof window==='undefined')return;try{const saved=localStorage.getItem(storageKey) as ColorScheme|null;if(saved&&!controlled)setLocal(saved)}catch{}},[storageKey,controlled]);
 const resolvedMode=active==='system'?(system?'dark':'light'):active;
 const setMode=(next:ColorScheme)=>{if(!controlled)setLocal(next);onModeChange?.(next);if(storageKey&&typeof window!=='undefined')try{localStorage.setItem(storageKey,next)}catch{}};
 const style=useMemo(()=>vars(theme,resolvedMode),[theme,resolvedMode]); const value=useMemo(()=>({mode:active,resolvedMode,setMode}),[active,resolvedMode]);
 const overrides=theme.components.Button?.styleOverrides?.root;
 if(overrides) installRule(`button-${stableId(overrides)}`,'.tact-button',overrides as Record<string,unknown>);
 return createElement(ThemeContext.Provider,{value:theme},createElement(SchemeContext.Provider,{value},createElement('div',{style:{display:'contents',...style} as CSSProperties,'data-tact-color-scheme':resolvedMode},children)));
}
