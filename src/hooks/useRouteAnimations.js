import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function useRouteAnimations(root,ready=true){useLayoutEffect(()=>{if(!ready||!root.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{gsap.utils.toArray('.rv').forEach(el=>gsap.from(el,{y:20,opacity:0,duration:.55,ease:'power2.out',clearProps:'opacity,transform',scrollTrigger:{trigger:el,start:'top 95%',once:true}}));},root);return()=>ctx.revert()},[root,ready]);}
