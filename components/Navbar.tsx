'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import BrandMark from '@/components/BrandMark';
import { useTheme } from '@/components/ThemeProvider';
const links = [{href:'/',label:'Home'},{href:'/services',label:'Services'},{href:'/work',label:'Work'},{href:'/about',label:'About'},{href:'/contact',label:'Contact'}];
export default function Navbar(){ const [open,setOpen]=useState(false); const {theme,toggle}=useTheme(); return <header className="nav-wrap"><nav className="nav container"><Link href="/" className="brand" onClick={()=>setOpen(false)}><BrandMark/><span>AB Developer<span className="brand-dot">.</span></span></Link><div className={`nav-links ${open?'nav-open':''}`}>{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}</Link>)}<button className="theme-toggle" type="button" onClick={toggle} aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`} title={`Switch to ${theme==='dark'?'light':'dark'} mode`}>{theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}<span>{theme==='dark'?'Light':'Dark'}</span></button><Link className="nav-cta" href="/contact" onClick={()=>setOpen(false)}>Let&apos;s Talk <ArrowUpRight size={16}/></Link></div><button className="menu-btn" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></nav></header> }
