// The Optima half of the two windows that come in two series (casement, sliding): each page carries an Inventa section
// and an Optima section, and the series bar under the banner jumps between them. The words are drawn from the product
// entries in src/content/products; CONFIRM with the client.
import type { ImageMetadata } from 'astro';
import casementImg from '../assets/images/showcase/windows-casement/overview-optima.jpg';
import slidingImg from '../assets/images/showcase/windows-sliding/overview-optima.jpg';

export interface OptimaSection {
  /** what the series bar says under each name */
  inventaLine: string;
  optimaLine: string;
  overview: { eyebrow: string; title: string[]; paragraphs: string[]; image: ImageMetadata; alt: string; photo?: boolean };
}

export const optima: Record<string, OptimaSection> = {
  'windows/casement': {
    inventaLine: 'Strength and large openings',
    optimaLine: 'Small-to-medium openings',
    overview: {
      eyebrow: 'Optima casement uPVC windows overview',
      title: ['Compact openings.', 'Fully open.'],
      paragraphs: [
        'Optima Casement uPVC Windows are engineered for small-to-medium openings in medium-rise buildings, where the larger reinforcement of the Inventa series is not required.',
        'The sash swings fully open for a 100% opening, on the same multi-chambered profile, galvanised steel reinforcement, fusion-welded corners and dual EPDM gaskets as the rest of the range.',
      ],
      image: casementImg,
      alt: 'A white Optima uPVC casement window with a fixed top light, set in a rendered house wall',
      photo: true,
    },
  },
  'windows/sliding': {
    inventaLine: 'Reinforced for larger openings',
    optimaLine: 'Simple and space-efficient',
    overview: {
      eyebrow: 'Optima sliding uPVC windows overview',
      title: ['Simple.', 'Space-efficient.'],
      paragraphs: [
        'Optima Sliding uPVC Windows are designed for constrained spaces, balancing simplicity with visual uniformity across the rest of the product line.',
        'The sashes glide on rollers inside the frame, so nothing swings into the room, on the same multi-chambered profile, steel reinforcement and dual EPDM gaskets as the Inventa series.',
      ],
      image: slidingImg,
      alt: 'A white Optima uPVC sliding window with two shutters, set in a white house wall',
      photo: true,
    },
  },
};
