import { Link } from 'react-router-dom';
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services, coreIds } from '../data';
import FreightVisual from './FreightVisual';
import { contactPath } from '../../../navigation/paths';
export default function CoreSolutions({ selected, onSelect }) {
  const detail = useRef(null);
  const service = services.find(item => item.id === selected) || services[0];
  const ids = coreIds.includes(service.id) ? coreIds : [...coreIds, service.id];
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.from(detail.current, { y: 18, opacity: 0, duration: .45, ease: 'power3.out', clearProps: 'opacity,transform' });
      }
    }, detail);
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { cancelAnimationFrame(frame); ctx.revert(); };
  }, [service.id]);
  return <section id="core-solutions" className="sec ship-core" aria-labelledby="ship-core-title">
    <div className="ship-core__menu"><p className="ey rv">CORE SOLUTIONS</p><h2 id="ship-core-title" className="rv">Capacity for every challenge.</h2>
      <div className="ship-options rv" role="group" aria-label="Choose a freight solution">
        {ids.map(id => { const item = services.find(s => s.id === id); return <button type="button" key={id} aria-pressed={id === service.id} onClick={() => onSelect(id)}><span>{item.code}</span>{id === 'ltl' ? 'LTL Consolidation' : item.title}<span aria-hidden="true">→</span></button>; })}
      </div>
    </div>
    <div className="rv"><div ref={detail} className="ship-core__detail" aria-live="polite">
      <FreightVisual variant={service.id} />
      <h3>{service.title}</h3><p className="lead">{service.description}</p><p className="ship-core__meta">{service.detail}</p><Link to={contactPath} className="btn">Explore Solution →</Link>
    </div></div>
  </section>;
}