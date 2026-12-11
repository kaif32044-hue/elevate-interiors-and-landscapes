/* Elevate Interiors & Landscapes — editable site content.
   Update service copy, project records, approved reviews, FAQs, and paths here. */
const SHOWCASE_ITEMS = [
  {
    "type": "photo",
    "src": "/assets/images/showcase-southcity-k119-01.jpg",
    "cat": "Landscape · Terrace Garden",
    "title": "Sunset Water Wall Garden",
    "desc": "A sunset terrace with a lit water wall, lush potted palms, a green lawn and pale stepping stones beside the home.",
    "tags": [
      "Water wall",
      "Potted palms",
      "Stepping stones",
      "Sunset garden"
    ],
    "width": 1672,
    "height": 941,
    "inProjects": false,
    "inSelectedWork": false
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-southcity-k119-02.jpg",
    "cat": "Landscape · Pergola Lounge",
    "title": "Garden Pergola Lounge",
    "desc": "A black-framed pergola shelters an outdoor lounge, approached by a broad stone path through a palm-lined lawn.",
    "tags": [
      "Pergola",
      "Outdoor lounge",
      "Palm garden",
      "Stone path"
    ],
    "width": 1672,
    "height": 941,
    "inProjects": false,
    "inSelectedWork": false
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-southcity-k119-03.jpg",
    "cat": "Landscape · Pergola Lounge",
    "title": "Sculptural Pergola Retreat",
    "desc": "A closer view of a dark patterned canopy over a softly lit lounge pavilion, framed by palms and garden planting.",
    "tags": [
      "Patterned canopy",
      "Lounge pavilion",
      "Warm lighting",
      "Garden planting"
    ],
    "width": 1600,
    "height": 900,
    "inProjects": false,
    "inSelectedWork": false
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-southcity-k119-04.jpg",
    "cat": "Landscape · Rooftop Bar",
    "title": "Rooftop Garden Bar",
    "desc": "A glowing outdoor bar beneath a broad canopy, with planted edges, stepping stones and a terrace garden at sunset.",
    "tags": [
      "Outdoor bar",
      "Canopy lighting",
      "Terrace garden",
      "Sunset"
    ],
    "width": 1672,
    "height": 941,
    "inProjects": false,
    "inSelectedWork": false
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-southcity-k119-05.jpg",
    "cat": "Residential · Living Room",
    "title": "Warm Contemporary Living Room",
    "desc": "A refined living room with layered warm lighting, a chandelier, textured stone, timber details and marble flooring.",
    "tags": [
      "Chandelier",
      "Stone feature",
      "Timber details",
      "Marble flooring"
    ],
    "width": 1672,
    "height": 941,
    "inProjects": false,
    "inSelectedWork": false
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-southcity-k119-06.jpg",
    "cat": "Residential · Living Room",
    "title": "Statement Media Wall",
    "desc": "A wall-mounted television framed by ribbed timber and stone-look panels, with a long floating console and chandelier.",
    "tags": [
      "Media wall",
      "Ribbed timber",
      "Floating console",
      "Layered lighting"
    ],
    "width": 1672,
    "height": 941,
    "inProjects": false,
    "inSelectedWork": false
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-southcity-k119-07.jpg",
    "cat": "Residential · Bedroom",
    "title": "Bedroom with a Garden Outlook",
    "desc": "A softly lit bedroom with a sculptural feature wall, layered textiles and full-height glazing opening toward greenery.",
    "tags": [
      "Upholstered bed",
      "Feature wall",
      "Full-height glazing",
      "Warm lighting"
    ],
    "width": 1672,
    "height": 941,
    "inProjects": false,
    "inSelectedWork": false
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-southcity-k119-08.jpg",
    "cat": "Residential · Bedroom",
    "title": "Contemporary Master Suite",
    "desc": "A symmetrical master bedroom with a padded headboard, circular wall art, marble flooring and integrated bedside lighting.",
    "tags": [
      "Master bedroom",
      "Upholstered headboard",
      "Marble flooring",
      "Bedside lighting"
    ],
    "width": 1672,
    "height": 941,
    "inProjects": false,
    "inSelectedWork": false
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-southcity-k119-09.jpg",
    "cat": "Residential · Feature Wall",
    "title": "Backlit Feature Wall",
    "desc": "A pale sculptural wall with vertical illuminated recesses and bronze-toned display niches at either side.",
    "tags": [
      "Backlit panels",
      "Vertical lighting",
      "Bronze niches",
      "Feature wall"
    ],
    "width": 1672,
    "height": 941,
    "inProjects": false,
    "inSelectedWork": false
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-01-rooftop-pergola-lounge.webp",
    "cat": "Residential · Outdoor Lounge",
    "title": "Rooftop Pergola Lounge",
    "desc": "A covered rooftop lounge at dusk with a black metal pergola, warm pendant lights, and white sofas with teal cushions. The black marble floor is edged with warm floor lighting.",
    "tags": [
      "Pergola",
      "Pendant lighting",
      "Marble flooring",
      "Fire table"
    ],
    "width": 1080,
    "height": 1218
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-02-garden-deck-with-green-wall.webp",
    "cat": "Landscape · Garden Deck",
    "title": "Garden Deck with Green Wall",
    "desc": "A raised timber deck under a slatted pergola, framed by a vertical green wall and an LED-lit white seating bench. Artificial turf and stepping stones lead to the entrance.",
    "tags": [
      "Pergola",
      "Vertical garden",
      "LED lighting",
      "Turf lawn"
    ],
    "width": 640,
    "height": 1136
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-03-feature-tv-wall.webp",
    "cat": "Residential · Living Room",
    "title": "Feature TV Wall",
    "desc": "An arched, backlit marble-look wall frames a wall-mounted TV above a floating black media unit. A round black table with a gold bowl sits on a light rug over glossy black tiles.",
    "tags": [
      "Arched feature wall",
      "Floating cabinet",
      "Backlit panel",
      "Black tiles"
    ],
    "width": 736,
    "height": 922
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-04-home-layout-plan-one.webp",
    "cat": "Residential · Floor Plan",
    "title": "Home Layout: Plan One",
    "desc": "A top-down 3D floor plan showing a bay-window bedroom, toilet, storage, open kitchen, work area, dining, living room, sit-out, patio and a porch for the car.",
    "tags": [
      "Floor plan",
      "Open kitchen",
      "Dining",
      "Garden edge"
    ],
    "width": 581,
    "height": 1136
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-05-home-layout-plan-two.webp",
    "cat": "Residential · Floor Plan",
    "title": "Home Layout: Plan Two",
    "desc": "A top-down 3D floor plan with three bedrooms, two toilets, an open kitchen, dining area, patio, living room, bay window and work space.",
    "tags": [
      "Floor plan",
      "Three bedrooms",
      "Patio",
      "Work space"
    ],
    "width": 736,
    "height": 1130
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-07-textured-wall-water-fountain.webp",
    "cat": "Landscape · Wall Fountain",
    "title": "Textured Wall Water Fountain",
    "desc": "A framed dark textured wall with a sheet of falling water, warm uplights, and a planter. Clad side walls and long grey planters sit on a turf lawn edged with white pebbles.",
    "tags": [
      "Water wall",
      "Textured cladding",
      "Uplighting",
      "Planters"
    ],
    "width": 640,
    "height": 1136
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-08-sage-green-modular-kitchen.webp",
    "cat": "Residential · Kitchen",
    "title": "Sage Green Modular Kitchen",
    "desc": "A galley-style modular kitchen with sage-green glossy cabinets, a white quartz countertop, a stainless steel sink, a fluted tile backsplash, and LED lines.",
    "tags": [
      "Modular kitchen",
      "Sage green finish",
      "Quartz top",
      "LED strip"
    ],
    "width": 736,
    "height": 1308
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-09-rooftop-bar-and-lounge.webp",
    "cat": "Commercial · Rooftop Bar",
    "title": "Rooftop Bar and Lounge",
    "desc": "An outdoor rooftop bar with an arched backlit display of bottles, a checkerboard-pattern LED-lit counter, upholstered bar stools, patterned tile, a neon sign and potted palms.",
    "tags": [
      "Bar counter",
      "Arched shelving",
      "Patterned tile",
      "Neon sign"
    ],
    "width": 1080,
    "height": 1226
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-10-buddha-fountain-feature.webp",
    "cat": "Landscape · Garden Accent",
    "title": "Buddha Fountain Feature",
    "desc": "A warm-lit sandstone-look Buddha statue seated on a lotus basin, with water flowing into a glowing pool. Pebbles surround the base with a lantern and potted plants.",
    "tags": [
      "Garden fountain",
      "Statue",
      "Lantern",
      "Pebble base"
    ],
    "width": 1080,
    "height": 1432
  },
  {
    "type": "photo",
    "src": "/assets/images/showcase-11-lion-head-wall-fountain.webp",
    "cat": "Residential · Wall Fountain",
    "title": "Lion Head Wall Fountain",
    "desc": "A stone-look arched wall fountain with a carved lion head spouting water into a basin, with a backlit niche and lantern beside it.",
    "tags": [
      "Wall fountain",
      "Lion head",
      "Backlit niche",
      "Stone finish"
    ],
    "width": 1080,
    "height": 1428
  },
  {
    "type": "video",
    "src": "/assets/video/showcase-rooftop-pergola.mp4",
    "poster": "/assets/images/showcase-whatsapp-video-poster.jpg",
    "posterWidth": 720,
    "posterHeight": 1280,
    "cat": "Landscape · Rooftop Pergola",
    "title": "Rooftop Pergola at Dusk",
    "desc": "A rooftop lounge beneath a sculptural black pergola, with warm integrated lighting and a planted terrace at dusk.",
    "tags": ["Rooftop pergola", "Integrated lighting", "Terrace", "Outdoor lounge"],
    "width": 720,
    "height": 1280
  },
  {
    "type": "video",
    "src": "/assets/video/showcase-garden-pavilion.mp4",
    "poster": "/assets/images/showcase-garden-pavilion-poster.jpg",
    "posterWidth": 476,
    "posterHeight": 848,
    "cat": "Landscape · Garden Pavilion",
    "title": "Illuminated Garden Pavilion",
    "desc": "A black-framed glass pavilion glows beside a manicured lawn, stepping-stone path and softly lit garden at dusk.",
    "tags": ["Glass pavilion", "Stepping-stone path", "Garden lighting", "Lawn"],
    "width": 476,
    "height": 848
  }
];

