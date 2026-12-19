import React from 'react';
import CarrierPhoto from './CarrierPhoto';
export default function CarrierTechnology() {
  const features = ['Load management', 'Shipment tracking', 'Performance reporting', 'Payment information'];
  return <section className="carrier-section carrier-tinted"><div className="carrier-split"><div className="rv"><h2>Powerful tools for your business</h2><p>Technology can simplify load coordination, shipment visibility and documentation. Ask our team about available tools and workflows.</p><div className="carrier-tools">{features.map(item => <span key={item}>{item}</span>)}</div></div><div className="rv"><CarrierPhoto file="carrier-technology.png" alt="Logistics professional using a tablet in a warehouse" /></div></div></section>;
}