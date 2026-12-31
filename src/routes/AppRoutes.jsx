import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import SiteLayout from '../layouts/SiteLayout';
import HomePage from '../features/home/pages/HomePage';
import AboutPage from '../features/about/pages/AboutPage';
import ServicesPage from '../features/services/pages/ServicesPage';
import FleetPage from '../features/fleet/pages/FleetPage';
import ShippersPage from '../features/shippers/pages/ShippersPage';
import CarriersPage from '../features/carriers/pages/CarriersPage';
import ContactPage from '../features/contact/pages/ContactPage';
import QuotePage from '../features/quote/pages/QuotePage';
import CareersPage from '../features/careers/pages/CareersPage';
import PrivacyPage from '../features/legal/pages/PrivacyPage';
import TermsPage from '../features/legal/pages/TermsPage';
import SmsUpdatesPage from '../features/sms/pages/SmsUpdatesPage';
import * as p from '../constants/routes';
const pages=[[p.homePath,HomePage],[p.aboutPath,AboutPage],[p.servicesPath,ServicesPage],[p.fleetPath,FleetPage],[p.shippersPath,ShippersPage],[p.carriersPath,CarriersPage],[p.contactPath,ContactPage],[p.quotePath,QuotePage],[p.careersPath,CareersPage],[p.privacyPath,PrivacyPage],[p.termsPath,TermsPage],[p.smsTermsPath,TermsPage],[p.smsPath,SmsUpdatesPage]];
export default function AppRoutes(){return <Routes><Route element={<SiteLayout/>}>{pages.map(([path,Page])=><Route key={path} path={path} element={<Page/>}/>)}<Route path="*" element={<Navigate to="/" replace/>}/></Route></Routes>}
