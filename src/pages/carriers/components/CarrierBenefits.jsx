import { Link } from 'react-router-dom';
import React from 'react';
import { benefits } from '../data';
import { contactPath } from '../../../navigation/paths';
export default function CarrierBenefits() {
  return <><section className="carrier-section"><div className="carrier-heading rv"><h2>Why haul with Tuzla?</h2><p>Discover our approach to carrier partnerships.</p></div><div className="carrier-benefits">{benefits.map(([title,text]) => <article className="rv" key={title}><span className="carrier-check" aria-hidden="true">✓</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section><section className="carrier-section carrier-cta"><div className="rv"><h2>Join our carrier network today.</h2><p>Let's discuss your equipment, routes and freight opportunities.</p><Link className="carrier-button" to={contactPath}>Get in Touch</Link></div></section></>;
}