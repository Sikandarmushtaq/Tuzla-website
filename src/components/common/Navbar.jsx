import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { mainNav, legalNav } from '../../constants/navigation';
import { homePath, quotePath, smsPath } from '../../constants/routes';
import { images } from '../../constants/images';
export function Brand() {
 return <Link to={homePath} className="brand" aria-label="Tuzla Transport LLC home"><img src={images.logo} alt="" width="78" height="48"/><span>TUZLA<small>TRANSPORT LLC</small></span></Link>;
}
export default function Navbar(){
 const [open,setOpen]=useState(false);
 const {pathname}=useLocation();
 useEffect(()=>{setOpen(false)},[pathname]);
 useEffect(()=>{if(!open)return; const close=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open]);
 return <header className="site-header"><a className="skip-link" href="#main-content">Skip to content</a><div className="header-top"><div className="container top-inner"><span>Fort Worth, Texas · USDOT 4139797</span><Link to={smsPath}>SMS Updates</Link></div></div><div className="container nav-inner"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{mainNav.map(([label,to])=><NavLink key={to} to={to} end={to==='/'}>{label}</NavLink>)}</nav><Link className="btn nav-quote" to={quotePath}>Get a Quote <ArrowUpRight size={16}/></Link><button className="menu-toggle" type="button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">{[...mainNav,...legalNav].map(([label,to])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setOpen(false)}>{label}</NavLink>)}<Link to={quotePath} className="btn" onClick={()=>setOpen(false)}>Request a Quote</Link></nav>}</header>;
}
