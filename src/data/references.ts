import type { ImageMetadata } from 'astro';

export interface Reference {
  title: string;
  place: string;
  year: number;
  service: string; // slug ze services.ts
  description: string;
  images: { src: ImageMetadata; alt: string }[];
}

// Fotky dávat do src/assets/realizace/ a importovat, Astro je samo převede do AVIF/WebP.
// Příklad:
// import strechaHulin1 from '../assets/realizace/hulin-1.jpg';
// { title: 'Výměna krytiny na rodinném domě', place: 'Hulín', year: 2025, service: 'pokryvacske-prace',
//   description: 'Pálená taška Tondach, nové laťování a pojistná hydroizolace.',
//   images: [{ src: strechaHulin1, alt: 'Nová střecha z pálené tašky na rodinném domě v Hulíně' }] },
export const references: Reference[] = [];
