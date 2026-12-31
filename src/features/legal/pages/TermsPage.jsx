import React from 'react';
import { Link } from 'react-router-dom';
import LegalPage from '../../../layouts/LegalLayout';
import { contactPath, privacyPath, quotePath, smsPath } from '../../../constants/routes';
import { company } from '../../../constants/company';

const sections = [
  {id:'introduction',title:'1. Introduction',body:<p>Welcome to {company.name}. By accessing or using our services, including receiving SMS communications, you agree to comply with and be bound by these Terms and Conditions. If you do not agree with these terms, please do not engage with our services.</p>},
  {id:'sms',title:'2. Consent for SMS Communication',body:<p>By providing your consent to receive SMS communications, you acknowledge and agree to receive text messages from {company.name} at the phone number you provide. Information obtained as part of the SMS consent process will not be shared with third parties.</p>},
  {id:'types',title:'3. Types of SMS Communications',body:<><p>If you have consented to receive text messages, you may receive SMS communications related to the following:</p><ul>
    <li>Customers and Guests: Updates regarding your orders, deliveries, or other relevant information.</li>
    <li>Job Applicants: Information about your application status, onboarding materials, or other employment-related updates.</li>
    <li>Appointment reminders</li>
    <li>Follow-up messages</li>
    <li>Billing inquiries (if applicable)</li>
  </ul></>},
  {id:'opt-in',title:'4. Opt-In Method:',body:<><p>You may opt-in to receive SMS messages in the following ways whichever is applicable:</p><p>By completing a website form and voluntarily checking the SMS consent checkbox.</p><p>SMS consent is optional and is not a condition of purchase. The checkbox is not preselected.</p></>},
  {id:'disclosures',title:'5. Standard Messaging Disclosures',body:<ul>
    <li>Message and data rates may apply.</li>
    <li>You can opt out at any time by texting "STOP."</li>
    <li>For assistance, text "HELP" " to any text message or contact us directly at <a href={company.phoneHref}>{company.phone}</a> , you can email us at <a href={'mailto:'+company.email}>{company.email}</a> or visit our <Link to={privacyPath}>Privacy Policy</Link> and SMS Terms &amp; Conditions.</li>
    <li>Message frequency may vary.</li>
  </ul>},
  {id:'service-terms',title:'Additional Website and Service Terms',body:<><p>These terms also describe the use of the Tuzla Transport LLC website and freight transportation and logistics services. Freight services are subject to the applicable shipment or service agreement. Please also review our <Link to={privacyPath}>Privacy Policy</Link>.</p><p>No marketing or promotional messages are sent under this service SMS program. Carriers are not liable for delayed or undelivered messages.</p></>},
  {id:'services',title:'Freight transportation and logistics',body:<p>Tuzla Transport LLC provides freight transportation and logistics services. Service availability, shipment requirements and pickup and delivery arrangements depend on the applicable shipment and service agreement. For information about a shipment, contact our team.</p>},
  {id:'reservations',title:'Quotes, rates and payment',body:<p>You may use our <Link to={quotePath}>Request a Quote page</Link> to provide freight and shipment details. Quotes, agreed rates, payment terms and any applicable charges are subject to the relevant written freight or service agreement.</p>},
  {id:'shipment',title:'Shipment information and responsibilities',body:<p>Please provide accurate shipment details, including cargo information, pickup and delivery locations, and any special handling requirements. Freight handling, transportation arrangements and the responsibilities of each party are governed by the applicable service agreement.</p>},
  {id:'liability',title:'Insurance and liability',body:<p>Applicable insurance requirements, cargo claims, liability and any service-specific conditions are determined by the relevant shipment or service agreement and applicable law.</p>},
  {id:'website',title:'Website use',body:<p>Do not misuse the website, attempt unauthorized access, scrape content or submit false information. Website content owned by or licensed to Tuzla Transport LLC may not be reproduced without permission. Third-party logos remain the trademarks of their owners and are used for identification only; no endorsement is implied.</p>},
  {id:'law',title:'Governing law',body:<p>The governing law and dispute-resolution venue for a freight or service agreement are those specified in the applicable agreement, subject to applicable law.</p>},
  {id:'changes',title:'Changes to these terms',body:<p>We may update these Terms from time to time. Changes apply as permitted by law and the applicable agreement.</p>},
  {id:'contact',title:'Contact',body:<><p>Questions about these Terms? Contact {company.name}, {company.address}, via our <Link to={contactPath}>Contact Us page</Link>, email <a href={`mailto:${company.email}`}>{company.email}</a>, or call <a href={company.phoneHref}>{company.phone}</a>.</p><p><Link to={privacyPath}>Privacy Policy</Link> · <Link to={smsPath}>SMS Updates</Link></p></>}
];

export default function TermsPage(){
  return <LegalPage kind="terms" title="SMS Terms and Conditions" intro="SMS Terms of Use and additional website and freight service terms." lastUpdated="December 30, 2026" sections={sections}/>;
}
