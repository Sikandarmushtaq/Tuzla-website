import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
export default function SiteLayout(){return <><Navbar/><div id="main-content" tabIndex={-1}><Outlet/></div><Footer/></>}