const PORTFOLIO_PROJECTS = [
  { title: 'Sunset Terrace', cat: 'Landscape · Terrace garden', group: 'landscape', image: '/assets/images/portfolio-sunset-terrace.webp', alt: 'Sunset terrace garden with a water wall, planted screen and stepping-stone path.', desc: 'A sunset terrace garden with a water wall, planted screen and stepping-stone path. Design visualisation.', location: 'Delhi NCR · Terrace garden', width: 1000, height: 564 },
  { title: 'Night Lounge', cat: 'Landscape · Terrace lounge', group: 'landscape', image: '/assets/images/portfolio-night-lounge.webp', alt: 'Covered night terrace with timber pergola, green lounge seating and warm wall lighting.', desc: 'A covered night terrace with a timber pergola, green lounge seating and wall lighting. Photograph.', location: 'Delhi NCR · Terrace lounge', width: 1000, height: 750 },
  { title: 'Pergola Lounge', cat: 'Landscape · Outdoor structure', group: 'landscape', image: '/assets/images/portfolio-pergola-lounge.webp', alt: 'Black-framed pergola with a patterned roof, U-shaped seating and warm lighting.', desc: 'A black-framed pergola with a patterned roof, U-shaped seating and warm lighting. Design visualisation.', location: 'Delhi NCR · Pergola', width: 1000, height: 564 },
  { title: 'Living Room', cat: 'Residential · Interiors', group: 'residential', image: '/assets/images/portfolio-living-room.webp', alt: 'Living room with chandelier, slatted timber feature wall, display shelves and marble flooring.', desc: 'A living room with a crystal chandelier, slatted timber wall, lit display shelving and marble flooring. Design visualisation.', location: 'Delhi NCR · Living room', width: 1000, height: 564 },
  { title: 'Master Bedroom', cat: 'Residential · Interiors', group: 'residential', image: '/assets/images/portfolio-master-bedroom.webp', alt: 'Master bedroom with arched feature wall, upholstered bed and warm bedside lighting.', desc: 'An arched feature wall, upholstered bed and warm bedside lighting. Design visualisation.', location: 'Delhi NCR · Bedroom', width: 1000, height: 567 }
];

