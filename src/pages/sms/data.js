// Configure only after the SMS provider and consent workflow are operational.
export const smsPhone = (process.env.REACT_APP_SMS_PHONE || '').trim();
export const smsJoinEnabled = process.env.REACT_APP_SMS_JOIN_ENABLED === 'true' && Boolean(smsPhone);
export const smsConsentVersion = 'tuzla-service-sms-v1';
export const smsConsentText = 'By providing your phone number and checking this box, you agree to receive SMS messages from Tuzla Transport LLC, including reservation confirmations, pickup and return reminders where applicable, freight updates, account and billing notifications, and customer-care replies. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase or rental. Your mobile number and SMS opt-in consent will not be shared with or sold to third parties or affiliates for marketing or promotional purposes.';
export const programTerms = [
 ['Program name', 'Tuzla Transport LLC SMS Updates'],
 ['Message types', 'Reservation confirmations, pickup and return reminders where applicable, freight updates, account and billing notifications, and customer-care replies. No marketing or promotional messages under this program.'],
 ['Frequency', 'Message frequency varies with your activity. The proposed program limit is up to 10 messages per month.'],
 ['Cost', 'Message and data rates may apply according to your mobile carrier plan.'],
 ['Opt out', 'Reply STOP to any message at any time. You should receive a final confirmation and no further program messages unless you opt in again.'],
 ['Help', 'Reply HELP to a message or use our Contact Us page for assistance.'],
 ['Privacy', 'Your mobile number and SMS consent will not be shared with or sold to third parties or affiliates for marketing or promotional purposes.'],
 ['Carriers', 'Delivery depends on your mobile network. Carriers are not liable for delayed or undelivered messages.']
];
export const sampleMessages = [
 ['Opt-in confirmation', 'Tuzla Transport LLC: You have agreed to receive service SMS updates. Message frequency varies. Message and data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.'],
 ['Reservation confirmation', 'Tuzla Transport LLC: Your reservation is confirmed. Please contact our team for pickup details. Reply STOP to opt out, HELP for help.'],
 ['Pickup or return reminder', 'Tuzla Transport LLC: Reminder — your scheduled pickup or return is approaching. Contact our team for assistance. Reply STOP to opt out, HELP for help.'],
 ['Billing notification', 'Tuzla Transport LLC: Your invoice is ready. Contact our team with questions. Message and data rates may apply. Reply STOP to opt out, HELP for help.'],
 ['Reply to HELP', 'Tuzla Transport LLC: For help, visit our Contact Us page. Message frequency varies. Message and data rates may apply. Reply STOP to opt out.'],
 ['Reply to STOP', 'Tuzla Transport LLC: You have been unsubscribed and will receive no further program messages unless you opt in again.']
];