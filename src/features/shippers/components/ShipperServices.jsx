import React from 'react';
import { services } from '../data';
export default function ShipperServices({ onSelect }) {
  return <section className="sec ship-services" id="ship-services" aria-labelledby="ship-services-title">
    <p className="ey rv">OUR SERVICES</p><h2 className="rv" id="ship-services-title">Freight solutions built around your business.</h2>
    <p className="lead rv">Comprehensive logistics solutions tailored to your specific business needs.</p>
    <div className="ship-service-grid">
      {services.map(service => <a className="why-card ship-service rv" key={service.id} href="#core-solutions" onClick={() => onSelect(service.id)}>
        <div className="why-card__top"><span className="ship-service__code">{service.code}</span></div>
        <h3>{service.title}</h3><span className="ship-service__link">Learn more →</span>
      </a>)}
    </div>
    <div className="ship-why rv"><div><p className="ey">WHY CHOOSE TUZLA</p><h3>Expert-backed logistics, built for your needs.</h3><p>We combine the right capacity, reliable support and technology-driven freight planning to provide scalable solutions for complex supply chains.</p></div><div className="ship-why__stat"><strong>24/7</strong><span>Dedicated support</span></div></div>
  </section>;
}