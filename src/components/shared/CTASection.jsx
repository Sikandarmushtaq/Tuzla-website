import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { quotePath } from '../../constants/routes';
export default function CTASection({title='Let’s move your freight.',description='Tell us what you need to move. We’ll help you find the right transportation solution.',to=quotePath,label='Request a Quote'}){return <section className="cta-band"><div className="container cta-inner"><div><h2>{title}</h2><p>{description}</p></div><Link className="btn" to={to}>{label}<ArrowUpRight size={18}/></Link></div></section>}
