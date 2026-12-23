import React,{useRef} from 'react';
import { Truck, Package, Layers, ShieldCheck, Wrench, Route } from 'lucide-react';
import PageHero from '../../../components/shared/PageHero';
import CTASection from '../../../components/shared/CTASection';
import { images } from '../../../constants/images';
import { fleet } from '../../../constants/company';
import { useRouteAnimations } from '../../../hooks/useRouteAnimations';
import usePageTitle from '../../../hooks/usePageTitle';
const equipmentIcons=[Truck,Package,Layers];
export default function FleetPage(){const root=useRef(null);usePageTitle('Our Fleet');useRouteAnimations(root);return <main ref={root}><PageHero title="Our Fleet" description="Equipment designed around safe, efficient and reliable freight transportation." image={images.fleet} imagePosition="center 60%"/><section className="section"><div className="container"><div className="section-heading rv"><div><p className="ey">Fleet equipment</p><h2>Built to keep freight moving.</h2></div><p>From 53ft Dry Vans and 26ft Non-CDL Box Trucks to Flatbed trailers, the right equipment makes all the difference.</p></div><div className="fleet-metrics">{fleet.map((item,i)=>{const Icon=equipmentIcons[i];return <article className="rv" key={item.name}><Icon size={28}/><strong>{item.count}</strong><h3>{item.name}</h3><p>{item.detail}</p></article>})}</div></div></section><section className="section section-tint"><div className="container split"><div className="media-frame rv"><img src={images.fleetTruck} loading="lazy" alt="Heavy-duty highway tractor" style={{objectPosition:'center 62%'}}/></div><div className="rv"><p className="ey">Equipment standards</p><h2>Care on every journey.</h2><ul className="icon-list"><li><ShieldCheck/>Safety-focused equipment checks</li><li><Wrench/>Preventive maintenance planning</li><li><Route/>Equipment matched to freight requirements</li></ul></div></div></section><CTASection/></main>}