const SHOWCASE_GROUPS = ['landscape', 'landscape', 'residential', 'floor-plans', 'floor-plans', 'water-features', 'residential', 'commercial', 'water-features', 'water-features'];
const PROJECTS = [
  ...PORTFOLIO_PROJECTS,
  ...SHOWCASE_ITEMS.filter((item) => item.type !== 'video' && item.inProjects !== false).map((item, index) => ({
    ...item,
    image: item.src,
    alt: item.desc || item.title,
    group: SHOWCASE_GROUPS[index] || 'landscape',
    location: item.cat || 'Delhi NCR',
    width: item.width || 1200,
    height: item.height || 900
  }))
];
const SELECTED_SHOWCASE_ITEMS = SHOWCASE_ITEMS.filter((item) => item.type !== 'video' && item.inSelectedWork !== false);
const SELECTED_WORK = [
  PORTFOLIO_PROJECTS[0], PORTFOLIO_PROJECTS[1], PORTFOLIO_PROJECTS[2], PORTFOLIO_PROJECTS[3],
  SELECTED_SHOWCASE_ITEMS[0], SELECTED_SHOWCASE_ITEMS[1], SELECTED_SHOWCASE_ITEMS[6], SELECTED_SHOWCASE_ITEMS[7], SELECTED_SHOWCASE_ITEMS[8], SELECTED_SHOWCASE_ITEMS[9]
];

// Replace descriptions for the four newer offerings before launch; the original four descriptions remain unchanged.
const SERVICES = [
  { title: 'Residential Interiors', description: 'Homes with a sense of calm, character and ceremony — designed around your rituals, not a trend cycle.', image: '/assets/images/portfolio-living-room.webp', alt: 'Warm living room with timber details and marble flooring.' },
  { title: 'Commercial Interiors', description: 'Workplaces, hospitality and retail environments that make a confident first impression and an enduring one.', image: '/assets/images/showcase-09-rooftop-bar-and-lounge.webp', alt: 'Rooftop bar and lounge with arched shelving and warm lighting.' },
  { title: 'Modular Kitchens', description: 'Kitchen layouts, storage and finishes shaped around the way you use the room.', image: '/assets/images/showcase-08-sage-green-modular-kitchen.webp', alt: 'Sage-green modular kitchen with quartz counter and fluted tile backsplash.' },
  { title: 'Terrace Gardens & Rooftop Lounges', description: 'Outdoor rooms for gathering, quiet evenings and everyday use.', image: '/assets/images/portfolio-sunset-terrace.webp', alt: 'Terrace garden with planted screen and stepping-stone path.' },
  { title: 'Pergolas & Outdoor Living', description: 'Shaded outdoor settings that bring seating, structure and lighting together.', image: '/assets/images/portfolio-pergola-lounge.webp', alt: 'Black-framed pergola sheltering an outdoor lounge.' },
  { title: 'Water Features & Fountains', description: 'Water features that add movement and sound to gardens and outdoor spaces.', image: '/assets/images/showcase-07-textured-wall-water-fountain.webp', alt: 'Textured garden water wall with a lit water basin.' },
  { title: 'Landscape Design', description: "Gardens and terraces that bring the rhythm of Delhi's seasons into the architecture of everyday life.", image: '/assets/images/showcase-02-garden-deck-with-green-wall.webp', alt: 'Garden deck framed by a planted green wall and stepping stones.' },
  { title: 'Turnkey Projects', description: 'One considered process, from spatial planning and material sourcing to build, styling and handover.', image: '/assets/images/showcase-04-home-layout-plan-one.webp', alt: 'Residential floor plan with living areas, kitchen and garden edge.' }
];

const REVIEWS = [
  { name: 'Golu Bisht', location: '', projectType: '', rating: 5, text: 'Excellent service and outstanding quality! The team was professional, creative, and paid great attention to every detail. They completed the project on time and transformed the space beautifully. I’m extremely happy with the results and would highly recommend them to anyone looking for reliable and talented interior designers."', sourceUrl: 'https://share.google/kqCgvKbNC4WtGrzae' },
  { name: 'Saurabh Kumar', location: '', projectType: '', rating: 5, text: 'I had a great experience with Elevate Interior and Landscape. The team was professional, creative, and attentive to every detail. They understood my requirements perfectly and delivered high-quality work on time. The interior design looks elegant, and the landscaping has completely transformed the space. Their customer service was excellent throughout the project. I highly recommend Elevate Interior and Landscape to anyone looking for reliable and stylish design solutions.', sourceUrl: 'https://share.google/QCuO9j88KtqY3YqiA' },
  { name: 'ayush palai', location: '', projectType: '', rating: 5, text: 'Such a wonderful designer team with great efficiency and efforts towards every single project. The designs are best and suitable with great ideas and key information and all in great pricing. 5 ⭐', sourceUrl: 'https://share.google/N9ESk685RwQa8DYSE' },
  { name: 'Falguni Chauhan', location: '', projectType: '', rating: 5, text: 'Excellent experience with Elevate Interiors & Landscapes. The team understood our requirements perfectly and delivered a beautiful, modern design with great attention to detail. Highly recommended!', sourceUrl: 'https://share.google/ZZh6Uv2kv6DHkSY6K' },
  { name: 'Arun Kumar', location: '', projectType: '', rating: 5, text: 'Quality work and polite staff. Overall a great experience', sourceUrl: 'https://share.google/oDzHTVZq1mvrjQHDG' },
  { name: 'Anjali Tiwari', location: '', projectType: '', rating: 5, text: 'It does its job in a very amazing way....❤️❤️', sourceUrl: 'https://share.google/jEk56qRB1HL19jvhh' }
];
const SHOW_PLACEHOLDER_REVIEWS = false;

