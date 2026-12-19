import { Link } from 'react-router-dom';
import React from 'react';
import CarrierPhoto from './CarrierPhoto';
import { contactPath } from '../../../constants/routes';
export default function CarrierHero() {
  return <section className="carrier-section carrier-hero"><div className="carrier-split"><div className="rv"><h1>Why haul for <em>Tuzla?</em></h1><p className="carrier-lead">Join our network of carriers. Let's move freight together with reliability, transparency and fair compensation.</p><Link className="carrier-button" to={contactPath}>Join Our Carrier Network</Link></div><div className="rv"><CarrierPhoto file="carrier-hero.png" alt="Semi truck travelling along a highway at sunset" eager /></div></div><div className="carrier-highlights rv"><span>Competitive freight opportunities</span><span>Transparent communication</span><span>Carrier-focused support</span></div></section>;
}