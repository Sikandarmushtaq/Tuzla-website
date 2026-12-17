import React from 'react';

const images = {
  hero: { src: '/images/shippers/shipper-hero.png', alt: 'Freight truck traveling on a highway' },
  ftl: { src: '/images/shippers/shipper-ftl.png', alt: 'Full truckload freight transportation' },
  temperature: { src: '/images/shippers/shipper-temperature.png', alt: 'Refrigerated freight trailer' },
  ltl: { src: '/images/shippers/shipper-ltl.png', alt: 'Consolidated freight at a warehouse' },
};

export default function FreightVisual({ variant = 'hero' }) {
  const image = images[variant] || images.hero;
  return (
    <figure className="ship-visual">
      <img
        src={image.src}
        alt={image.alt}
        width={1600}
        height={1000}
        loading={variant === 'hero' ? 'eager' : 'lazy'}
        decoding="async"
      />
    </figure>
  );
}