const FAQS = [
  { question: 'How does a project start?', answer: 'Share a few details about the space using the enquiry form or WhatsApp. We can begin with a conversation about what you have in mind.' }, // EDIT: confirm before adding FAQPage JSON-LD
  { question: 'How long does a project take?', answer: 'Timing depends on the project scope, site and decisions involved. We can discuss the expected process after learning about your project.' }, // EDIT
  { question: 'Do you handle interiors and landscape in the same project?', answer: 'Elevate works across interiors and landscape design. Tell us about both parts and we can discuss the right scope.' }, // EDIT
  { question: 'Can you transform a terrace or rooftop?', answer: 'Terraces and rooftop lounges are part of the studio’s project portfolio. Share a few details to discuss your space.' }, // EDIT
  { question: 'Do you work outside Delhi NCR?', answer: 'The studio is based in Delhi NCR. Contact us with your project location to discuss it.' }, // EDIT
  { question: 'Do you offer turnkey execution?', answer: 'Turnkey Projects are among the studio’s services, from spatial planning and material sourcing to build, styling and handover.' }, // EDIT
  { question: 'How do I get a quote?', answer: 'Send the project location, the type of space and a short description through the enquiry form or WhatsApp. The studio can discuss next steps with you.' } // EDIT
];
const FORM_ENDPOINT = ''; // Optional: add a Formspree or Web3Forms endpoint before using an online form.


/* Elevate — redesign interactions */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

/* Header */
const header = $('.site-header');
const nav = $('.main-nav');
const menuToggle = $('.menu-toggle');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
$$('.main-nav a').forEach((a) => a.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

/* Hero title entrance */
requestAnimationFrame(() => setTimeout(() => $('.split-title')?.classList.add('is-in'), 150));

/* Reveal on scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.14, rootMargin: '0px 0px -40px' });
$$('.reveal, .about-image').forEach((el) => io.observe(el));

/* Custom cursor */
const cursor = $('.cursor');
window.addEventListener('pointermove', (e) => {
  if (!cursor) return;
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  cursor.style.opacity = '1';
}, { passive: true });
$$('a, button, .swipe-viewport, .project-card, .showcase-thumb').forEach((el) => {
  el.addEventListener('pointerenter', () => cursor.classList.add('is-hover'));
  el.addEventListener('pointerleave', () => cursor.classList.remove('is-hover'));
});

/* Project modal */
const modal = $('.project-modal');
const modalImage = $('.modal-image');
let projectReturnFocus = null;
const openModal = (card) => {
  if (!modal || !modalImage) return;
  projectReturnFocus = document.activeElement;
  const background = card.dataset.image ? `url("${card.dataset.image}")` : getComputedStyle(card).getPropertyValue('--bg');
  modalImage.style.setProperty('--bg', background);
  modalImage.style.backgroundImage = background;
  $('#modal-title').textContent = card.dataset.project || card.dataset.title || 'Project';
  $('#modal-location').textContent = card.dataset.location || card.dataset.cat || 'Delhi NCR';
  $('#modal-description').textContent = card.dataset.copy || card.dataset.desc || '';
  modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open'); $('.modal-close', modal)?.focus();
};
const closeModal = () => {
  if (!modal || !modal.classList.contains('is-open')) return;
  modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open'); projectReturnFocus?.focus();
};
$$('.project-card').forEach((card) => card.addEventListener('click', () => openModal(card)));
$('.modal-close')?.addEventListener('click', closeModal);
$('.modal-backdrop')?.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); if (e.key === 'Tab' && modal?.classList.contains('is-open')) trapFocus(e, modal); });

/* Contact form: open a prefilled message, or post to a configured endpoint. */
const form = $('#contact-form');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const values = Object.fromEntries(new FormData(form).entries());
  const body = `Name: ${values.name || '-'}\nEmail: ${values.email || '-'}\nProject location: ${values.location || '-'}\n\n${values.message || ''}`;
  if (FORM_ENDPOINT) {
    try {
      const response = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Form submission failed');
      $('#form-note').textContent = 'Thank you. Your enquiry has been sent.';
    } catch (error) { $('#form-note').textContent = 'The enquiry could not be sent. Please contact the studio by email or WhatsApp.'; }
  } else {
    window.location.href = `mailto:elevateinteriorslandscapes@gmail.com?subject=${encodeURIComponent(`Project enquiry from ${values.name || 'website'}`)}&body=${encodeURIComponent(body)}`;
    $('#form-note').textContent = 'Your email app will open with your project details ready to send.';
  }
  form.reset();
});

