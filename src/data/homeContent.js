// Home page content, from "Kennix Website Design Final Outprint" (December 2026).

// The KENNIX intro film: the welcome from the Managing Director, Santosh Reddy (2 min 10 s,
// 1080p, subtitles burned in; the original file, unchanged). The poster is its name card at 3.5 s,
// because the film opens on black. /v2 still plays the older community story film.
export const introVideo = {
  src: '/kennix-md-welcome.mp4',
  poster: '/kennix-md-welcome-poster.jpg',
  label: 'A welcome from Santosh Reddy, Managing Director of KENNIX',
};

// The tagline, always on two lines.
export const heroTagline = ['Connecting People,', 'Creating Places Together.'];

// The text under the tagline; { strong } parts are set in gold (feedback 13 Dec 2026).
export const heroText = [
  { strong: 'KENNIX makes your dream home a reality' },
  " — whether you already own land or from identifying the right land to handing over a beautifully finished property, KENNIX coordinates every stage of construction, whether you're building independently or together with your ",
  { strong: 'Family/Friends/Community.' },
];

// About KENNIX, word for word from the document. Each paragraph is a list of parts;
// { strong } parts are the phrases the document sets in bold.
export const aboutParagraphs = [
  ['KENNIX is built on a simple belief — a home becomes more meaningful when surrounded by people who matter.'],
  ['We bring families, friends, and like-minded communities together to create thoughtfully planned homes and living spaces.'],
  [
    'What makes KENNIX different is our end-to-end approach! Based on your needs, our journey can begin with ',
    { strong: 'sourcing the right land, followed by architectural planning, construction, quality assurance, and personalized interiors' },
    ' — all the way to handing over your dream home.',
  ],
  ["Whether it's an individual house, villa, standalone apartment, community development, or Commercial Spaces, we simplify the entire journey through professional coordination, transparency, and attention to detail."],
  [
    'At KENNIX, we go beyond constructing buildings — ',
    { strong: 'we connect people, bring their visions to life, and create places where relationships grow, and generations stay connected.' },
  ],
];

export const whyKennix = {
  intro:
    'More than construction — we create homes and communities where people who matter live closer, grow together, and build a lasting legacy.',
  // Each reason's picture is its gold icon from the document's "Why KENNIX" artwork.
  items: [
    { id: 'people', title: 'People-Centric Living', text: 'Homes designed around families, friends, and like-minded communities.' },
    { id: 'land', title: 'Flexible Land Options', text: 'Build on your own land or let KENNIX help you source the right one.' },
    { id: 'design', title: 'Thoughtful Planning & Design', text: 'Functional, aesthetic, and future-ready space planning and architecture.' },
    { id: 'construction', title: 'End-to-End Construction', text: 'From approvals and planning to construction and final handover, we manage it all.' },
    { id: 'quality', title: 'Assured Quality', text: 'Defined quality processes, regular checks, and transparent progress at every stage.' },
    { id: 'interiors', title: 'Personalized Interiors', text: 'Interiors that reflect your style, needs, and the way you live.' },
  ],
};

export const videoLanguages = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'Hindi' },
  { id: 'te', label: 'Telugu' },
];

// The four KENNIX concept films, each in English, Hindi and Telugu (subtitles are in the film).
// A language without a film shows "coming soon" over the concept's poster.
// Web copies are in public/films (720p H.264, fast start); the poster is the film's first frame.
const filmSet = (id) => ({
  en: { src: `/films/kx-${id}-en.mp4`, poster: `/films/kx-${id}.jpg` },
  hi: { src: `/films/kx-${id}-hi.mp4`, poster: `/films/kx-${id}.jpg` },
  te: { src: `/films/kx-${id}-te.mp4`, poster: `/films/kx-${id}.jpg` },
});

export const conceptVideos = [
  {
    id: 'individual-homes',
    title: 'Individual Homes',
    text: 'A home designed around you, on your own land or on land KENNIX helps you find.',
    videos: filmSet('individual-homes'),
  },
  {
    id: 'communities',
    title: 'Communities',
    text: 'Explore opportunities with social or cultural networks.',
    videos: filmSet('communities'),
  },
  {
    id: 'friends',
    title: 'Friends',
    text: 'Explore homes close to the friends you want nearby.',
    videos: filmSet('friends'),
  },
  {
    id: 'families',
    title: 'Families',
    text: 'Parents, children and cousins living independently, together.',
    videos: filmSet('families'),
  },
];

export const workflowSteps = [
  {
    title: 'Connect & Consult',
    text: 'Share your vision, lifestyle preferences, location and budget with our experts. Whether you already own land or are looking for the perfect location, we help you get started.',
    image: '/workflow/workflow-1-connect-consult.jpg',
    alt: 'A KENNIX expert going through house plans with a couple',
  },
  {
    title: 'Land & Feasibility',
    text: 'Identify the right property, facilitate legal verification, land surveys and soil testing, and assess construction feasibility before moving forward.',
    image: '/workflow/workflow-2-land-feasibility.jpg',
    alt: 'A surveyor measuring a plot of land',
  },
  {
    title: 'Design & Personalize',
    text: 'Bring your vision to life with personalized architectural designs, floor plans, 3D elevations and structural planning tailored to your lifestyle.',
    image: '/workflow/workflow-3-design-personalize.jpg',
    alt: 'An architect marking up a floor plan next to a 3D model of a house',
  },
  {
    title: 'Finalize & Onboard',
    text: 'Review your detailed quotation, material specifications, construction timeline and payment schedule. Finalize the agreement and coordinate applicable government approvals.',
    image: '/workflow/workflow-4-finalize-onboard.jpg',
    alt: 'A couple signing the agreement',
  },
  {
    title: 'Build & Monitor',
    text: 'Watch your dream home take shape through contractor-led construction, dedicated project management, stage-wise quality inspections and transparent progress updates.',
    image: '/workflow/workflow-5-build-monitor.jpg',
    alt: 'An engineer with drawings in front of a house under construction',
  },
  {
    title: 'Handover & Move In',
    text: 'Experience a smooth handover following final quality inspections, applicable statutory clearances and documentation, with continued warranty support.',
    image: '/workflow/workflow-6-handover-move-in.jpg',
    alt: 'A couple receiving the keys to their new home',
  },
];

export const cities = ['Hyderabad'];
