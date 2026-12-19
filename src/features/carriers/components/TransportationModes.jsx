import { Link } from 'react-router-dom';
import React from 'react';
import { modes } from '../data';
import { contactPath } from '../../../constants/routes';
export default function TransportationModes() {
  return <section className="carrier-section carrier-tinted"><div className="carrier-heading rv"><h2>Transportation modes</h2><p>Explore freight opportunities across different equipment and shipment requirements.</p></div><div className="carrier-modes">{modes.map(([title, text]) => <Link className="carrier-mode rv" to={contactPath} key={title}><h3>{title}</h3><p>{text}</p><span>Discuss opportunities <span aria-hidden="true">→</span></span></Link>)}</div><div className="carrier-summary rv"><h3>Why choose Tuzla?</h3><p>Competitive rates, dedicated carrier support, coordinated load management and consistent communication.</p></div></section>;
}