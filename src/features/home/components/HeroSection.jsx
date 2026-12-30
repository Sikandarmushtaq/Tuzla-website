import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Clock3, Truck, MapPin } from 'lucide-react';
import { images } from '../../../constants/images';
import { quotePath,careersPath } from '../../../constants/routes';
const highlights=[[ShieldCheck,'Safe & reliable'],[Clock3,'Delivery focused'],[Truck,'Freight solutions'],[MapPin,'Fort Worth, Texas']];
export default function HeroSection(){return <section className="home-hero"><div className="hero-photo" style={{backgroundImage:`url("${images.home}")`}}/><div className="container hero-content"><div className="hero-copy"><p className="ey">Transportation & logistics</p><h1>Reliable freight.<br/> <em>Stronger trust.</em></h1><p><strong>Operating Since 2023.</strong> Move your business forward with dependable freight transportation, thoughtful planning and people who care about every mile.</p><div className="actions"><Link className="btn" to={quotePath}>Request a Quote <ArrowUpRight size={19}/></Link><Link className="btn btn-outline" to={careersPath}>Apply Now <ArrowUpRight size={19}/></Link></div></div></div><div className="hero-highlights"><div className="container highlight-grid">{highlights.map(([Icon,label])=><div key={label}><Icon size={24} strokeWidth={1.6}/><span>{label}</span></div>)}</div></div></section>}
