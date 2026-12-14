// What each product page says beyond its content entry (src/content/products), laid out like the Inventa casement page.
// The casement window has its own copy from the client's design (inventaCasement.ts). The words here are drawn from each
// product's published content; CONFIRM with the client.
import type { ImageMetadata } from 'astro';
import type { SceneKey, TypeKey } from './windowTypes';
import slidingWindow from '../assets/images/showcase/windows-sliding/overview.jpg';
import tiltTurn from '../assets/images/showcase/windows-tilt-turn/overview.jpg';
// the door pages show real door photographs (the cut-outs of the home page row are window-shaped)
import casementDoor from '../assets/images/showcase/doors-casement/overview.jpg';
import slideFoldDoor from '../assets/images/showcase/doors-slide-fold/overview.jpg';
import slidingDoor from '../assets/images/showcase/doors-sliding/overview.jpg';

export interface ProductPage {
  /** the last step of the breadcrumb */
  series: string;
  hero: string[];
  overview: { title: string[]; paragraphs: string[]; image: ImageMetadata; alt: string; photo?: boolean };
  why: { heading: string; lead: string };
  designer: { scene: SceneKey; start: TypeKey; offer: TypeKey[] };
  closing: { title: string; sub: string };
}

const usual: TypeKey[] = ['sliding', 'casement', 'fold', 'fixed'];

const closing = (what: string, system: string) => ({
  title: `Ready to see what ${what} would cost for your home?`,
  sub: `Tell us a little about your project. Our team can help you choose the right ${system}.`,
});

export const productPages: Record<string, ProductPage> = {
  'windows/sliding': {
    series: 'Inventa & Optima',
    hero: ['Sliding', 'uPVC Windows'],
    overview: {
      title: ['Wide views.', 'No swing needed.'],
      paragraphs: [
        'Inventa Sliding uPVC Windows move sideways on rollers inside the frame, so nothing swings into the room or out over the balcony. They open up to 66%, with a space-saving design that minimises air leakage.',
        'Reinforcement supports larger window sizes, in 2-track or 3-track layouts with as many shutters as the width calls for. The Optima series keeps it simple where space is tight.',
      ],
      image: slidingWindow,
      alt: 'A white uPVC sliding window with three glass shutters, in a living room with a city view',
      photo: true,
    },
    why: { heading: 'Why choose sliding windows', lead: 'Open wide without giving up room to live in, with a smooth, low-effort glide.' },
    designer: { scene: 'window', start: 'sliding', offer: usual },
    closing: closing('sliding windows', 'sliding window system'),
  },
  'windows/tilt-turn': {
    series: 'Inventa Series',
    hero: ['Inventa Tilt & Turn', 'uPVC Windows'],
    overview: {
      title: ['One handle.', 'Two ways to open.'],
      paragraphs: [
        'Inventa Tilt & Turn uPVC Windows run on a Z-sash hardware set that gives one sash two ways to open. Tilt it in from the top for secure background air, or turn it on its side hinge to open fully.',
        'In turn mode the whole opening is clear and the outer glass can be cleaned from inside the room, which matters on upper floors and wherever a window is hard to reach from outside.',
      ],
      image: tiltTurn,
      alt: 'A white uPVC tilt and turn window in a bedroom, tilted in at the top for fresh air',
      photo: true,
    },
    why: { heading: 'Why choose Inventa tilt & turn', lead: 'Air you can leave on, and a full opening when you want one.' },
    designer: { scene: 'window', start: 'tilt', offer: ['sliding', 'casement', 'tilt', 'fixed'] },
    closing: closing('Inventa tilt and turn windows', 'tilt and turn window system'),
  },
  'doors/casement': {
    series: 'Inventa Series',
    hero: ['Inventa Casement', 'uPVC Doors'],
    overview: {
      title: ['Closed tight.', 'Open wide.'],
      paragraphs: [
        'Inventa Casement uPVC Doors are side-hinged doors for interior and exterior openings, balcony doors included, built to keep out dust and driving rain.',
        'A firm wall attachment resists deflection over years of use. International hardware fits, and toughened or laminated glass can be chosen, with leaves up to 1200 mm wide.',
      ],
      image: casementDoor,
      alt: 'A pair of white uPVC casement doors, one leaf standing open onto a garden',
      photo: true,
    },
    why: { heading: 'Why choose Inventa casement doors', lead: 'The most weather-tight door style in the range, built to stay true.' },
    designer: { scene: 'door', start: 'casement', offer: usual },
    closing: closing('Inventa casement doors', 'casement door system'),
  },
  'doors/slide-fold': {
    series: 'Inventa Series',
    hero: ['Inventa Slide & Fold', 'uPVC Doors'],
    overview: {
      title: ['Fold the wall.', 'Keep the view.'],
      paragraphs: [
        'Inventa Slide & Fold uPVC Doors fold and slide their leaves back concertina-style, opening the entire width of the wall so that indoors and outdoors become one space.',
        'Sealing stays comparable to a casement system across the folding joints, and the doors stand up to heavy wind and rain. Every installation starts with a structural analysis.',
      ],
      image: slideFoldDoor,
      alt: 'A white uPVC slide and fold door with four full-height glazed leaves folded part open',
      photo: true,
    },
    why: { heading: 'Why choose Inventa slide & fold', lead: 'A full 100% opening, with the weather performance of a casement.' },
    designer: { scene: 'door', start: 'fold', offer: usual },
    closing: closing('Inventa slide and fold doors', 'slide and fold door system'),
  },
  'doors/sliding': {
    series: 'Inventa Series',
    hero: ['Inventa Sliding', 'uPVC Doors'],
    overview: {
      title: ['Big openings.', 'Easy glide.'],
      paragraphs: [
        'Inventa Sliding uPVC Doors carry large glass panels sideways on multiple tracks, for the most daylight and air across a wide opening.',
        'They come in 3-track 3-shutter or 3-track 6-shutter layouts, run floor to ceiling, and are built with the wind-load resistance that larger sizes need.',
      ],
      image: slidingDoor,
      alt: 'A floor-to-ceiling white uPVC sliding door with large glass panels, one slid across the other',
      photo: true,
    },
    why: { heading: 'Why choose Inventa sliding doors', lead: 'Wall-sized openings that a hinged door cannot manage, straight onto the balcony or garden.' },
    designer: { scene: 'door', start: 'sliding', offer: usual },
    closing: closing('Inventa sliding doors', 'sliding door system'),
  },
};
