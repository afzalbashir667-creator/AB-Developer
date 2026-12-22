'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
type Theme = 'light' | 'dark';
const ThemeContext = createContext<{theme:Theme; toggle:()=>void}>({theme:'light',toggle:()=>{}});
export function ThemeProvider({children}:{children:ReactNode}){
  const [theme,setTheme]=useState<Theme>('dark');
  useEffect(()=>{const saved=localStorage.getItem('ab-theme') as Theme|null; setTheme(saved??'dark');},[]);
  useEffect(()=>{document.documentElement.dataset.theme=theme; document.documentElement.style.colorScheme=theme;},[theme]);
  const toggle=()=>setTheme(current=>{const next=current==='dark'?'light':'dark';localStorage.setItem('ab-theme',next);return next;});
  return <ThemeContext.Provider value={{theme,toggle}}>{children}</ThemeContext.Provider>;
}
export function useTheme(){return useContext(ThemeContext)}