if ($("#swipe-viewport") && $("#showcase-slides") && $("#showcase-thumbs")) {
/* ---------- SWIPE SHOWCASE (no auto-advance) ---------- */
const viewport = $('#swipe-viewport');
const track = $('#showcase-slides');
const thumbsEl = $('#showcase-thumbs');
const dotsEl = null;
const captionEl = $('#showcase-caption');
const counterEl = $('#showcase-counter');
const items = SHOWCASE_ITEMS;
let current = 0;
let dragging = false;
let startX = 0;
let dragDelta = 0;
let moved = false;
let baseOffset = 0;
let wheelLock = false;

const slides = items.map((item, i) => {
  const slide = document.createElement('figure');
  slide.className = 'swipe-slide';
  slide.innerHTML = item.type === 'video'
    ? `<video src="${item.src}" poster="${item.poster || ""}" playsinline preload="auto" controls></video><button class="video-play" type="button" aria-label="Play video">▶</button><span class="swipe-tag">Video</span>`
    : `<img src="${item.src}" alt="${item.desc || item.title}" width="${item.width || 1200}" height="${item.height || 900}" draggable="false" loading="lazy" /><span class="swipe-tag">Photo</span>`;
  track.appendChild(slide);

  const thumb = document.createElement('button');
  thumb.type = 'button';
  thumb.className = 'showcase-thumb';
  thumb.setAttribute('aria-label', item.title);
  thumb.innerHTML = item.type === 'video'
    ? `<img src="${item.poster}" alt="" width="${item.posterWidth || 1200}" height="${item.posterHeight || 900}" /><span class="video-tag">VIDEO</span>`
    : `<img src="${item.src}" alt="" width="${item.width || 1200}" height="${item.height || 900}" loading="lazy" />`;
  thumb.addEventListener('click', () => goTo(i));
  thumbsEl.appendChild(thumb);

  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Go to ${item.title}`);
  dot.addEventListener('click', () => goTo(i));
  if (dotsEl) dotsEl.appendChild(dot);
  return slide;
});
const thumbEls = $$('.showcase-thumb', thumbsEl);
slides.forEach((slide) => {
  const v = slide.querySelector('video');
  const btn = slide.querySelector('.video-play');
  if (!v || !btn) return;
  slide.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.video-play, video')) e.stopPropagation();
  });
  const playVideo = () => { if (v.paused) v.play().catch(() => {}); };
  btn.addEventListener('pointerdown', (e) => { e.stopImmediatePropagation(); playVideo(); });
  btn.addEventListener('click', (e) => { e.stopPropagation(); playVideo(); });
  v.addEventListener('play', () => slide.classList.add('is-playing'));
  v.addEventListener('pause', () => slide.classList.remove('is-playing'));
  v.addEventListener('ended', () => slide.classList.remove('is-playing'));
});
const dotEls = [];

const offsetFor = (index) => {
  const slide = slides[index];
  const vw = viewport.clientWidth;
  const raw = slide.offsetLeft + slide.offsetWidth / 2 - vw / 2;
  const max = Math.max(0, track.scrollWidth - vw);
  return Math.min(Math.max(raw, 0), max);
};

function setTrack(offset, animate) {
  track.classList.toggle('is-dragging', !animate);
  track.style.transform = `translate3d(${-offset}px, 0, 0)`;
}

function goTo(index, { pauseVideos = true } = {}) {
  if (!items.length) return;
  current = (index + items.length) % items.length;
  slides.forEach((s, i) => {
    s.classList.toggle('is-active', i === current);
    const v = s.querySelector('video');
    if (v && i !== current && pauseVideos) v.pause();
  });
  thumbEls.forEach((t, i) => t.classList.toggle('is-active', i === current));
  dotEls.forEach((d, i) => d.classList.toggle('is-active', i === current));
  const item = items[current];
  counterEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  captionEl.innerHTML = `<div class="cat">${item.cat}</div><h3>${item.title}</h3><p>${item.desc}</p><ul class="showcase-tags">${item.tags.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  setTrack(offsetFor(current), true);
  baseOffset = offsetFor(current);
}

$('#showcase-prev')?.addEventListener('click', () => goTo(current - 1));
$('#showcase-next')?.addEventListener('click', () => goTo(current + 1));

/* Pointer swipe / drag (mouse, touch, pen) */
viewport.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.video-play, video')) return;
  dragging = true;
  moved = false;
  startX = e.clientX;
  dragDelta = 0;
  baseOffset = offsetFor(current);
  viewport.classList.add('is-dragging');
  viewport.setPointerCapture?.(e.pointerId);
});
viewport.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  dragDelta = e.clientX - startX;
  if (Math.abs(dragDelta) > 6) moved = true;
  if (!moved) return;
  const max = Math.max(0, track.scrollWidth - viewport.clientWidth);
  const next = Math.min(Math.max(baseOffset - dragDelta, 0), max);
  setTrack(next, false);
});
const endDrag = () => {
  if (!dragging) return;
  dragging = false;
  viewport.classList.remove('is-dragging');
  if (moved && Math.abs(dragDelta) > 60) {
    goTo(current + (dragDelta < 0 ? 1 : -1));
  } else {
    setTrack(offsetFor(current), true);
  }
};
viewport.addEventListener('pointerup', endDrag);
viewport.addEventListener('pointercancel', endDrag);
viewport.addEventListener('pointerleave', (e) => { if (e.buttons === 0) endDrag(); });

/* Trackpad / wheel horizontal swipe */
viewport.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 20) return;
  e.preventDefault();
  if (wheelLock) return;
  wheelLock = true;
  goTo(current + (e.deltaX > 0 ? 1 : -1));
  setTimeout(() => { wheelLock = false; }, 650);
}, { passive: false });

/* Keyboard arrows when showcase is focused */
viewport.setAttribute('tabindex', '0');
viewport.setAttribute('role', 'region');
viewport.setAttribute('aria-label', 'Swipe through project showcase');
viewport.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'ArrowLeft') goTo(current - 1);
});

/* Re-center on resize */
window.addEventListener('resize', () => setTrack(offsetFor(current), true));

/* Clicking a video inside a drag gesture should not toggle play */
viewport.addEventListener('click', (e) => {
  if (e.target.closest('.video-play, video')) return;
  if (moved) { e.preventDefault(); e.stopPropagation(); }
}, true);

if (items.length) goTo(0);


}


/* New interactions and renderers */
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const assetURL = (item) => item.image || item.src || '';
const toProjectCard = (item) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'selected-card';
  button.dataset.image = assetURL(item);
  button.dataset.project = item.title;
  button.dataset.location = item.location || item.cat || 'Delhi NCR';
  button.dataset.copy = item.desc || item.alt || '';
  button.setAttribute('aria-label', `View ${item.title}: ${item.cat || 'Elevate project'}`);
  button.innerHTML = `<img src="${escapeHTML(assetURL(item))}" alt="${escapeHTML(item.alt || item.desc || item.title)}" width="${item.width || 1200}" height="${item.height || 900}" loading="lazy" draggable="false"><span class="selected-card-caption"><small>${escapeHTML(item.cat || 'Elevate project')}</small><strong>${escapeHTML(item.title)}</strong></span>`;
  return button;
};

