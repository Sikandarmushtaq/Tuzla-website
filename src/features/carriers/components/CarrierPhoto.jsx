import React, { useState } from 'react';
export default function CarrierPhoto({ file, alt, eager = false, position = 'center' }) {
  const [failed, setFailed] = useState(false);
  const src = file.startsWith('/') ? file : `/images/carriers/${file}`;
  return <figure className="carrier-photo">{failed ? <div role="status" className="carrier-photo-fallback">Image unavailable</div> : <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width="1600" height="1000" style={{ objectPosition: position }} onError={() => setFailed(true)} />}</figure>;
}