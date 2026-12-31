import { company } from '../../constants/company';
export const smsConsentVersion = 'tuzla-service-sms-v4';
export const smsConsentText = 'Yes, I consent to receive automated text messages, including shipment confirmations, pickup and delivery reminders, logistics, dispatch and freight updates, appointment reminders, follow-up messages, account and billing notifications, customer-care replies, and employment-related updates (where applicable), from Tuzla Transport LLC at the phone number provided. Consent is optional and not a condition of purchase. Msg & data rates may apply. Msg frequency varies. Reply STOP to cancel or HELP for help. For assistance, call 817-647-0793 or email Info@tuzlat.com.';
export const programTerms = [
 ['Program name', 'Tuzla Transport LLC SMS Updates'],
 ['Message types', 'Conversational and informational messages, including shipment confirmations, pickup and delivery reminders, logistics, dispatch and freight updates, account and billing notifications, customer-care replies, appointment reminders, follow-up messages, and employment-related updates where applicable. No marketing or promotional messages under this program.'],
 ['Opt-in method', 'Website forms only. Enter your mobile number and optionally check the SMS consent box. Consent is not required to submit an inquiry.'],
 ['Frequency', 'Message frequency may vary.'],
 ['Cost', 'Message and data rates may apply according to your mobile carrier plan.'],
 ['Opt out', 'Reply STOP to any message at any time. You should receive a final confirmation and no further program messages unless you opt in again.'],
 ['Help', `Reply HELP for assistance, call ${company.phone} or email ${company.email}.`],
 ['Privacy', 'No mobile opt-in or text message consent will be shared with third parties or affiliates.'],
 ['Carriers', 'Delivery depends on your mobile network. Carriers are not liable for delayed or undelivered messages.']
];
export const sampleMessages = [
 ['Opt-in confirmation', 'Tuzla Transport LLC: You have agreed to receive service SMS updates. Message frequency varies. Message and data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.'],
 ['Shipment confirmation', 'Tuzla Transport LLC: Your shipment is confirmed. Please contact our team for pickup details. Reply STOP to opt out, HELP for help.'],
 ['Pickup or delivery reminder', 'Tuzla Transport LLC: Reminder — your scheduled pickup or delivery is approaching. Contact our team for assistance. Reply STOP to opt out, HELP for help.'],
 ['Billing notification', 'Tuzla Transport LLC: Your invoice is ready. Contact our team with questions. Message and data rates may apply. Reply STOP to opt out, HELP for help.'],
 ['Reply to HELP', `Tuzla Transport LLC: For help, call ${company.phone} or email ${company.email}. Msg & data rates may apply. Reply STOP to opt out.`],
 ['Reply to STOP', 'Tuzla Transport LLC: You have been unsubscribed and will receive no further program messages unless you opt in again.']
];