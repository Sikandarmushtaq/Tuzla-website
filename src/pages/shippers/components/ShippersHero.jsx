import { Link } from 'react-router-dom';
import React from 'react';
import FreightVisual from './FreightVisual';
import { contactPath } from '../../../navigation/paths';

export default function ShippersHero() {
  return <section className="ship-hero" aria-labelledby="ship-title">
    <div className="ship-hero__grid">
      <div className="ship-hero__copy">
        <h1 id="ship-title" className="rv">Precision <em>Freight Solutions</em> for Complex Supply Chains</h1>
        <p className="lead rv">Tuzla Transport LLC delivers expert-backed solutions with the right capacity and 24/7 year-round support. Our technology-driven approach solves complex supply chain challenges.</p>
        <Link className="btn rv" to={contactPath}>Get Started →</Link>
      </div>
      <div className="rv"><FreightVisual variant="hero" /></div>
    </div>
    <div className="ship-pillars">
      {['Industry Expertise', 'Scalable & Reliable Freight Solutions', 'Smart Technology for Seamless Logistics'].map(item => <article className="rv" key={item}><h3>{item}</h3></article>)}
    </div>
  </section>;
}