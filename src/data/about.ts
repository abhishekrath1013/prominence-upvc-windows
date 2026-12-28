import type { ImageMetadata } from 'astro';
// Copy and photographs of the About us page (src/pages/why-prominance/index.astro), taken verbatim from the client's
// page design. Photographs and the four brand logos were lifted from the same file (src/assets/about).
import visionImg from '../assets/about/vision.jpg';
import qualityImg from '../assets/about/quality.jpg';
import valuesImg from '../assets/about/values.jpg';
import rawImg from '../assets/about/raw-materials.jpg';
import batchingImg from '../assets/about/batching.jpg';
import toolingImg from '../assets/about/tooling.jpg';
import pws from '../assets/about/brands/pws.webp';
import homworks from '../assets/about/brands/homworks.webp';
import uniceil from '../assets/about/brands/uniceil.webp';
import { contact } from './brand';

export const stats = [
  { value: '22,000 MT', label: 'Annual capacity', text: 'Ultra-modern extrusion lines built for scale and precision.' },
  { value: '25,000', plus: true, unit: 'hrs', label: 'Weather testing', text: 'Validated under extreme UV and severe climatic conditions.' },
  { value: '100%', label: 'Lead-free profiles', text: 'Developed with advanced tropical formulations using lead-free stabilisation technology.' },
  { value: '2M meters', label: 'Tool warranty', text: 'Dies and calibrators manufactured from European-grade DIN 1.2316 tool steel.' },
];

export const principles = [
  {
    tag: '01 · Vision',
    title: 'Vision',
    text: 'Provide the best window systems through top-notch quality, constant innovation and a support system that adds value for business associates.',
    image: visionImg,
    alt: 'A living room with a wide dark-framed window looking onto trees',
  },
  {
    tag: '02 · Quality Policy',
    title: 'Quality Policy',
    text: "Achieve manufacturing excellence with international quality standards, through visionary leadership and the whole organisation's commitment.",
    image: qualityImg,
    alt: 'The corner of a dark window frame',
  },
  {
    tag: '03 · Values',
    title: 'Values',
    text: 'Care for stakeholders · Highest quality · Customer satisfaction · Team work · Respect for people · Strong will to grow together',
    image: valuesImg,
    alt: 'A two-storey home with full-height glazing',
  },
];

export const team = [
  { title: 'Market Intelligence', text: 'Systems crafted after in-depth market research' },
  { title: 'Design & Engineering', text: 'Design and technical team builds to functional and aesthetic needs' },
  { title: 'Polymer R&D', text: 'R&D team with polymer expertise developed a lead-free tropical blend for the Indian climate' },
  { title: 'Quality Assurance', text: 'Profiles made under stringent conditions to international standards' },
];

export const built = [
  {
    title: "World's best raw materials",
    text: 'Sourced from Europe, processed with a PLC/SCADA auto weighing and batching system.',
    image: rawImg,
    alt: 'A Prominance uPVC window profile corner cut open, showing the multi-chambered section and the steel reinforcement',
  },
  {
    title: 'Weighing & batching',
    text: 'Precise control of weighing, timing and temperature for a homogeneous mix.',
    image: batchingImg,
    alt: 'Hoppers of an automated weighing and batching line',
  },
  {
    title: 'Tool design',
    text: 'Dies and calibrators made from DIN 1.2316 tool steel, warrantied for 2 million meters.',
    image: toolingImg,
    alt: 'A profile passing through a steel extrusion die',
  },
];

export const channels = [
  { label: 'Instagram', href: contact.social.instagram },
  { label: 'LinkedIn', href: contact.social.linkedin },
  { label: 'YouTube', href: contact.social.youtube },
];

// Instagram reels shown under "Latest from our channels": uPVC product videos only. The three reels that were here
// (concealed-profile panoramic windows, the experience-centre visit, Uniframe aluminium windows) are aluminium, so they
// are off. Add each uPVC reel as { code, by, length, date, cover, text } — `code` is the reel's address on Instagram.
export const posts: { code: string; by: string; length: string; date: string; cover: ImageMetadata; text: string }[] = [];

export const locations = [
  {
    city: 'Coimbatore',
    area: 'Head office',
    hq: true,
    address: 'PWDS Extrusions Private Limited, 538/2 Airport Service Road, Alagu Nagar, Civil Aerodrome Post, Coimbatore – 641014',
    tollFree: true,
  },
  { city: 'Hyderabad', area: 'Kondapur', address: 'Rajarajeswara Colony, Kondapur, Hyderabad, Telangana – 500084' },
  { city: 'Puducherry', area: 'Kottakuppam', address: '2 ECR Bypass, Auroville Link Road, Kottakuppam, Tamil Nadu – 605104' },
  { city: 'Bharuch', area: 'GIDC', address: 'Narmadanagar, Phase 1, GIDC, Bharuch – 392015, Gujarat' },
];

// x / y / width / height are the logo's place on the 1440px design
export const brands = [
  { name: 'Prominance uPVC Window Systems', logo: pws, x: 297, y: 280, w: 260, h: 41.5 },
  { name: 'Prominance Homworks', logo: homworks, x: 627, y: 272, w: 240, h: 57.5 },
  { name: 'Prominance Uniceil — wall, ceiling, facade', logo: uniceil, x: 940, y: 264, w: 204, h: 74.5 },
];
