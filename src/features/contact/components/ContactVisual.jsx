import React from 'react';
import { MapPin,Phone,Mail,Clock } from 'lucide-react';
import {company} from '../../../constants/company';
import {images} from '../../../constants/images';
export default function ContactVisual(){return <aside className="contact-info"><img src={images.contact} alt="Semi truck on the highway"/><div className="contact-info-body"><h2>Get in touch</h2>{[[MapPin,'Our location',company.address],[Phone,'Phone',<a href={company.phoneHref}>{company.phone}</a>],[Mail,'Email',<a href={'mailto:'+company.email}>{company.email}</a>],[Clock,'Business hours',company.hours]].map(([Icon,label,value])=><div className="contact-detail" key={label}><Icon size={23}/><div><strong>{label}</strong><p>{value}</p></div></div>)}</div></aside>}
