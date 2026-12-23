import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
export default function PageHero({title, description, image, imagePosition = 'center 68%', children}){
 return <section className={'page-hero'+(image?' page-hero--photo':'')} style={image?{backgroundImage:`linear-gradient(90deg, rgba(17,14,12,.92), rgba(17,14,12,.52) 48%, rgba(17,14,12,.15)), url("${image}")`,backgroundPosition:imagePosition}:undefined}><div className="container"><div className="breadcrumb"><Link to="/">Home</Link><ChevronRight size={13}/><span>{title}</span></div><h1>{title}</h1>{description&&<p>{description}</p>}{children}</div></section>
}
