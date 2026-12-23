import React from 'react';
import CarrierPhoto from './CarrierPhoto';
export default function CarrierTechnology() {
  const features = ['Load management', 'Shipment tracking', 'Performance reporting', 'Payment information'];
  return <section className="carrier-section carrier-tinted"><div className="carrier-split"><div className="rv"><h2>Powerful tools for your business</h2><p>Technology can simplify load coordination, shipment visibility and documentation. Ask our team about available tools and workflows.</p><div className="carrier-tools">{features.map(item => <span key={item}>{item}</span>)}</div></div><div className="rv"><CarrierPhoto file="/WhatsApp%20Image%202026-12-22%20at%209.33.45%20AM.jpeg" alt="Tuzla Transport semi truck inside operations facility" position="center 58%" /></div></div></section>;
}