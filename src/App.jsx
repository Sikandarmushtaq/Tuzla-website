import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './routes/ScrollToTop';
import './styles/variables.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/forms.css';
import './styles/legacy.css';
export default function App(){return <BrowserRouter><ScrollToTop/><AppRoutes/></BrowserRouter>}