function initServices() {
  const list = $('#service-items');
  const preview = $('#service-preview');
  if (!list || !preview) return;
  let active = 0, timer = null, paused = false, interacted = false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  list.innerHTML = SERVICES.map((service, i) => `<article class="service-item${i === 0 ? ' is-active' : ''}"><button type="button" class="service-trigger" aria-expanded="${i === 0}" aria-controls="service-copy-${i}" data-service-index="${i}"><span class="service-number">${String(i + 1).padStart(2, '0')}</span><span class="service-title">${escapeHTML(service.title)}</span><span class="service-arrow" aria-hidden="true">↗</span></button><div class="service-copy" id="service-copy-${i}"${i === 0 ? '' : ' hidden'}><p>${escapeHTML(service.description)}</p><a class="service-explore" href="#contact" data-service-name="${escapeHTML(service.title)}">Explore service <span aria-hidden="true">↗</span></a></div></article>`).join('');
  const label = $('#service-image-label');
  const count = $('#service-image-count');
  const first = document.createElement('img');
  first.className = 'service-image is-visible';
  first.src = SERVICES[0].image; first.alt = SERVICES[0].alt; first.width = 1200; first.height = 900; first.loading = 'lazy';
  preview.prepend(first);
  function setActive(index) {
    active = (index + SERVICES.length) % SERVICES.length;
    $$('.service-item', list).forEach((row, i) => {
      row.classList.toggle('is-active', i === active);
      const btn = $('.service-trigger', row), copy = $('.service-copy', row);
      btn.setAttribute('aria-expanded', String(i === active));
      copy.hidden = i !== active;
    });
    const next = document.createElement('img');
    next.className = 'service-image'; next.src = SERVICES[active].image; next.alt = SERVICES[active].alt;
    next.width = 1200; next.height = 900; next.loading = 'lazy';
    preview.querySelectorAll('.service-image').forEach((img) => img.classList.remove('is-visible'));
    preview.appendChild(next);
    requestAnimationFrame(() => next.classList.add('is-visible'));
    setTimeout(() => preview.querySelectorAll('.service-image:not(.is-visible)').forEach((img) => img.remove()), 650);
    label.textContent = SERVICES[active].title;
    count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(SERVICES.length).padStart(2, '0')}`;
  }
  function schedule() {
    clearInterval(timer);
    if (!reduced && !paused && !interacted) timer = setInterval(() => setActive(active + 1), 5000);
  }
  list.addEventListener('click', (event) => {
    const button = event.target.closest('.service-trigger');
    if (!button) return;
    setActive(Number(button.dataset.serviceIndex)); interacted = true; clearInterval(timer);
    setTimeout(() => { interacted = false; schedule(); }, 6000);
  });
  list.addEventListener('pointerover', (event) => { const button=event.target.closest('.service-trigger'); if (button && matchMedia('(hover:hover)').matches) setActive(Number(button.dataset.serviceIndex)); });
  list.addEventListener('pointerenter', () => { paused = true; clearInterval(timer); });
  list.addEventListener('pointerleave', () => { paused = false; schedule(); });
  list.addEventListener('focusin', () => { paused = true; clearInterval(timer); });
  list.addEventListener('focusout', () => setTimeout(() => { if (!list.contains(document.activeElement)) { paused = false; schedule(); } }, 0));
  preview.addEventListener('pointerenter', () => { paused = true; clearInterval(timer); });
  preview.addEventListener('pointerleave', () => { paused = false; schedule(); });
  preview.addEventListener('focusin', () => { paused = true; clearInterval(timer); });
  preview.addEventListener('focusout', () => setTimeout(() => { if (!preview.contains(document.activeElement)) { paused = false; schedule(); } }, 0));
  setActive(0); schedule();
}

function initSelectedWork() {
  const viewport = $('#selected-work-viewport'), track = $('#selected-work-track'), toggle = $('#selected-work-toggle');
  if (!viewport || !track || !toggle) return;
  const cards = SELECTED_WORK.map(toProjectCard);
  [...cards, ...cards.map((card) => { const clone=card.cloneNode(true); clone.setAttribute('aria-hidden','true'); clone.tabIndex=-1; clone.querySelector('img').alt=''; return clone; })].forEach((card) => track.appendChild(card));
  let paused = false, dragging = false, moved = false, offset = 0, startX = 0, startOffset = 0, raf = 0;
  function cycleWidth() { return track.scrollWidth / 2; }
  function paint() { const cycle=cycleWidth(); if (cycle) offset=((offset%cycle)+cycle)%cycle; track.style.transform=`translate3d(${-offset}px,0,0)`; }
  function tick() { if (!paused && !dragging && !document.hidden) { offset += 0.38; paint(); } raf=requestAnimationFrame(tick); }
  toggle.addEventListener('click', () => { paused=!paused; toggle.setAttribute('aria-pressed',String(paused)); toggle.textContent=paused?'Play':'Pause'; toggle.setAttribute('aria-label',paused?'Play selected work carousel':'Pause selected work carousel'); });
  viewport.addEventListener('pointerenter', () => { viewport.dataset.hovered='true'; });
  viewport.addEventListener('pointerleave', () => { delete viewport.dataset.hovered; });
  viewport.addEventListener('focusin', () => { viewport.dataset.focused='true'; });
  viewport.addEventListener('focusout', () => setTimeout(() => { if (!viewport.contains(document.activeElement)) delete viewport.dataset.focused; }, 0));
  viewport.addEventListener('pointerdown', (event) => { if (event.target.closest('.selected-card')) { dragging=true; moved=false; startX=event.clientX; startOffset=offset; viewport.setPointerCapture?.(event.pointerId); track.classList.add('is-dragging'); } });
  viewport.addEventListener('pointermove', (event) => { if (!dragging) return; const dx=event.clientX-startX; if (Math.abs(dx)>6) moved=true; offset=startOffset-dx; paint(); });
  const end = () => { if (!dragging) return; dragging=false; track.classList.remove('is-dragging'); setTimeout(()=>{moved=false;},0); };
  viewport.addEventListener('pointerup', end); viewport.addEventListener('pointercancel', end);
  viewport.addEventListener('click', (event) => { if (moved) { event.preventDefault(); return; } const card=event.target.closest('.selected-card'); if (card) openModal(card); });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) paused=true;
  track.style.animation='none';
  viewport.addEventListener('mouseenter', () => { paused=true; });
  viewport.addEventListener('mouseleave', () => { if (!toggle.dataset.userPaused && !reduce) paused=false; });
  viewport.addEventListener('focusin', () => { paused=true; });
  viewport.addEventListener('focusout', () => setTimeout(() => { if (!viewport.contains(document.activeElement) && !toggle.dataset.userPaused && !reduce) paused=false; },0));
  toggle.addEventListener('click', () => { toggle.dataset.userPaused=paused?'true':''; if (!paused && !reduce) paused=false; });
  if (!reduce) raf=requestAnimationFrame(tick);
  window.addEventListener('resize', paint);
}

function reviewMarkup(review) {
  const initials=review.name.split(/\s+/).map((p)=>p[0]).join('').slice(0,2).toUpperCase() || 'C';
  const stars=Number(review.rating)||0;
  const context=[review.location,review.projectType].filter(Boolean).join(' · ');
  return `<article class="review-card${review.placeholder?' is-placeholder':''}"><span class="review-stars" aria-label="${stars ? `${stars} out of 5 stars` : 'Placeholder rating'}">${'★'.repeat(stars)}${'☆'.repeat(5-stars)}</span><span class="review-mark" aria-hidden="true">“</span><p class="review-copy">${escapeHTML(review.text)}</p>${review.placeholder?'<p class="review-placeholder">Placeholder · replace with an approved client review</p>':''}<div class="review-client"><span class="review-avatar" aria-hidden="true">${escapeHTML(initials)}</span><span><strong>${escapeHTML(review.name)}</strong>${context?`<small>${escapeHTML(context)}</small>`:''}</span></div></article>`;
}
function initReviews() {
  const grids=$$('.reviews-grid');
  if (!grids.length) return;
  const real=REVIEWS.filter((review)=>!review.placeholder);
  const average=real.length ? real.reduce((sum,review)=>sum+Number(review.rating||0),0)/real.length : 0;
  grids.forEach((grid)=>{
    const show=grid.dataset.showPlaceholders==='true' && SHOW_PLACEHOLDER_REVIEWS;
    const list=show?REVIEWS:real;
    grid.innerHTML=list.map(reviewMarkup).join('') + `<article class="review-cta"><svg class="review-plant" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 105V51M60 72C32 72 24 53 23 32c22 2 38 12 37 40Zm0-17c2-24 17-38 40-41 0 24-11 40-40 41ZM42 105h36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 105V51M60 72C32 72 24 53 23 32c22 2 38 12 37 40Zm0-17c2-24 17-38 40-41 0 24-11 40-40 41ZM42 105h36" fill="none" stroke="currentColor" stroke-width=".5"/></svg><small>MADE FOR YOUR SPACE</small><h3>Imagine your own space.</h3><p>Tell us what you would like to make room for.</p><button class="pill-button js-open-enquiry" type="button">Begin a project <span aria-hidden="true">↗</span></button></article>`;
  });
  $$('.rating-badge').forEach((badge)=>{
    if (!real.length) { badge.hidden=true; return; }
    badge.hidden=false; badge.textContent=`${average.toFixed(1)} ★★★★★ from ${real.length} reviews`;
  });
  const placeholders=REVIEWS.filter((review)=>review.placeholder).length;
  if (placeholders) console.warn(`Elevate: ${placeholders} placeholder reviews remain. Replace them before launch.`);
}

