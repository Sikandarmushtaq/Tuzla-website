import React,{useRef} from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import HomeServices from '../components/HomeServices';
import HomeStrengths from '../components/HomeStrengths';
import HomeFAQ from '../components/HomeFAQ';
import CTASection from '../../../components/shared/CTASection';
import { images } from '../../../constants/images';
import { aboutPath,fleetPath } from '../../../constants/routes';
import { useRouteAnimations } from '../../../hooks/useRouteAnimations';
import usePageTitle from '../../../hooks/usePageTitle';
import '../styles/HomePage.css';
export default function HomePage(){const root=useRef(null);usePageTitle('Home');useRouteAnimations(root);return <main ref={root}><HeroSection/><section id="soc" className="section"><div className="container split"><div className="media-frame rv"><img src={images.about} alt="Truck traveling through a mountain landscape" loading="lazy" style={{objectPosition:'center 55%'}}/></div><div className="rv"><p className="ey">Based in Texas</p><h2>Your trust is our strength.</h2><p className="lead">Tuzla Transport LLC is based in Fort Worth, Texas. We bring a people-first approach to freight, with responsive communication, practical solutions and a commitment to doing things right.</p><Link className="text-link" to={aboutPath}>About Tuzla <ArrowUpRight size={18}/></Link></div></div></section><HomeServices/><section id="tech" className="section"><div className="container split"><div className="rv"><p className="ey">Our fleet & operations</p><h2>Ready for the road ahead.</h2><p className="lead">From load planning to delivery coordination, we focus on the equipment, expertise and communication that help keep your shipments moving.</p><Link to={fleetPath} className="text-link">Explore our fleet <ArrowUpRight size={18}/></Link></div><div id="adv" className="media-frame rv"><img src={images.logistics} alt="Logistics professional coordinating warehouse operations" loading="lazy" style={{objectPosition:'center 58%'}}/></div></div></section><HomeStrengths/><HomeFAQ/><CTASection/></main>}
