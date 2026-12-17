import { Link } from 'react-router-dom';
import React, { useRef, useState } from 'react';
import { privacyPath, termsPath } from '../../../navigation/paths';

const endpoint = (process.env.REACT_APP_CONTACT_API_URL || '').trim();
const privacyUrl = privacyPath;
const termsUrl = termsPath;
const smsAvailable = Boolean(endpoint && privacyUrl && termsUrl);

export default function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const sending = useRef(false);
  async function handleSubmit(event) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = {
      full_name: String(fields.get('full_name') || '').trim(),
      phone: String(fields.get('phone') || '').trim(),
      email: String(fields.get('email') || '').trim(),
      company_name: String(fields.get('company_name') || '').trim(),
      message: String(fields.get('message') || '').trim(),
      sms_consent: smsAvailable && fields.get('sms_consent') === 'on',
    };
    if (!payload.full_name || !payload.phone || !payload.email || !payload.message) {
      setFeedback({ type: 'error', text: 'Please complete all required fields.' });
      return;
    }
    if (!endpoint) {
      setFeedback({ type: 'error', text: 'Online submission is not configured yet. Your message has not been sent.' });
      return;
    }
    sending.current = true;
    setBusy(true);
    setFeedback(null);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: controller.signal });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      setFeedback({ type: 'success', text: 'Thank you. Your inquiry has been submitted.' });
    } catch {
      setFeedback({ type: 'error', text: 'We could not confirm submission. Please try again later.' });
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
      setBusy(false);
    }
  }
  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-title">
      
      <h2 id="contact-form-title">Send an inquiry</h2>
      <p className="contact-form__intro">Fields marked * are required.</p>
      <fieldset disabled={busy} className="contact-form__fields">
        <div className="contact-field"><label htmlFor="contact-name">Full Name *</label><input id="contact-name" name="full_name" autoComplete="name" placeholder="Your full name" required maxLength={120} /></div>
        <div className="contact-field"><label htmlFor="contact-phone">Phone Number *</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required maxLength={40} /></div>
        <div className="contact-field"><label htmlFor="contact-email">Email *</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></div>
        <div className="contact-field"><label htmlFor="contact-company">Company Name (if any)</label><input id="contact-company" name="company_name" autoComplete="organization" placeholder="Your company name" maxLength={160} /></div>
        <div className="contact-field"><label htmlFor="contact-message">Message *</label><textarea id="contact-message" name="message" rows={3} placeholder="Tell us about your inquiry..." required maxLength={5000} /></div>
        <div className="contact-consent">
          <input id="contact-sms" name="sms_consent" type="checkbox" disabled={!smsAvailable} aria-describedby="contact-sms-note" />
          <div><label htmlFor="contact-sms">I agree to receive SMS messages related to logistics and dispatch from Tuzla Transport LLC at the phone number provided above.</label>
          <p id="contact-sms-note">Message frequency may vary. Message and data rates may apply. Reply HELP for assistance or STOP to opt out. SMS consent is optional and is not a condition of purchase. {privacyUrl && <Link to={privacyUrl}>Privacy Policy</Link>}{privacyUrl && termsUrl && ' and '}{termsUrl && <Link to={termsUrl}>Terms and Conditions</Link>}{!smsAvailable && <span className="contact-consent__note"> SMS opt-in is unavailable until the submission service and policy links are configured.</span>}</p></div>
        </div>
        <button className="btn contact-submit" type="submit">{busy ? 'Sending…' : 'Submit Inquiry'}</button>
      </fieldset>
      {feedback && <p className={`contact-feedback contact-feedback--${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'}>{feedback.text}</p>}
    </form>
  );
}