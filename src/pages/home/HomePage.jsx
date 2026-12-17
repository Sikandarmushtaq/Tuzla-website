import { Link } from 'react-router-dom';
import React, { useRef } from 'react';
import { contactPath } from '../../navigation/paths';
import HeroSection3D from './components/HeroSection3D.jsx';
import TechnologyNetwork3D from './components/TechnologyNetwork3D.jsx';
import { useRouteAnimations } from '../../hooks/useRouteAnimations.js';

export default function HomePage({ ready, sceneEnabled, onSceneReady }) {
  const root = useRef(null);
  useRouteAnimations(root, ready);
  return (
    <div ref={root}>

<main><div className="rail" aria-hidden="true"><div className="rt"></div></div><HeroSection3D ready={sceneEnabled} onSceneReady={onSceneReady} />
<section id="tech" className="sec"><p className="ey rv">OUR TECHNOLOGY ADVANTAGE</p><div className="tg"><article className="tc rv"><i>01</i><h3>Cloud Based TMS</h3><p>Gain access to our industry-leading cloud-based transportation management system (TMS), built to optimize your network and deliver cost savings and operational efficiencies.</p></article><article className="tc rv"><i>02</i><h3>Real-Time Analytics &amp; Reporting</h3><p>Gain visibility into your shipments with advanced tracking, data insights, and reporting tools that help you optimize your freight strategy.</p></article><article className="tc rv"><i>03</i><h3>Optimized Load Planning</h3><p>Our brokerage services focus on strategic freight planning, ensuring efficient routing, cost savings, and timely deliveries across the United States.</p></article><article className="tc rv"><i>04</i><h3>Flexible &amp; Scalable Capacity</h3><p>We adapt to your business's evolving freight demands, providing access to a wide range of carriers and flexible shipping options.</p></article><article className="tc rv"><i>05</i><h3>Dedicated Support &amp; Expertise</h3><p>Our experienced team works closely with you to manage shipments, negotiate rates, and resolve any issues, ensuring a seamless freight experience.</p></article><article className="tc rv"><i>06</i><h3>Technology-Driven Efficiency</h3><p>We utilize modern logistics technology to streamline operations, reducing costs and improving overall supply chain performance.</p></article></div></section>
<section id="tms" className="sec two"><div><p className="ey rv">TRANSPORTATION MANAGEMENT SYSTEM</p><h2 className="rv">Optimize Your Freight Operations</h2><p className="lead rv">We provide cutting-edge TMS solutions designed to streamline freight operations, optimize routing, and improve cost efficiency. Our technology-driven approach enhances visibility, automates processes, and delivers real-time data insights to ensure seamless transportation management.</p><ul className="ck"><li className="rv"><u>✓</u>Route optimization algorithms</li><li className="rv"><u>✓</u>Real-time shipment tracking</li><li className="rv"><u>✓</u>Automated freight auditing</li><li className="rv"><u>✓</u>Carrier performance analytics</li></ul></div><div className="vis rv"><div className="mf"><h5>BILL OF LADING · TMS-0427</h5><div><span>ROUTE</span><span>OPTIMIZED</span></div><div><span>TRACKING</span><span>LIVE</span></div><div><span>FREIGHT AUDIT</span><span>AUTOMATED</span></div><div><span>CARRIER SCORE</span><span>A+</span></div><div className="stamp">APPROVED</div></div></div></section>
<section id="adv" className="sec two rev"><div className="vis rv"><TechnologyNetwork3D enabled={ready} /></div><div><p className="ey rv">ADVANCED TECHNOLOGY</p><h2 className="rv">Digital Transformation for Logistics</h2><p className="lead rv">Our cloud-based platform integrates seamlessly with your existing systems, providing a unified view of your supply chain. With AI-powered predictive analytics and automated workflows, we help you stay ahead of disruptions and capitalize on optimization opportunities.</p><div className="tags rv"><span>API Integrations</span><span>Predictive Analytics</span><span>Mobile Access</span></div></div></section>
<section id="soc" className="sec soc"><div className="badge rv"><b>US</b><span>DOT</span></div><div><p className="ey rv">CARRIER IDENTITY</p><h2 className="rv">Tuzla Transport LLC</h2><p className="lead rv">Based in Fort Worth, Texas. USDOT: 4139797 · MC: 1587031. Your trust is our strength.</p><Link className="btn rv" to={contactPath}>Learn More</Link></div></section>
<section id="why" className="sec why-section" aria-labelledby="why-title">
      <p className="ey rv">WHY CHOOSE TUZLA</p>
      <h2 className="rv" id="why-title">Our commitment to excellence and innovation sets us apart in the logistics industry</h2>
      <div className="why-grid">
        <article className="why-card rv">
          <div className="why-card__top">
            <span className="why-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l4-4 4 2 3-2 7 5M3 11l4 6 3-2 4 4 3-2 4-5M9 9l4 4a2 2 0 0 0 3-2l-2-2"/><path d="M2 8l3-2 4 7-3 2zM22 8l-3-2-4 7 3 2z"/></svg></span>
            <span className="why-card__number" aria-hidden="true">01 / 06</span>
          </div>
          <h3>Strategic Partnership</h3>
          <p>The Tuzla team is committed to your success. We leverage our expertise to solve logistics challenges, ensuring efficiency and results-driven solutions.</p>
          <span className="why-card__rule" aria-hidden="true" />
        </article>
        <article className="why-card rv">
          <div className="why-card__top">
            <span className="why-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h12v11H3zM15 10h4l3 4v3h-7M3 9h9M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg></span>
            <span className="why-card__number" aria-hidden="true">02 / 06</span>
          </div>
          <h3>Optimized Capacity</h3>
          <p>Instead of just maximizing volume, Tuzla focuses on the right capacity for your freight. Trust our vetted carrier network for secure, reliable transportation.</p>
          <span className="why-card__rule" aria-hidden="true" />
        </article>
        <article className="why-card rv">
          <div className="why-card__top">
            <span className="why-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4v5c0 5-4 8-8 9-4-1-8-4-8-9V7l8-4Z"/><path d="m8.5 12 2.3 2.3 4.7-5"/></svg></span>
            <span className="why-card__number" aria-hidden="true">03 / 06</span>
          </div>
          <h3>Industry Expertise</h3>
          <p>Every Tuzla specialist brings years of hands-on experience in freight management, providing proactive strategies to keep your supply chain moving smoothly.</p>
          <span className="why-card__rule" aria-hidden="true" />
        </article>
        <article className="why-card rv">
          <div className="why-card__top">
            <span className="why-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"><path d="M4 13v-2a8 8 0 0 1 16 0v2M4 12H3v6h4v-6H4ZM20 12h1v6h-4v-6h3ZM20 18c0 3-4 3-7 3"/><path d="M11 21h2"/></svg></span>
            <span className="why-card__number" aria-hidden="true">04 / 06</span>
          </div>
          <h3>24/7 Reliable Support</h3>
          <p>Need a last-minute update or after-hours assistance? Tuzla is here 24/7, ensuring your freight gets the attention it deserves—no matter the time.</p>
          <span className="why-card__rule" aria-hidden="true" />
        </article>
        <article className="why-card rv">
          <div className="why-card__top">
            <span className="why-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2"/></svg></span>
            <span className="why-card__number" aria-hidden="true">05 / 06</span>
          </div>
          <h3>Real-Time Visibility</h3>
          <p>From pickups to deliveries, stay informed with Tuzla's advanced tracking technology and personalized updates for full supply chain transparency.</p>
          <span className="why-card__rule" aria-hidden="true" />
        </article>
        <article className="why-card rv">
          <div className="why-card__top">
            <span className="why-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 2.5 2.5 3.5-.2.9 3.4L22 11l-2.2 2.8.2 3.5-3.4.9L14 21l-2-2-2 2-2.6-2.8-3.4-.9.2-3.5L2 11l3.1-2.3L6 5.3l3.5.2L12 3Z"/><path d="m8.5 12 2.3 2.3 4.7-5"/></svg></span>
            <span className="why-card__number" aria-hidden="true">06 / 06</span>
          </div>
          <h3>Trusted Integrity</h3>
          <p>More than a service—Tuzla is a long-term logistics partner. We build relationships on trust, reliability, and a shared commitment to delivering outstanding results.</p>
          <span className="why-card__rule" aria-hidden="true" />
        </article>
      </div>
    </section>
<section id="faq" className="sec two"><div><p className="ey rv">FREQUENTLY ASKED QUESTIONS</p><h2 className="rv">Find answers to common questions about our transportation management solutions</h2><Link className="btn rv" to={contactPath}>Contact Support</Link></div><div className="fq"><div className="q rv"><button type="button" aria-expanded="false" aria-controls="faq-answer-1">What are the benefits of a managed transportation solution?<s></s></button><div className="a" id="faq-answer-1"><p>You get one accountable partner for routing, carrier selection, rate negotiation and tracking, which lowers cost, reduces risk and frees your team to focus on the business.</p></div></div><div className="q rv"><button type="button" aria-expanded="false" aria-controls="faq-answer-2">What managed transportation services do you offer?<s></s></button><div className="a" id="faq-answer-2"><p>Full truckload, LTL, flatbed, temperature controlled, produce and expedited freight, all run through our cloud-based TMS with dedicated support.</p></div></div><div className="q rv"><button type="button" aria-expanded="false" aria-controls="faq-answer-3">Do managed transportation solutions really deliver cost savings?<s></s></button><div className="a" id="faq-answer-3"><p>Yes. Optimized load planning, carrier performance analytics and automated freight auditing remove wasted miles and billing errors that quietly inflate freight spend.</p></div></div></div></section>
<section id="voice" className="sec"><p className="ey rv">OUR COMMITMENT</p><blockquote className="rv"><q>Your Trust Is Our Strength</q><cite><b>Tuzla Transport LLC</b>Fort Worth, TX</cite></blockquote></section>
<section id="svc" className="sec"><p className="ey rv">OUR TRANSPORTATION SERVICES</p><h2 className="rv">Comprehensive solutions for all your freight transportation needs</h2><div className="sg"><Link className="sc rv" to={contactPath}><b>FTL</b><h3>Full Truckload (FTL)</h3><span>Learn more →</span></Link><Link className="sc rv" to={contactPath}><b>LTL</b><h3>Less-than-Truckload (LTL)</h3><span>Learn more →</span></Link><Link className="sc rv" to={contactPath}><b>FLT</b><h3>Flatbed</h3><span>Learn more →</span></Link><Link className="sc rv" to={contactPath}><b>TMP</b><h3>Temperature Controlled</h3><span>Learn more →</span></Link><Link className="sc rv" to={contactPath}><b>PRD</b><h3>Produce</h3><span>Learn more →</span></Link><Link className="sc rv" to={contactPath}><b>MGT</b><h3>Managed Transportation</h3><span>Learn more →</span></Link><Link className="sc rv" to={contactPath}><b>EXP</b><h3>Expedited</h3><span>Learn more →</span></Link></div></section>
<section id="contact" className="sec fin"><h2 className="rv">Ready to Optimize Your Logistics?</h2><p className="lead rv">Contact our team today to discuss how our transportation solutions can benefit your business.</p><Link className="btn big rv" to={contactPath}>Get a Free Quote</Link></section></main>

    </div>
  );
}