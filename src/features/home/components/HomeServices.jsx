import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { images } from '../../../constants/images';
import { servicesPath } from '../../../constants/routes';
const cards=[['53ft Dry Van','Enclosed 53-foot dry van capacity for your freight.',images.dryVan,'center 74%'],['26ft Non-CDL Box Truck','Flexible 26-foot box truck service for regional deliveries.',images.boxTruck,'center 82%'],['Flatbed','Open-deck flatbed transportation for specialized loads.',images.flatbed,'center 62%']];
export default function HomeServices(){return <section id="svc" className="section section-tint"><div className="container"><div className="section-heading rv"><div><p className="ey">Our services</p><h2>Capacity for every challenge.</h2></div><Link className="text-link" to={servicesPath}>Explore all services <ArrowUpRight size={17}/></Link></div><div className="photo-grid">{cards.map(([title,copy,img,position])=><Link to={servicesPath} className="photo-card rv" key={title}><img src={img} alt={title} loading="lazy" style={{objectPosition:position}}/><div><h3>{title}</h3><p>{copy}</p><ArrowUpRight size={20}/></div></Link>)}</div></div></section>}
