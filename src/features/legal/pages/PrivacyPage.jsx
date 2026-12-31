import React from 'react';
import LegalPage from '../../../layouts/LegalLayout';
import { company } from '../../../constants/company';

const sections = [
  {id:'collection', title:'Information We Collect', body:<>
    <p>We may collect the following types of information from you:</p>
    <p><strong>Personal Information:</strong> When you contact us through our Website, phone, or email, we may collect personal information that you provide, including your full name, phone number, email address, and mailing address.</p>
    <p><strong>Automatically Collected Information:</strong> When you visit our Website, we may automatically collect certain information about your device and usage, including IP address, browser type, operating system, referring URLs, and pages viewed.</p>
  </>},
  {id:'use', title:'How We Use Your Information', body:<>
    <p>We use the information we collect for the following purposes:</p>
    <p><strong>To Communicate with You:</strong> We use your contact information to respond to your inquiries, provide freight transportation and logistics services, send administrative information, and keep you informed about your shipment or our services.</p>
    <p><strong>Legal Compliance:</strong> We may use your information to comply with applicable laws, regulations, or legal obligations, including responding to subpoenas, court orders, or legal requests.</p>
  </>},
  {id:'sharing', title:'Information Sharing and Disclosure', body:<>
    <p>SMS consent is not shared with third parties for marketing purposes.</p>
    <p><strong>SMS consent will not be shared to any third parties for marketing purposes. No mobile opt-in data will be shared.</strong></p>
    <p>We do not sell or rent your personal information to third parties. We do not sell, rent, release, or transfer your SMS consent or phone number to any third party for any third party marketing purposes. We may share your information in the following circumstances:</p>
    <p><strong>Service Providers:</strong> We may share your information with our service providers who perform services on our behalf, such as marketing, customer services, or technical support. These service providers are contractually obligated to protect your information and use it only for services they provide.</p>
    <p><strong>Legal Requirements:</strong> We may disclose your information if required by law, regulation, or legal process, or if we believe disclosure is necessary to protect our rights, property, or the safety of our users or others.</p>
  </>},
  {id:'security', title:'Data Security', body:<p>We implement reasonable security measures to protect your personal information from unauthorized access, use, disclosure, alteration, or destruction. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.</p>},
  {id:'rights', title:'Your Rights and Choices', body:<>
    <p><strong>Opting Out:</strong> You may opt out of receiving marketing communications from us by following the instructions in those communications or contacting us directly. If you opt out, we may still send you non-promotional communications related to your freight transportation and logistics services or our ongoing business relationship.</p>
    <p><strong>Access and Update Information:</strong> You have the right to access, update, or correct your personal information. To do so, please contact us using the information provided below.</p>
  </>},
  {id:'third-party', title:'Third-Party Websites', body:<p>Our Website may contain links to third-party websites. We are not responsible for the privacy practices or content of these third-party sites. We encourage you to review the privacy policies of any third-party websites you visit.</p>},
  {id:'children', title:'Children’s Privacy', body:<p>Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have inadvertently collected personal information from a child under 13, we will take steps to delete such information.</p>},
  {id:'changes', title:'Changes to This Privacy Policy', body:<p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated “Last Updated” date. We encourage you to review this Privacy Policy periodically for any updates.</p>},
  {id:'contact', title:'Contact Us', body:<>
    <p>If you have any questions or concerns about this Privacy Policy or our privacy practices, please contact us at:</p>
    <p>{company.name}</p>
    <p>{company.address}</p>
    <p><a href={company.phoneHref}>{company.phone}</a><br/><a href={'mailto:'+company.email}>{company.email}</a><br/><a href={'mailto:'+company.secondaryEmail}>{company.secondaryEmail}</a></p>
  </>}
];

export default function PrivacyPage(){
  const website = typeof window !== 'undefined' ? window.location.host : 'this website';
  return <LegalPage kind="privacy" title="Privacy Policy" intro={`${company.name} (“we”, “our”, or “us”) is committed to protecting your privacy. This Privacy Policy describes how we collect, use, disclose, and protect your information when you visit our website, ${website} (“Website”), or interact with us in any other manner.`} lastUpdated="December 30, 2026" sections={sections}/>;
}
