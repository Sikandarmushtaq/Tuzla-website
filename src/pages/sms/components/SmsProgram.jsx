import React from 'react';
import { Link } from 'react-router-dom';
import { privacyPath, termsPath, contactPath } from '../../../navigation/paths';
import { programTerms, smsJoinEnabled, smsPhone } from '../data';

export function SmsOptInMethods() {
  return <aside className="sms-methods rv">
    <div className="sms-phone-panel">
      <h2>{smsJoinEnabled ? <>Text <strong>JOIN</strong> to {smsPhone}</> : 'Opt in from your phone'}</h2>
      {smsJoinEnabled ? <p>Text JOIN to the number above to request service SMS from Tuzla Transport LLC. Message frequency varies. Message and data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.</p> : <p>Text-message enrollment will be available after our SMS number and JOIN keyword are configured. <Link to={contactPath}>Contact us</Link> for assistance.</p>}
      {smsJoinEnabled && <a className="sms-phone-link" href={`sms:${smsPhone.replace(/[^+0-9]/g, '')}?body=JOIN`}>Open messaging app</a>}
    </div>
    <div className="sms-method-copy"><h2>Two ways to opt in</h2><h3>Web form</h3><p>Use the online form on this page or the optional SMS consent box on our Contact page. The box is never pre-checked and is not required to submit a contact inquiry.</p><h3>Text a keyword</h3><p>{smsJoinEnabled ? `Text JOIN to ${smsPhone} from the phone you want updates on.` : 'Keyword enrollment is pending setup.'} An active program provides confirmation and program terms.</p></div>
  </aside>;
}
export default function SmsProgram() {
  return <section className="sms-section sms-program"><div className="sms-wrap"><h2 className="rv">What you are agreeing to.</h2><div className="sms-terms-grid">{programTerms.map(([title, text]) => <article className="sms-term rv" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><p className="sms-policy-links rv">Full details are in our <Link to={privacyPath}>Privacy Policy</Link> and <Link to={termsPath}>SMS Terms &amp; Conditions</Link>.</p></div></section>;
}