import React from 'react';
import { Link } from 'react-router-dom';
import { privacyPath, termsPath, contactPath } from '../../../constants/routes';
import { programTerms } from '../data';
import { company } from '../../../constants/company';

export function SmsOptInMethods() {
  return <aside className="sms-methods rv">
    <div className="sms-method-copy"><h2>How to opt in</h2><h3>Website form</h3><p>Use the online form on this page or the optional SMS consent box on our website forms. The box is never pre-checked and is not required to submit a contact inquiry.</p><p>For assistance, reply HELP, call <a href={company.phoneHref}>{company.phone}</a> or email <a href={`mailto:${company.email}`}>{company.email}</a>. You can also visit our <Link to={contactPath}>Contact Us page</Link>.</p></div>
  </aside>;
}
export default function SmsProgram() {
  return <section className="sms-section sms-program"><div className="sms-wrap"><h2 className="rv">What you are agreeing to.</h2><div className="sms-terms-grid">{programTerms.map(([title, text]) => <article className="sms-term rv" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><p className="sms-policy-links rv">Full details are in our <Link to={privacyPath}>Privacy Policy</Link> and <Link to={termsPath}>SMS Terms &amp; Conditions</Link>.</p></div></section>;
}