import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import HomePage from './HomePage.jsx';
import SiteLayout from '../../components/layout/SiteLayout.jsx';
import LoadingScreen from '../../components/loading/LoadingScreen.jsx';

const FADE_MS = 420;
const MAX_WAIT_MS = 6500;

export default function HomeExperience() {
  const [phase, setPhase] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'ready' : 'intro');
  const [sceneReady, setSceneReady] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const pageRef = useRef(null);
  const dismiss = useCallback(() => setPhase(p => p === 'intro' ? 'leaving' : p), []);
  const onFinish = useCallback(() => setIntroDone(true), []);
  const onSceneReady = useCallback(() => setSceneReady(true), []);
  const locked = phase !== 'ready';
  // Keep the two WebGL renderers from running simultaneously during the intro.
  const sceneEnabled = introDone || phase !== 'intro';

  useLayoutEffect(() => {
    if (pageRef.current) pageRef.current.inert = locked;
    if (!locked) return undefined;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = oldOverflow; };
  }, [locked]);
  useEffect(() => {
    if (phase === 'intro' && introDone && sceneReady) dismiss();
  }, [phase, introDone, sceneReady, dismiss]);
  useEffect(() => {
    if (phase !== 'intro') return undefined;
    const timer = window.setTimeout(dismiss, MAX_WAIT_MS);
    return () => window.clearTimeout(timer);
  }, [phase, dismiss]);
  useEffect(() => {
    if (phase !== 'leaving') return undefined;
    const timer = window.setTimeout(() => setPhase('ready'), FADE_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);
  useEffect(() => {
    if (phase !== 'ready' || !window.location.hash) return undefined;
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return undefined;
    const frame = requestAnimationFrame(() => target.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [phase]);
  return (
    <>
      <div ref={pageRef} aria-hidden={locked || undefined}>
        <SiteLayout page="home"><HomePage ready={phase !== 'intro'} sceneEnabled={sceneEnabled} onSceneReady={onSceneReady} /></SiteLayout>
      </div>
      {locked && <LoadingScreen leaving={phase === 'leaving'} onFinish={onFinish} onSkip={dismiss} />}
    </>
  );
}

