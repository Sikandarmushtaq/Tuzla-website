import { Link } from 'react-router-dom';
import React, { useEffect, useRef } from 'react';
import { useRouteAnimations } from '../hooks/useRouteAnimations';
import { contactPath, privacyPath, termsPath } from '../constants/routes';
import '../features/legal/styles/LegalPage.css';
export default function LegalLayout({ title, intro, sections, kind, lastUpdated }) {
  const root = useRef(null);
  useRouteAnimations(root, true);
  useEffect(() => { const old = document.title; document.title = `${title} | Tuzla Transport LLC`; return () => { document.title = old; }; }, [title]);
  return <main className="legal-page" ref={root}><header className="legal-heading rv"><h1>{title}</h1><p>{intro}</p>{lastUpdated && <p>Last updated: {lastUpdated}</p>}</header><div className="legal-layout"><nav className="legal-index" aria-label="On this page"><h2>Contents</h2>{sections.map(({id,title}) => <a key={id} href={`#${id}`}>{title}</a>)}</nav><div className="legal-body">{sections.map(({id,title,body}) => <section className="legal-section rv" id={id} key={id}><h2>{title}</h2>{body}</section>)}<div className="legal-related"><Link to={contactPath}>Contact Us</Link><Link to={kind === 'privacy' ? termsPath : privacyPath}>{kind === 'privacy' ? 'SMS Terms and Conditions' : 'Privacy Policy'}</Link></div></div></div></main>;
}