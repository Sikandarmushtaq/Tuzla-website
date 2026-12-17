import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { mountEagleScene } from './EagleScene';
import './LoadingScreen.css';

const LOGO = `${process.env.PUBLIC_URL || ''}/logo.png`;
function LoadingScreen({ leaving, onFinish, onSkip }) {
  const stage = useRef(null);
  const title = useRef(null);
  const [status, setStatus] = useState('flying');
  const complete = useCallback(() => {
    setStatus('done');
    onFinish();
  }, [onFinish]);
  const fallback = useCallback(() => setStatus('fallback'), []);
  useEffect(() => {
    if (leaving || status !== 'flying') return undefined;
    if (!stage.current || !title.current) return undefined;
    try { return mountEagleScene(stage.current, title.current, complete, fallback); }
    catch (error) { console.warn('Eagle intro fallback:', error); fallback(); return undefined; }
  }, [leaving, status, complete, fallback]);
  useEffect(() => {
    if (status !== 'fallback' || leaving) return undefined;
    const timer = window.setTimeout(complete, 900);
    return () => window.clearTimeout(timer);
  }, [status, leaving, complete]);

  return (
    <div className={`eagle-cinema${leaving ? ' eagle-cinema--leaving' : ''}`}>
      <div className="eagle-cinema__glow" aria-hidden="true" />
      <div className="eagle-cinema__brand">
        <div className="eagle-cinema__wordmark" ref={title}>Tuzla</div>
        <div className="eagle-cinema__company">Transport LLC</div>
        <div className="eagle-cinema__rule" aria-hidden="true" />
        <p className="eagle-cinema__motto">Your Trust Is Our Strength</p>
        <p className="eagle-cinema__eyebrow">Fort Worth, Texas</p>
        <p className="eagle-cinema__credit">
         
        </p>
      </div>
      <div className="eagle-cinema__stage" ref={stage} aria-hidden="true" />
      {status === 'fallback' && <img className="eagle-cinema__fallback" src={LOGO} alt="" />}
      <div className="eagle-cinema__foot">
        <span className="eagle-cinema__status" role="status"><i aria-hidden="true" />{status === 'done' ? 'Preparing the road ahead' : 'Preparing your journey'}</span>
        <button className="eagle-cinema__skip" type="button" onClick={onSkip} disabled={leaving}>Skip intro <span aria-hidden="true">↗</span></button>
      </div>
    </div>
  );
}
export default memo(LoadingScreen);