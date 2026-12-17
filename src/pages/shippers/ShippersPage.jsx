import React, { useEffect, useRef, useState } from 'react';
import { useRouteAnimations } from '../../hooks/useRouteAnimations';
import ShippersHero from './components/ShippersHero';
import ShipperServices from './components/ShipperServices';
import CoreSolutions from './components/CoreSolutions';
import Commitment from './components/Commitment';
import TechnologyAdvantage from './components/TechnologyAdvantage';
import ShippersCTA from './components/ShippersCTA';
import './ShippersPage.css';

export default function ShippersPage() {
  const root = useRef(null);
  const [selected, setSelected] = useState('ftl');
  useRouteAnimations(root, true);
  useEffect(() => { const previous = document.title; document.title = 'Shippers | Tuzla Transport LLC'; return () => { document.title = previous; }; }, []);
  return <main className="ship-page" ref={root}>
    <div className="rail" aria-hidden="true"><div className="rt" /></div>
    <ShippersHero />
    <ShipperServices onSelect={setSelected} />
    <CoreSolutions selected={selected} onSelect={setSelected} />
    <Commitment />
    <TechnologyAdvantage />
    <ShippersCTA />
  </main>;
}