import React from 'react';
import { advantages } from '../data';
export default function TechnologyAdvantage() {
  return <section className="sec" aria-labelledby="ship-tech-title"><p className="ey rv">OUR TECHNOLOGY ADVANTAGE</p><h2 id="ship-tech-title" className="rv">Visibility, control and smarter freight operations.</h2><div className="why-grid ship-tech-grid">
    {advantages.map(([title,description]) => <article className="why-card rv" key={title}><div className="why-card__top"><span className="why-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m5 12 5 5 9-10" /></svg></span></div><h3>{title}</h3><p>{description}</p></article>)}
  </div></section>;
}