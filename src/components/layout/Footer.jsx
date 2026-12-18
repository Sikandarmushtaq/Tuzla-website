import { Link } from 'react-router-dom';
import React from 'react';
import { homePath, shippersPath, contactPath, carriersPath, privacyPath, termsPath, smsPath } from '../../navigation/paths';

export default function Footer() {
  return (
    <footer><div><Link className="logo" to={homePath}><img src={`${homePath}logo.png`} alt="" /><span className="brand-lockup">Tuzla<span>TRANSPORT LLC</span></span></Link><p className="company-detail">Tuzla Transport LLC<br />Fort Worth, TX<br />USDOT: 4139797<br />MC: 1587031</p></div><div><h4>COMPANY</h4><Link to={shippersPath}>Shippers</Link><Link to={carriersPath}>Carriers</Link><Link to={contactPath}>Contact</Link><Link to={smsPath}>SMS Updates</Link><Link to={privacyPath}>Privacy Policy</Link><Link to={termsPath}>Terms and Conditions</Link></div><div><h4>GET IN TOUCH</h4><Link to={contactPath}>Ship with Tuzla</Link><Link to={carriersPath}>Become a Carrier</Link><Link to={privacyPath}>Privacy Notice</Link><Link to={termsPath}>Terms and Conditions</Link></div></footer>
  );
}