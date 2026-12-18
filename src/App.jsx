import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomeExperience from './pages/home/HomeExperience';
import ShippersPage from './pages/shippers/ShippersPage';
import CarriersPage from './pages/carriers/CarriersPage';
import ContactPage from './pages/contact/ContactPage';
import PrivacyPage from './pages/privacy/PrivacyPage';
import SmsUpdatesPage from './pages/sms/SmsUpdatesPage';
import TermsPage from './pages/terms/TermsPage';
import SiteLayout from './components/layout/SiteLayout';
import ScrollToTop from './navigation/ScrollToTop';
import './styles.css';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomeExperience />} />
        <Route path="/shippers" element={<SiteLayout page="shippers"><ShippersPage /></SiteLayout>} />
        <Route path="/carriers" element={<SiteLayout page="carriers"><CarriersPage /></SiteLayout>} />
        <Route path="/contact" element={<SiteLayout page="contact"><ContactPage /></SiteLayout>} />
        <Route path="/privacy-policy" element={<SiteLayout page="privacy"><PrivacyPage /></SiteLayout>} />
        <Route path="/terms-and-conditions" element={<SiteLayout page="terms"><TermsPage /></SiteLayout>} />
        <Route path="/sms-updates" element={<SiteLayout page="sms"><SmsUpdatesPage /></SiteLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}