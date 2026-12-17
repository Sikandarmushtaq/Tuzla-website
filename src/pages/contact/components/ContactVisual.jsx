import React, { useState } from 'react';



export default function ContactVisual() {
  const [missing, setMissing] = useState(false);
  const imageUrl = "/images/contact/contact-truck.png";
  return (
    <aside className="contact-visual" aria-label="About Tuzla Transport">
      <figure className="contact-photo">
        {missing ? <p className="contact-image-error" role="status">Truck image unavailable. Check the image file path.</p> :
          <img src={imageUrl} alt="Freight semi-truck on a highway" width="1600" height="1000" decoding="async" onError={() => setMissing(true)} />}
      </figure>
      <div className="contact-identity">
        <h2>Let's move forward.</h2>
        <p>For freight inquiries, logistics support and transportation solutions, our team is ready to help.</p>
        <dl><div><dt>LOCATION</dt><dd>Fort Worth, Texas</dd></div><div><dt>USDOT</dt><dd>4139797</dd></div><div><dt>MC</dt><dd>1587031</dd></div></dl>
      </div>
    </aside>
  );
}
