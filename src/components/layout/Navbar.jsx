import { Link } from 'react-router-dom';
import React from 'react';
import { homePath, shippersPath, contactPath, carriersPath, privacyPath, smsPath } from '../../navigation/paths';

export default function Navbar({ page = 'home' }) {
  const home = page === 'home';
  return (
    <header className="nav" id="home">
      <Link className="logo" to={homePath}>
        <img src={`${homePath}logo.png`} alt="" />
        <span className="brand-lockup">Tuzla<span>TRANSPORT LLC</span></span>
      </Link>
      <nav aria-label="Main navigation">
        <Link className="nav-primary-link" to={homePath} aria-current={home ? 'page' : undefined}>Home</Link>
        <Link className="nav-primary-link" to={shippersPath} aria-current={page === 'shippers' ? 'page' : undefined}>Shippers</Link>
        <Link className="nav-primary-link" to={carriersPath} aria-current={page === 'carriers' ? 'page' : undefined}>Carriers</Link>
        <Link className="nav-primary-link" to={privacyPath} aria-current={page === 'privacy' ? 'page' : undefined}>Privacy Policy</Link>
        <Link className="nav-primary-link" to={smsPath} aria-current={page === 'sms' ? 'page' : undefined}>SMS Updates</Link>
        <Link className="cta-s" to={contactPath} aria-current={page === 'contact' ? 'page' : undefined}>Contact Us</Link>
      </nav>
    </header>
  );
}