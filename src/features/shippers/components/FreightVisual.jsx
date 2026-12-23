import React from 'react';
import { images as siteImages } from '../../../constants/images';

const images = {
  hero: { src: siteImages.shipper, alt: 'Freight truck traveling on a highway', position: 'center 75%' },
  'dry-van': { src: siteImages.dryVan, alt: '53ft dry van freight transportation', position: 'center 74%' },
  'box-truck': { src: siteImages.boxTruck, alt: '26ft non-CDL box truck freight delivery', position: 'center 82%' },
  flatbed: { src: siteImages.flatbed, alt: 'Flatbed freight transportation', position: 'center 62%' },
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
        style={{ objectPosition: image.position }}
      />
    </figure>
  );
}