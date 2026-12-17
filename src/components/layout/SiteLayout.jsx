import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import './SiteLayout.css';

export default function SiteLayout({ page, children }) {
  return <><Navbar page={page} />{children}<Footer page={page} /></>;
}