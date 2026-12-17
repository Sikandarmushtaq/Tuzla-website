import React, { useEffect, useRef } from 'react';
import { useRouteAnimations } from '../../hooks/useRouteAnimations';
import CarrierHero from './components/CarrierHero';
import TransportationModes from './components/TransportationModes';
import CarrierPartnership from './components/CarrierPartnership';
import CarrierTechnology from './components/CarrierTechnology';
import CarrierBenefits from './components/CarrierBenefits';
import './CarriersPage.css';
export default function CarriersPage() {
  const root = useRef(null);
  useRouteAnimations(root, true);
  useEffect(() => { const old = document.title; document.title = 'Carriers | Tuzla Transport LLC'; return () => { document.title = old; }; }, []);
  return <main className="carrier-page" ref={root}><div className="rail" aria-hidden="true"><div className="rt" /></div><CarrierHero /><TransportationModes /><CarrierPartnership /><CarrierTechnology /><CarrierBenefits /></main>;
}