import React from 'react';
import { Link } from 'react-router-dom';
import { privacyPath, termsPath } from '../../../constants/routes';
import { smsConsentText, smsConsentVersion } from '../data';

export default function SmsConsentField({ id, standalone = false }) {
  return (
    <div className={standalone ? 'sms-consent' : 'consent field-wide'}>
      <input id={id} type="checkbox" name="sms_consent" value="true" defaultChecked={false} aria-describedby={id + '-policies'} />
      <div>
        <input type="hidden" name="sms_consent_version" value={smsConsentVersion} />
        <label htmlFor={id}><strong>SMS consent (optional).</strong> {smsConsentText}</label>
        <p id={id + '-policies'}>Please review our <Link to={privacyPath}>Privacy Policy</Link> and <Link to={termsPath}>SMS Terms &amp; Conditions</Link>.</p>
      </div>
    </div>
  );
}