function initFAQs() {
  $$('.faq-list').forEach((list)=>{
    list.innerHTML=FAQS.map((item,i)=>`<article class="faq-item${i===0?' is-open':''}"><h3><button type="button" class="faq-trigger" aria-expanded="${i===0}" aria-controls="faq-answer-${i}" id="faq-question-${i}"><span>${escapeHTML(item.question)}</span><span class="faq-icon" aria-hidden="true">${i===0?'−':'+'}</span></button></h3><div class="faq-answer" id="faq-answer-${i}" role="region" aria-labelledby="faq-question-${i}"${i===0?'':' hidden'}><div><p>${escapeHTML(item.answer)}</p></div></div></article>`).join('');
    list.addEventListener('click',(event)=>{
      const button=event.target.closest('.faq-trigger'); if(!button)return;
      const item=button.closest('.faq-item'), wasOpen=item.classList.contains('is-open');
      $$('.faq-item',list).forEach((row)=>{row.classList.remove('is-open');const trigger=$('.faq-trigger',row);trigger.setAttribute('aria-expanded','false');$('.faq-icon',trigger).textContent='+';$('.faq-answer',row).hidden=true;});
      if(!wasOpen){item.classList.add('is-open');button.setAttribute('aria-expanded','true');$('.faq-icon',button).textContent='−';$('.faq-answer',item).hidden=false;}
    });
  });
}

function initProjectsPage() {
  const sections = {
    'residential': 'Residential',
    'commercial': 'Commercial',
    'landscape': 'Landscape & Terraces',
    'water-features': 'Water Features',
    'floor-plans': 'Floor Plans'
  };
  Object.entries(sections).forEach(([id,title])=>{
    const container=$(`#projects-${id}`); if(!container)return;
    const items=PROJECTS.filter((project)=>project.group===id);
    container.innerHTML=items.map((project)=>{
      const idx=PROJECTS.indexOf(project);
      return `<button type="button" class="project-gallery-card" data-project-index="${idx}" aria-label="Open ${escapeHTML(project.title)}, ${escapeHTML(title)}"><img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.alt||project.desc||project.title)}" width="${project.width||1200}" height="${project.height||900}" loading="lazy"><span class="project-gallery-caption"><small>${escapeHTML(project.cat||title)}</small><strong>${escapeHTML(project.title)}</strong></span></button>`;
    }).join('');
  });
  initLightbox();
  const tabs=$$('.project-subnav a');
  const observed=[...tabs.map((tab)=>$(tab.getAttribute('href'))).filter(Boolean)];
  if(observed.length){
    const spy=new IntersectionObserver((entries)=>entries.forEach((entry)=>{if(entry.isIntersecting){tabs.forEach((tab)=>{const active=tab.getAttribute('href')===`#${entry.target.id}`;tab.classList.toggle('is-active',active);if(active)tab.setAttribute('aria-current','location');else tab.removeAttribute('aria-current');});}}),{rootMargin:'-22% 0px -68% 0px',threshold:0});
    observed.forEach((section)=>spy.observe(section));
  }
}

