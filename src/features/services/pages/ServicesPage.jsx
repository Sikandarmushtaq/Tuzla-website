import React,{useRef} from 'react';
import { Link } from 'react-router-dom';
import { Truck, Package, Layers, Snowflake, Leaf, Route, Zap, ArrowUpRight } from 'lucide-react';
import { services } from '../../shippers/data';
import { images } from '../../../constants/images';
import { quotePath } from '../../../constants/routes';
import PageHero from '../../../components/shared/PageHero';
import CTASection from '../../../components/shared/CTASection';
import {useRouteAnimations} from '../../../hooks/useRouteAnimations';
import usePageTitle from '../../../hooks/usePageTitle';
const icons=[Truck,Package,Layers,Snowflake,Leaf,Route,Zap];
export default function ServicesPage(){const root=useRef(null);usePageTitle('Services');useRouteAnimations(root);return <main ref={root}><PageHero title="Transportation Services" description="Flexible freight solutions for shipments of different sizes, requirements and timelines." image={images.carrier}/><section className="section"><div className="container"><div className="section-heading rv"><div><p className="ey">What we do</p><h2>Solutions built for your freight.</h2></div><p>Talk to our team about your shipment and equipment availability.</p></div><div className="service-grid">{services.map((s,i)=>{const Icon=icons[i];return <article className="service-card rv" key={s.id}><Icon size={30} strokeWidth={1.6}/><h3>{s.title}</h3><p>{s.description}</p><Link className="text-link" to={quotePath+'?service='+encodeURIComponent(s.title)}>Request a quote <ArrowUpRight size={16}/></Link></article>})}</div></div></section><CTASection/></main>}
