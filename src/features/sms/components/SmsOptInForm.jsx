import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FormFeedback from '../../../components/ui/FormFeedback';
import { privacyPath, termsPath, contactPath } from '../../../constants/routes';
import { smsConsentText } from '../data';

export default function SmsOptInForm() {
  const [feedback, setFeedback] = useState(null);
  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (!['full_name', 'phone'].every(name => String(fields.get(name) || '').trim())) {
      setFeedback({ type: 'error', text: 'Please enter your name and mobile number.' });
      return;
    }
    event.currentTarget.reset();
    setFeedback({ type: 'success', text: 'Thanks! Our team will reach out to you soon.' });
  }

  return <form className="sms-form rv" onSubmit={submit} aria-labelledby="sms-form-title">
    <h2 id="sms-form-title">Sign up for SMS updates</h2>
    <p>Enter the mobile number you want updates on, then choose whether to opt in.</p>
    <fieldset>
      <label htmlFor="sms-name">Full name *</label><input id="sms-name" name="full_name" autoComplete="name" placeholder="Your full name" required maxLength={120}/>
      <label htmlFor="sms-phone">Mobile number *</label><input id="sms-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your mobile number" required maxLength={40}/>
      <label htmlFor="sms-email">Email (optional)</label><input id="sms-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254}/>
      <div className="sms-consent"><input id="sms-opt-in" name="sms_consent" type="checkbox" aria-describedby="sms-consent-note"/><div><label htmlFor="sms-opt-in"><strong>SMS consent (optional).</strong> {smsConsentText}</label><p id="sms-consent-note">For assistance, <Link to={contactPath}>contact us</Link>. See our <Link to={privacyPath}>Privacy Policy</Link> and <Link to={termsPath}>Terms &amp; Conditions</Link>.</p></div></div>
      <button className="sms-button" type="submit">Subscribe to SMS updates</button>
    </fieldset>
    {feedback && <FormFeedback message={feedback.text} error={feedback.type === 'error'}/>}
  </form>;
}
