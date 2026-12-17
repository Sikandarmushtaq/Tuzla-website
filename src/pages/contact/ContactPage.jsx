import React, { useEffect, useRef } from 'react';
import { useRouteAnimations } from '../../hooks/useRouteAnimations';
import ContactForm from './components/ContactForm';
import ContactVisual from './components/ContactVisual';
import './ContactPage.css';

export default function ContactPage() {
  const root = useRef(null);
  useRouteAnimations(root, true);
  useEffect(() => {
    const previous = document.title;
    document.title = 'Contact Us | Tuzla Transport LLC';
    return () => { document.title = previous; };
  }, []);
  return (
    <main className="contact-page" ref={root}>
      <div className="rail" aria-hidden="true"><div className="rt" /></div>
      <section className="contact-section" aria-labelledby="contact-title">
        <div className="contact-heading">
          
          <h1 id="contact-title" className="rv">Contact <em>Us.</em></h1>
          <p className="lead rv">Every inquiry will be answered here.</p>
        </div>
        <div className="contact-grid">
          <div className="rv"><ContactForm /></div>
          <div className="rv"><ContactVisual /></div>
        </div>
      </section>
    </main>
  );
}
