import { Link } from 'react-router-dom';
import React from 'react';
import CarrierPhoto from './CarrierPhoto';
import { contactPath } from '../../../constants/routes';
export default function CarrierHero() {
  return <section className="carrier-section carrier-hero"><div className="carrier-split"><div className="rv"><h1>Why haul for <em>Tuzla?</em></h1><p className="carrier-lead">Join our network of carriers. Let's move freight together with reliability, transparency and fair compensation.</p><Link className="carrier-button" to={contactPath}>Join Our Carrier Network</Link></div><div className="rv"><CarrierPhoto file="/WhatsApp%20Image%202026-12-22%20at%209.33.40%20AM.jpeg" alt="Tuzla Transport semi trucks parked side by side" position="center 78%" eager /></div></div><div className="carrier-highlights rv"><span>Competitive freight opportunities</span><span>Transparent communication</span><span>Carrier-focused support</span></div></section>;
}