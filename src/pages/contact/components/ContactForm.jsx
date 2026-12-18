import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { privacyPath, termsPath } from '../../../navigation/paths';

const privacyUrl = privacyPath;
const termsUrl = termsPath;


export default function ContactForm() {
  const [feedback, setFeedback] = useState(null);
  function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (!['full_name', 'phone', 'email', 'message'].every(name => String(fields.get(name) || '').trim())) {
      setFeedback({ type: 'error', text: 'Please complete all required fields.' });
      return;
    }
    event.currentTarget.reset();
    setFeedback({ type: 'success', text: 'Thanks! Our team will reach out to you soon.' });
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-title">
      
      <h2 id="contact-form-title">Send an inquiry</h2>
      <p className="contact-form__intro">Fields marked * are required.</p>
      <fieldset className="contact-form__fields">
        <div className="contact-field"><label htmlFor="contact-name">Full Name *</label><input id="contact-name" name="full_name" autoComplete="name" placeholder="Your full name" required maxLength={120} /></div>
        <div className="contact-field"><label htmlFor="contact-phone">Phone Number *</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required maxLength={40} /></div>
        <div className="contact-field"><label htmlFor="contact-email">Email *</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></div>
        <div className="contact-field"><label htmlFor="contact-company">Company Name (if any)</label><input id="contact-company" name="company_name" autoComplete="organization" placeholder="Your company name" maxLength={160} /></div>
        <div className="contact-field"><label htmlFor="contact-message">Message *</label><textarea id="contact-message" name="message" rows={3} placeholder="Tell us about your inquiry..." required maxLength={5000} /></div>
        <div className="contact-consent">
          <input id="contact-sms" name="sms_consent" type="checkbox" aria-describedby="contact-sms-note" />
          <div><label htmlFor="contact-sms">I agree to receive service SMS messages related to logistics, dispatch, reservations where applicable, account and billing notifications, and customer care from Tuzla Transport LLC at the phone number provided above.</label>
          <p id="contact-sms-note">Message frequency may vary. Message and data rates may apply. Reply HELP for assistance or STOP to opt out. SMS consent is optional and is not a condition of purchase. Your mobile number and SMS opt-in consent will not be shared with or sold to third parties or affiliates for marketing or promotional purposes. {privacyUrl && <Link to={privacyUrl}>Privacy Policy</Link>}{privacyUrl && termsUrl && ' and '}{termsUrl && <Link to={termsUrl}>Terms and Conditions</Link>}</p></div>
        </div>
        <button className="btn contact-submit" type="submit">Submit Inquiry</button>
      </fieldset>
      {feedback && <p className={`contact-feedback contact-feedback--${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'}>{feedback.text}</p>}
    </form>
  );
}