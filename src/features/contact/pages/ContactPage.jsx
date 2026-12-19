import React from 'react';
import ContactForm from '../components/ContactForm';
import ContactVisual from '../components/ContactVisual';
import PageHero from '../../../components/shared/PageHero';
import usePageTitle from '../../../hooks/usePageTitle';
export default function ContactPage(){usePageTitle('Contact Us');return <main><PageHero title="Contact Us" description="Questions about freight, shipping or working with Tuzla? Let’s start a conversation."/><section className="section section-tint"><div className="container form-layout"><ContactForm/><ContactVisual/></div></section></main>}
