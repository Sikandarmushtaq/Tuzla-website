import React from 'react';
import { Link } from 'react-router-dom';
import { Brand } from './Navbar';
import { company } from '../../constants/company';
import { mainNav,legalNav } from '../../constants/navigation';
import { quotePath,careersPath } from '../../constants/routes';
export default function Footer(){return <footer className="site-footer"><div className="container footer-grid"><div><Brand/><p className="footer-summary">Dependable freight transportation, built on clear communication, care and trust.</p><p>USDOT: {company.usdot} · MC: {company.mc}</p></div><div><h3>Company</h3>{mainNav.slice(1).map(([label,to])=><Link key={to} to={to}>{label}</Link>)}</div><div><h3>Work with us</h3><Link to={quotePath}>Request a Quote</Link><Link to={careersPath}>Apply Now</Link>{legalNav.map(([label,to])=><Link key={to} to={to}>{label}</Link>)}</div><div><h3>Get in touch</h3><p>{company.location}</p><a href={company.phoneHref}>{company.phone}</a><a href={'mailto:'+company.email}>{company.email}</a><p>{company.hours}</p></div></div><div className="container footer-bottom">© {new Date().getFullYear()} {company.name}. All rights reserved.</div></footer>}
