import React, { useState } from 'react';
import FormFeedback from '../../../components/ui/FormFeedback';
import SmsConsentField from './SmsConsentField';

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
      <SmsConsentField id="sms-opt-in" standalone/>
      <label htmlFor="sms-email">Email (optional)</label><input id="sms-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254}/>
      <button className="sms-button" type="submit">Subscribe to SMS updates</button>
    </fieldset>
    {feedback && <FormFeedback message={feedback.text} error={feedback.type === 'error'}/>}
  </form>;
}
