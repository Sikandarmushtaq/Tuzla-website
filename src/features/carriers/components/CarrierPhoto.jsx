import React, { useState } from 'react';
export default function CarrierPhoto({ file, alt, eager = false }) {
  const [failed, setFailed] = useState(false);
  return <figure className="carrier-photo">{failed ? <div role="status" className="carrier-photo-fallback">Image unavailable</div> : <img src={`/images/carriers/${file}`} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width="1600" height="1000" onError={() => setFailed(true)} />}</figure>;
}