import { Link } from 'react-router-dom';
import React from 'react';
import { contactPath } from '../../../constants/routes';
export default function CarrierPartnership() {
  return <section className="carrier-section"><div className="carrier-split"><div className="rv"><img className="carrier-replacement-photo" src="/WhatsApp%20Image%202026-12-22%20at%209.33.33%20AM.jpeg" alt="Tuzla Transport freight tractor" loading="lazy" style={{ objectPosition: 'center 60%' }} /></div><div className="rv"><h2>Reliable payments & financial security</h2><p>Discuss payment arrangements and factoring options with our team to support your business cash flow.</p><ul className="carrier-checks"><li>Clear payment terms and rate structures</li><li>Discuss ACH, QuickPay and other payment options</li><li>Explore factoring arrangements where available</li></ul><Link className="carrier-button" to={contactPath}>Discuss Payment Options</Link></div></div></section>;
}