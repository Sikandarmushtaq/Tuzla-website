import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { company } from '../../../constants/company';
import { images } from '../../../constants/images';

const contactEmails = [
  ['Office', company.email],
  ['Dispatch', 'Dispatchtm1@tuzlat.com'],
  ['Safety & Compliance', 'Tuzla.transport.sc@gmail.com'],
  ['Secondary email', 'Tuzlatransport.m@gmail.com'],
];

export default function ContactVisual() {
  return (
    <aside className="contact-info">
      <img src={images.contact} alt="Semi truck on the highway" />
      <div className="contact-info-body">
        <h2>Get in touch</h2>
        <div className="contact-detail">
          <MapPin size={18} />
          <div>
            <strong>Address</strong>
            <p>{company.address}</p>
          </div>
        </div>
        <div className="contact-detail">
          <Clock size={18} />
          <div>
            <strong>Business hours</strong>
            <p>{company.hours}</p>
          </div>
        </div>
        <div className="contact-detail">
          <Phone size={18} />
          <div className="contact-sublist">
            <div>
              <strong>Phone</strong>
              <p><a href={company.phoneHref}>{company.phone}</a></p>
            </div>
            <div>
              <strong>Phone</strong>
              <p><a href="tel:+18178866968">817-886-6968</a></p>
            </div>
          </div>
        </div>
        <div className="contact-detail">
          <Mail size={18} />
          <div className="contact-sublist">
            {contactEmails.map(([label, email]) => (
              <div key={label}>
                <strong>{label}</strong>
                <p><a href={`mailto:${email}`}>{email}</a></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
