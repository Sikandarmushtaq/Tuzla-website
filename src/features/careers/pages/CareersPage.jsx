import React from 'react';
import PageHero from '../../../components/shared/PageHero';
import CareerApplicationForm from '../components/CareerApplicationForm';
import { images } from '../../../constants/images';
import usePageTitle from '../../../hooks/usePageTitle';
export default function CareersPage(){usePageTitle('Careers');return <main><PageHero title="Careers at Tuzla" description="Build your next chapter with a transportation team that values integrity, responsibility and dedication."/><section className="section section-tint"><div className="container form-layout"><CareerApplicationForm/><aside className="career-aside"><img src={images.careers} alt="Semi-truck parked at sunset" loading="lazy"/><div><h2>Move forward with us.</h2><p>Whether you’re behind the wheel or supporting operations, we welcome people who are passionate about transportation.</p></div></aside></div></section></main>}
