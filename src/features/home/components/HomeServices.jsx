import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { images } from '../../../constants/images';
import { servicesPath } from '../../../constants/routes';
const cards=[['Full Truckload','Dedicated capacity for your freight.',images.ftl],['Less-than-Truckload','Flexible options for smaller shipments.',images.ltl],['Temperature Controlled','Care for temperature-sensitive freight.',images.temperature]];
export default function HomeServices(){return <section id="svc" className="section section-tint"><div className="container"><div className="section-heading rv"><div><p className="ey">Our services</p><h2>Capacity for every challenge.</h2></div><Link className="text-link" to={servicesPath}>Explore all services <ArrowUpRight size={17}/></Link></div><div className="photo-grid">{cards.map(([title,copy,img])=><Link to={servicesPath} className="photo-card rv" key={title}><img src={img} alt={title} loading="lazy"/><div><h3>{title}</h3><p>{copy}</p><ArrowUpRight size={20}/></div></Link>)}</div></div></section>}