function initLightbox() {
  const box=$('#project-lightbox'); if(!box)return;
  const image=$('.lightbox-image',box), caption=$('.lightbox-caption',box), close=$('.lightbox-close',box);
  let index=0,returnFocus=null,startX=0;
  function show(next){index=(next+PROJECTS.length)%PROJECTS.length;const item=PROJECTS[index];image.src=item.image;image.alt=item.alt||item.title;image.width=item.width||1200;image.height=item.height||900;caption.innerHTML=`<strong>${escapeHTML(item.title)}</strong><span>${escapeHTML(item.cat||'Elevate project')}</span>`;}
  function open(next,trigger){index=next;returnFocus=trigger;show(index);box.classList.add('is-open');box.setAttribute('aria-hidden','false');document.body.classList.add('lightbox-open');close.focus();}
  function shut(){box.classList.remove('is-open');box.setAttribute('aria-hidden','true');document.body.classList.remove('lightbox-open');if(returnFocus)returnFocus.focus();}
  $$('.project-gallery-card').forEach((card)=>card.addEventListener('click',()=>open(Number(card.dataset.projectIndex),card)));
  close.addEventListener('click',shut);$('.lightbox-backdrop',box).addEventListener('click',shut);
  $('.lightbox-prev',box).addEventListener('click',()=>show(index-1));$('.lightbox-next',box).addEventListener('click',()=>show(index+1));
  image.addEventListener('pointerdown',(event)=>{startX=event.clientX;});
  image.addEventListener('pointerup',(event)=>{const delta=event.clientX-startX;if(Math.abs(delta)>60)show(index+(delta<0?1:-1));});
  document.addEventListener('keydown',(event)=>{
    if(!box.classList.contains('is-open'))return;
    if(event.key==='Escape')shut();
    if(event.key==='ArrowLeft')show(index-1);
    if(event.key==='ArrowRight')show(index+1);
    if(event.key==='Tab')trapFocus(event,box);
  });
  box._close=shut;
}
function trapFocus(event,root) {
  const focusable=$$('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',root).filter((el)=>el.offsetParent!==null);
  if(!focusable.length)return;
  const first=focusable[0],last=focusable[focusable.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
}

initServices();
initSelectedWork();
initReviews();
initFAQs();
initProjectsPage();
$('#footer-year') && ($('#footer-year').textContent = new Date().getFullYear());
$$('.js-open-enquiry').forEach((button)=>button.addEventListener('click',(event)=>{event.preventDefault();$('#open-enquiry')?.click();}));

document.addEventListener('pointerover',(event)=>{if(event.target.closest('.service-trigger,.selected-card,.faq-trigger,.project-gallery-card,.project-subnav a,.side-btn'))cursor?.classList.add('is-hover');});
document.addEventListener('pointerout',(event)=>{if(event.target.closest('.service-trigger,.selected-card,.faq-trigger,.project-gallery-card,.project-subnav a,.side-btn'))cursor?.classList.remove('is-hover');});
const topButton=$('#scroll-top');
if(topButton){
  const updateTop=()=>{const show=window.scrollY>600;topButton.classList.toggle('is-visible',show);topButton.setAttribute('aria-hidden',String(!show));topButton.tabIndex=show?0:-1;};
  window.addEventListener('scroll',updateTop,{passive:true});updateTop();
  topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
}
$$('.service-explore').forEach((link)=>link.addEventListener('click',()=>{
  const select=$('#enq-form select[name="type"]'); if(select) select.value=link.dataset.serviceName.includes('Landscape')||link.dataset.serviceName.includes('Terrace')?'Landscape Design':link.dataset.serviceName.includes('Turnkey')?'Turnkey Project':link.dataset.serviceName.includes('Commercial')?'Commercial Interiors':'Residential Interiors';
}));
if($('#selected-work-viewport')){
  const viewport=$('#selected-work-viewport');
  viewport.addEventListener('keydown',(event)=>{if(event.key==='ArrowLeft')viewport.scrollLeft-=280;if(event.key==='ArrowRight')viewport.scrollLeft+=280;});
}
if($('#contact-form')){
  // Existing contact form handler above opens a prefilled mailto when no endpoint is configured.
}

/* Accessible enquiry dialog, shared by both pages. */
(function(){
  const modal=document.getElementById('enquiry-modal');
  const form=document.getElementById('enq-form');
  const note=document.getElementById('enq-note');
  const openers=$$('[data-open-enquiry]');
  if(!modal||!form)return;
  let returnFocus=null;
  function open(trigger){returnFocus=trigger||document.activeElement;modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.classList.add('enq-open');setTimeout(()=>form.querySelector('input')?.focus(),50);}
  function close(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('enq-open');returnFocus?.focus();}
  openers.forEach((button)=>button.addEventListener('click',(event)=>{event.preventDefault();open(button);}));
  modal.querySelectorAll('[data-close]').forEach((element)=>element.addEventListener('click',close));
  document.addEventListener('keydown',(event)=>{if(!modal.classList.contains('is-open'))return;if(event.key==='Escape')close();if(event.key==='Tab')trapFocus(event,modal);});
  form.addEventListener('submit',(event)=>{
    event.preventDefault();const data=new FormData(form);
    const name=String(data.get('name')||'').trim(),email=String(data.get('email')||'').trim(),message=String(data.get('message')||'').trim();
    if(!name||!email||!message){note.textContent='Please fill in your name, email and project details.';return;}
    const body=`Name: ${name}\nEmail: ${email}\nPhone: ${data.get('phone')||'-'}\nCity: ${data.get('city')||'-'}\nProject type: ${data.get('type')||'-'}\n\n${message}`;
    window.location.href=`mailto:elevateinteriorslandscapes@gmail.com?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    note.textContent=`Thank you, ${name}. Your email app will open with your enquiry ready to send.`;form.reset();
  });
})();
