import React from 'react';
import { Link } from 'react-router-dom';
import { Brand } from './Navbar';
import { company } from '../../constants/company';
import { mainNav, legalNav } from '../../constants/navigation';
import { quotePath, careersPath } from '../../constants/routes';

const footerContact = [
  ['Office', company.email],
  ['Dispatch', 'Dispatchtm1@tuzlat.com'],
  ['Safety & Compliance', 'Tuzla.transport.sc@gmail.com'],
  ['Secondary email', 'Tuzlatransport.m@gmail.com'],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p className="footer-summary">
            Dependable freight transportation, built on clear communication, care and trust.
          </p>
          <p>
            USDOT: {company.usdot} · MC: {company.mc}
          </p>
        </div>
        <div>
          <h3>Company</h3>
          {mainNav.slice(1).map(([label, to]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Work with us</h3>
          <Link to={quotePath}>Request a Quote</Link>
          <Link to={careersPath}>Apply Now</Link>
          {legalNav.map(([label, to]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </div>
        <div className="footer-contact">
          <h3>Get in touch</h3>
          <div className="footer-contact-grid">
            <div>
              <p>
                <strong>Address</strong>
                <br />
                {company.address}
              </p>
              <p>
                <strong>Business hours</strong>
                <br />
                {company.hours}
              </p>
              <p>
                <strong>Phone</strong>
                <br />
                <a href={company.phoneHref}>{company.phone}</a>
              </p>
              <p>
                <strong>Phone</strong>
                <br />
                <a href="tel:+18178866968">817-886-6968</a>
              </p>
            </div>
            <div>
              {footerContact.map(([label, email]) => (
                <p key={label}>
                  <strong>{label}</strong>
                  <br />
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  );
}