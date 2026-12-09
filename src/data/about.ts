// Copy and photographs of the About us page (src/pages/why-prominance/index.astro), taken verbatim from the client's
// page design. Photographs and the four brand logos were lifted from the same file (src/assets/about).
import visionImg from '../assets/about/vision.jpg';
import qualityImg from '../assets/about/quality.jpg';
import valuesImg from '../assets/about/values.jpg';
import rawImg from '../assets/about/raw-materials.jpg';
import batchingImg from '../assets/about/batching.jpg';
import toolingImg from '../assets/about/tooling.jpg';
import panoramicImg from '../assets/about/reels/panoramic.jpg';
import expoImg from '../assets/about/reels/zak-expo.jpg';
import centreImg from '../assets/about/reels/experience-centre.jpg';
import aluminiumImg from '../assets/about/reels/aluminium-windows.jpg';
import pws from '../assets/about/brands/pws.webp';
import homworks from '../assets/about/brands/homworks.webp';
import uniceil from '../assets/about/brands/uniceil.webp';
import sofas from '../assets/about/brands/sofas.webp';
import { contact } from './brand';

export const stats = [
  { value: '22,000 MT', label: 'Annual capacity', text: 'Ultra-modern extrusion lines built for scale and precision.' },
  { value: '25,000', plus: true, unit: 'hrs', label: 'Weather testing', text: 'Validated under extreme UV and tropical thermal cycles.' },
  { value: '100%', label: 'Lead-free profiles', text: 'Tropical formulation exceeding EN12608-1:2016 standards.' },
  { value: '2M meters', label: 'Tool warranty', text: 'Dies and calibrators machined from DIN 1.2316 tool steel.' },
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
    alt: 'White multi-chambered uPVC profile sections',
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

// The four reels the client chose, each co-posted with @prominance_uniframe. Lengths and dates are the reels' own; the
// one-line captions are summarised from theirs. `code` is the reel's address on Instagram, used to play it on the page.
export const posts = [
  { code: 'DSBlThJgUNv', by: 'ridhi.khosla.jalan', length: '0:56', date: 'Dec 2025', cover: panoramicImg, text: 'Panoramic windows with concealed profiles, in panels up to 20 ft × 20 ft.' },
  { code: 'DDjpMhoP41B', by: 'prominance_uniframe', length: '0:44', date: 'Dec 2024', cover: expoImg, text: 'A window to the future: our booth at ZAK Expo 2024.' },
  { code: 'DIWOtawy052', by: 'houmeindia', length: '1:07', date: 'Apr 2025', cover: centreImg, text: 'A visit to the experience centre, and what works behind the scenes of a good window.' },
  { code: 'DCvv4SoxXrV', by: 'sathishkumardsatz', length: '1:05', date: 'Nov 2024', cover: aluminiumImg, text: 'Stronger, stylish, sustainable: Uniframe aluminium windows.' },
];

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
  { name: 'Prominance uPVC Window Systems', logo: pws, x: 175, y: 280, w: 260, h: 41.5 },
  { name: 'Prominance Homworks', logo: homworks, x: 505, y: 272, w: 240, h: 57.5 },
  { name: 'Prominance Uniceil — wall, ceiling, facade', logo: uniceil, x: 818, y: 264, w: 204, h: 74.5 },
  { name: 'Prominance Sofas', logo: sofas, x: 1093, y: 275, w: 170, h: 51.5 },
];
