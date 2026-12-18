import React from 'react';
import { sampleMessages } from '../data';
export default function SmsSamples() {
  return <section className="sms-section sms-samples"><div className="sms-wrap sms-sample-grid"><div className="rv"><h2>What our texts look like.</h2><p>Illustrative service messages identify Tuzla Transport LLC and explain how to stop receiving updates. These are examples, not messages sent by this website.</p></div><div className="sms-message-list">{sampleMessages.map(([title, text]) => <article className="sms-message rv" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}