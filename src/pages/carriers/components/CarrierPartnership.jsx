import { Link } from 'react-router-dom';
import React from 'react';
import CarrierPhoto from './CarrierPhoto';
import { contactPath } from '../../../navigation/paths';
export default function CarrierPartnership() {
  return <section className="carrier-section"><div className="carrier-split"><div className="rv"><CarrierPhoto file="carrier-fleet.jpg" alt="Trucks and trailers parked outside a logistics warehouse" /></div><div className="rv"><h2>Reliable payments & financial security</h2><p>Discuss payment arrangements and factoring options with our team to support your business cash flow.</p><ul className="carrier-checks"><li>Clear payment terms and rate structures</li><li>Discuss ACH, QuickPay and other payment options</li><li>Explore factoring arrangements where available</li></ul><Link className="carrier-button" to={contactPath}>Discuss Payment Options</Link></div></div></section>;
}