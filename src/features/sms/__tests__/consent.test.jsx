import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SmsConsentField from '../components/SmsConsentField';
import SmsOptInForm from '../components/SmsOptInForm';
import ContactForm from '../../contact/components/ContactForm';

const renderInRouter = component => render(<MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}>{component}</MemoryRouter>);

test('consent is optional, unchecked by default, labeled, and links to both policies', () => {
  renderInRouter(<form><SmsConsentField id="test-sms"/></form>);
  const checkbox = screen.getByRole('checkbox', {name: /SMS consent \(optional\)/i});
  expect(checkbox.checked).toBe(false);
  expect(checkbox.required).toBe(false);
  expect(screen.getByRole('link', {name:'Privacy Policy'}).getAttribute('href')).toBe('/privacy-policy');
  expect(screen.getByRole('link', {name:'SMS Terms & Conditions'}).getAttribute('href')).toBe('/terms-and-conditions');
  fireEvent.click(checkbox);
  expect(checkbox.checked).toBe(true);
});

test.each([false,true])('contact form retains static submit behavior with consent %s', checked => {
  renderInRouter(<ContactForm/>);
  fireEvent.change(screen.getByLabelText(/Full name/i),{target:{value:'Test User'}});
  fireEvent.change(screen.getByLabelText(/Email address/i),{target:{value:'test@example.com'}});
  fireEvent.change(screen.getByLabelText(/^Phone number/i),{target:{value:'5550100'}});
  fireEvent.change(screen.getByLabelText(/Subject/i),{target:{value:'General Inquiry'}});
  fireEvent.change(screen.getByLabelText(/^Message/i),{target:{value:'Test inquiry'}});
  const checkbox = screen.getByRole('checkbox');
  if (checked) fireEvent.click(checkbox);
  fireEvent.submit(screen.getByRole('button',{name:'Send Message'}).closest('form'));
  expect(screen.getByText('Thanks! Our team will reach out to you soon.')).toBeTruthy();
  expect(checkbox.checked).toBe(false);
  expect(screen.getByLabelText(/Full name/i).value).toBe('');
});

test.each([false,true])('SMS form retains static submit behavior with consent %s', checked => {
  renderInRouter(<SmsOptInForm/>);
  fireEvent.change(screen.getByLabelText(/Full name/i),{target:{value:'Test User'}});
  fireEvent.change(screen.getByLabelText(/Mobile number/i),{target:{value:'5550100'}});
  const checkbox = screen.getByRole('checkbox');
  if (checked) fireEvent.click(checkbox);
  fireEvent.submit(screen.getByRole('button',{name:'Subscribe to SMS updates'}).closest('form'));
  expect(screen.getByText('Thanks! Our team will reach out to you soon.')).toBeTruthy();
  expect(checkbox.checked).toBe(false);
});
