import React, { useEffect, useRef } from 'react';
import { useRouteAnimations } from '../../../hooks/useRouteAnimations';
import SmsOptInForm from '../components/SmsOptInForm';
import SmsProgram from '../components/SmsProgram';
import SmsSamples from '../components/SmsSamples';
import '../styles/SmsUpdatesPage.css';
export default function SmsUpdatesPage() {
  const root = useRef(null);
  useRouteAnimations(root, true);
  useEffect(() => { const previous = document.title; document.title = 'SMS Updates | Tuzla Transport LLC'; return () => { document.title = previous; }; }, []);
  return <main className="sms-page" ref={root}>
    <section className="sms-hero"><div className="sms-wrap"><h1 className="rv">Reservation &amp; pickup <em>updates, by text.</em></h1><p className="rv">Choose to receive service text messages from Tuzla Transport LLC about your freight activity and reservations where applicable. Consent is optional, and you can stop at any time by replying STOP once enrolled.</p></div></section>
    <section className="sms-section"><div className="sms-wrap" style={{ maxWidth: 680 }}><SmsOptInForm/></div></section>
    <SmsProgram/><SmsSamples/>
  </main>;
}