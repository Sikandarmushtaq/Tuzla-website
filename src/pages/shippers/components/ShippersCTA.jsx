import { Link } from 'react-router-dom';
import React from 'react';
import { contactPath } from '../../../navigation/paths';
export default function ShippersCTA() {
  return <section className="sec fin ship-cta"><p className="ey rv">LET'S MOVE YOUR FREIGHT</p><h2 className="rv">Ready to Optimize Your Logistics?</h2><p className="lead rv">Talk to our team about transportation solutions tailored to your supply chain.</p><div className="ship-cta__actions rv"><Link className="btn" to={contactPath}>Get Started Now</Link><Link className="btn ship-cta__secondary" to={contactPath}>Request a Demo</Link></div></section>;
}