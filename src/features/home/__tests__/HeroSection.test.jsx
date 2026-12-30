import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HeroSection from '../components/HeroSection';

test('home hero visibly renders Operating Since 2023', () => {
  render(<MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><HeroSection/></MemoryRouter>);
  expect(screen.getByText('Operating Since 2023.')).toBeTruthy();
  expect(screen.getByRole('heading',{level:1}).textContent).toContain('Reliable freight.');
});
