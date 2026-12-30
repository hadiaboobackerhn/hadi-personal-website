/* ============================================================
   HADI CREATIONS — Simple Static Portfolio Script
   To add a new post: drop an image into assets/posts/ and add
   one entry to the POSTS array below.
   ============================================================ */

const CATEGORY_LABELS = {
  all: 'All',
  events: 'Events & Culture',
  campaigns: 'Community & Campaigns',
  sports: 'Sports & Highlights',
};

const POSTS = [
  {
    id: 1,
    file: 'assets/posts/post-01.webp',
    title: 'Bekal Fort Study Tour',
    category: 'events',
    type: 'Carousel',
    date: 'May 15, 2026',
    origSize: '3041 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXD62xD56a/',
    desc: 'Editorial Malayalam typography poster with custom architectural illustration for K P Madana Master Smaraka Granthalaya’s Vayanakkalari 2026 study tour.',
  },
  {
    id: 2,
    file: 'assets/posts/post-02.webp',
    title: 'Light Upon Light — After 06',
    category: 'sports',
    type: 'Carousel',
    date: 'May 15, 2026',
    origSize: '4096 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXCTLaD81m/',
    desc: 'Clean lavender scoreboard graphic tracking Tigress, Dijla, and Euphrates standings for Ghousiya Dars Bedrampalla Meelad Fest 2025.',
  },
  {
    id: 3,
    file: 'assets/posts/post-03.webp',
    title: 'Thulunadu Leadership Campaign',
    category: 'campaigns',
    type: 'Carousel',
    date: 'May 15, 2026',
    origSize: '3200 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXBD3yD8mj/',
    desc: 'Candid portrait-led campaign poster combining warm auto-rickshaw tones with strong stacked Malayalam display lettering.',
  },
  {
    id: 4,
    file: 'assets/posts/post-04.webp',
    title: 'Kerala Quest 2026',
    category: 'events',
    type: 'Carousel',
    date: 'Dec 23, 2026',
    origSize: '500 × 640',
    url: 'https://www.instagram.com/hadi.creations_/p/DhUnmlBD8RI/',
    desc: 'Vibrant yellow-on-purple quiz competition poster designed for Balasangham Kumbla AC’s area-level Kerala Quest contest.',
  },
  {
    id: 5,
    file: 'assets/posts/post-05.webp',
    title: 'Balasangham Enmakaje Committee',
    category: 'campaigns',
    type: 'Single Poster',
    date: 'Dec 23, 2026',
    origSize: '2953 × 3780',
    url: 'https://www.instagram.com/hadi.creations_/p/DhUna5QN2NX/',
    desc: 'Playful festive team-grid poster introducing the newly elected office bearers of Balasangham Enmakaje Village.',
  },
  {
    id: 6,
    file: 'assets/posts/post-06.webp',
    title: 'SSLC Congratulations',
    category: 'sports',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '4096 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXD-UZD90E/',
    desc: 'Crisp purple congratulatory square post celebrating SSLC student achievers for K P Madana Master Smaraka Granthalaya.',
  },
  {
    id: 7,
    file: 'assets/posts/post-07.webp',
    title: 'Grama Sabha — Ward 17',
    category: 'campaigns',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '3041 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXDvOAD4Uf/',
    desc: 'High-visibility red and white civic announcement poster inviting residents to the Enmakaje Grama Panchayath Ward 17 assembly.',
  },
  {
    id: 8,
    file: 'assets/posts/post-08.webp',
    title: 'Hridayapoorvam — Pothichoru',
    category: 'events',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '3041 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXDqe8D9mK/',
    desc: 'Fresh banana-leaf green poster with custom Malayalam lettering for DYFI Enmakaje’s community meal initiative at Kasaragod General Hospital.',
  },
  {
    id: 9,
    file: 'assets/posts/post-09.webp',
    title: 'Jalaliyya Ratheeb — Illustrated',
    category: 'events',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '4096 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXDUTwDy9O/',
    desc: 'Daylight architectural illustration of the masjid paired with clean hand-lettered Malayalam calligraphy for the annual spiritual gathering.',
  },
  {
    id: 11,
    file: 'assets/posts/post-11.webp',
    title: 'Jalaliyya Ratheeb — Night Edition',
    category: 'events',
    type: 'Carousel',
    date: 'May 15, 2026',
    origSize: '2953 × 3780',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXDH3bj4aW/',
    desc: 'Warm glowing nocturnal companion poster for Nadubail Masjid’s Jalaliyya Ratheeb, pairing golden headline glow with dramatic lighting.',
  },
  {
    id: 12,
    file: 'assets/posts/post-12.webp',
    title: 'Personal Training — JaabieFit',
    category: 'sports',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '3041 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXDC2mj92F/',
    desc: 'Dark monochrome fitness promo accented with bright yellow brush-script typography for Fitness Club Kumbla.',
  },
  {
    id: 13,
    file: 'assets/posts/post-13.webp',
    title: 'Cradle Ceremony — Nafeesa Mehar',
    category: 'events',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '3150 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXC93wD3ec/',
    desc: 'Soft blush pastel invitation poster featuring delicate serif-inspired typography and a minimalist wooden cradle illustration.',
  },
  {
    id: 14,
    file: 'assets/posts/post-14.webp',
    title: 'AIDWA Unit Conference — Nalka',
    category: 'campaigns',
    type: 'Carousel',
    date: 'May 15, 2026',
    origSize: '3166 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXCyrXjxwU/',
    desc: 'High-impact crimson and matte black conference poster anchored by strong condensed English typography and textured contrast.',
  },
  {
    id: 15,
    file: 'assets/posts/post-15.webp',
    title: 'Team Kiswa — Winners',
    category: 'sports',
    type: 'Carousel',
    date: 'May 15, 2026',
    origSize: '4096 × 2560',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXCqrBD7XZ/',
    desc: 'Widescreen victory banner celebrating Noorul Huda Madrasa Bedrampalla’s winning squad at the Light Upon Light Meelad Fest.',
  },
  {
    id: 16,
    file: 'assets/posts/post-16.webp',
    title: 'Vayanakkalari 2026 Inauguration',
    category: 'events',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '516 × 640',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXBrTOD5kD/',
    desc: 'Golden ochre reading-camp poster for K P Madana Master Smaraka Granthalaya Kuredka with clean date-card hierarchy.',
  },
  {
    id: 17,
    file: 'assets/posts/post-17.webp',
    title: 'Balavedi Vacation Camp 2026',
    category: 'events',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '3303 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXBlaoD1Fn/',
    desc: 'Atmospheric dark earthy poster with crisp geometric headline typography announcing a month-long art, reading, and games camp.',
  },
  {
    id: 18,
    file: 'assets/posts/post-18.webp',
    title: 'Badoor Election Convention',
    category: 'campaigns',
    type: 'Carousel',
    date: 'May 15, 2026',
    origSize: '3103 × 4096',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXBNXfD6Vf/',
    desc: 'Energetic red-gradient campaign poster featuring oversized vertical Malayalam syllable stacking and layered portrait framing. Also adapted for Puthige.',
  },
  {
    id: 21,
    file: 'assets/posts/post-21.webp',
    title: 'Bhoomiyude Avakashikal',
    category: 'campaigns',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '564 × 640',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXAwwLD76E/',
    desc: 'Human-centered campaign graphic highlighting land-title distribution for 23 families in Nadubail with bold headline treatment.',
  },
  {
    id: 22,
    file: 'assets/posts/post-22.webp',
    title: 'Venalthumbi Kalajatha',
    category: 'events',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '475 × 640',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXAobKjxNS/',
    desc: 'Sunburst yellow cultural procession poster bursting with fluttering blue butterflies and bold stacked Malayalam type.',
  },
  {
    id: 24,
    file: 'assets/posts/post-24.webp',
    title: 'Captain in Kumbla',
    category: 'campaigns',
    type: 'Single Poster',
    date: 'May 15, 2026',
    origSize: '549 × 640',
    url: 'https://www.instagram.com/hadi.creations_/p/DYXAPYvjzNE/',
    desc: 'Iconic deep-red and pure-white portrait poster echoing the bold simplicity and punch of classic editorial print.',
  },
  // Additional uploaded & Photoshop archive works (Ward 17 / LDF Enmakaje 2025)
  {
    id: 25,
    file: 'assets/posts/post-25.webp',
    title: 'Enmakaje LDF Typography Mark',
    category: 'campaigns',
    type: 'Badge / Mark',
    date: '2025',
    origSize: '1024 × 1024',
    url: '',
    desc: 'Custom rounded Malayalam wordmark and emblem designed in bold white on solid crimson for Enmakaje campaign branding.',
  },
  {
    id: 26,
    file: 'assets/posts/post-26.webp',
    title: 'Victory Written by Struggle',
    category: 'campaigns',
    type: 'Poster',
    date: 'Dec 2025',
    origSize: '768 × 1024',
    url: '',
    desc: 'On-ground victory rally poster combining live march photography with bold geometric crimson Malayalam display lettering.',
  },
  {
    id: 27,
    file: 'assets/posts/post-27.webp',
    title: 'Kerala LDF Wide Banner',
    category: 'campaigns',
    type: 'Banner',
    date: '2025',
    origSize: '1024 × 389',
    url: '',
    desc: 'Horizontal cover banner pairing crisp white Malayalam headline type with a stylized Kerala map ribbon motif.',
  },
  {
    id: 28,
    file: 'assets/posts/post-28.webp',
    title: 'Maniyampara Ward 16 Nomination',
    category: 'campaigns',
    type: 'Poster',
    date: '2025',
    origSize: '853 × 1024',
    url: '',
    desc: 'Cool sky-blue and deep-navy Malayalam campaign announcement poster with subtle watermark background typography.',
  },
  {
    id: 29,
    file: 'assets/posts/post-29.webp',
    title: 'WhatsApp Channel Promo',
    category: 'campaigns',
    type: 'Social Graphic',
    date: '2025',
    origSize: '1024 × 1024',
    url: '',
    desc: 'Clean social promo graphic pairing a tilted smartphone mockup, floating icon depth, and a scannable QR card.',
  },
  {
    id: 32,
    file: 'assets/posts/post-32.webp',
    title: 'Vikasanam Thudarum — Cobalt',
    category: 'campaigns',
    type: 'Print Poster',
    date: '2025',
    origSize: '5906 × 7795',
    url: '',
    desc: 'Electric blue duotone campaign poster accented with bold yellow Malayalam lettering and layered background name text.',
  },
  {
    id: 33,
    file: 'assets/posts/post-33.webp',
    title: 'Thank You Poster (Bilingual Set)',
    category: 'campaigns',
    type: 'Bilingual Series',
    date: 'Dec 2025',
    origSize: '5906 × 5906',
    url: '',
    desc: 'Warm golden square gratitude poster featuring layered Malayalam display lettering paired with English subtext. Also adapted in Kannada.',
  },
  {
    id: 37,
    file: 'assets/posts/post-37.webp',
    title: 'Perla–Poovanadka Road — ₹4 Cr',
    category: 'campaigns',
    type: '7-Poster Series',
    date: '2025',
    origSize: '5906 × 7087',
    url: '',
    desc: 'Representative card from a consistent 7-part yellow and deep-crimson development highlights poster series.',
  },
  // Additional 2026 Manjeshwaram campaign uploads
  {
    id: 41,
    file: 'assets/posts/post-41.webp',
    title: 'Manjeshwaram Halftone Type Poster',
    category: 'campaigns',
    type: 'Typography Poster',
    date: '2026',
    origSize: '1024 × 1024',
    url: '',
    desc: 'Punchy square typography poster combining radial red sunburst halftone dots with stacked white and yellow Malayalam display lettering.',
  },
  {
    id: 45,
    file: 'assets/posts/post-45.webp',
    title: 'K. R. Jayananda — Cinematic Rally Edit',
    category: 'campaigns',
    type: 'Photo Manipulation',
    date: '2026',
    origSize: '853 × 1024',
    url: '',
    desc: 'Moody cinematic photo composite blending stormy skies, waving flags, and sleek semi-transparent Malayalam headline typography.',
  },
  {
    id: 47,
    file: 'assets/posts/post-47.webp',
    title: 'K. R. Jayananda — Golden Crowd Edit',
    category: 'campaigns',
    type: 'Photo Manipulation',
    date: '2026',
    origSize: '768 × 1024',
    url: '',
    desc: 'Warm sunlit composite blending symmetrical stairwell framing, a packed crowd backdrop, and bold white Malayalam display typography.',
  },
  // Additional uploaded posters + Noorul Huda Madrasa Bedrampalla (2024–2026)
  {
    id: 48,
    file: 'assets/posts/post-48.webp',
    title: 'Balasangham Kumbla Membership Launch',
    category: 'campaigns',
    type: 'Event Poster',
    date: '2026',
    origSize: '800 × 1024',
    url: '',
    desc: 'Deep maroon editorial event-recap poster pairing bold yellow Malayalam typography, pull-quote, and framed group photography.',
  },
  {
    id: 49,
    file: 'assets/posts/post-49.webp',
    title: 'Noore Hira — Meelad Fest 2025',
    category: 'events',
    type: 'Event Poster',
    date: 'Sep 2025',
    origSize: '792 × 1024',
    url: '',
    desc: 'Clean blue-and-white architectural illustration poster announcing Nadubail Masjid’s Noore Hira Meelad Fest 2025.',
  },
  {
    id: 51,
    file: 'assets/posts/post-51.webp',
    title: 'Reehul Madeena 2026 — Day 2 Schedule',
    category: 'events',
    type: 'Event Poster',
    date: 'Aug 2026',
    origSize: '2835 × 3780',
    url: '',
    desc: 'Vibrant crimson and emerald green program schedule poster pairing bold display lettering with green dome artwork.',
  },
  {
    id: 54,
    file: 'assets/posts/post-54.webp',
    title: 'Reehul Madeena — Live Updates Promo',
    category: 'events',
    type: 'Social Mockup',
    date: 'Aug 2026',
    origSize: '5906 × 6732',
    url: '',
    desc: 'Purple smartphone-mockup promo card featuring QR scan code and bold vertical type directing guests to live fest scores.',
  },
  {
    id: 55,
    file: 'assets/posts/post-55.webp',
    title: 'Reehul Madeena 2026 — Final Result',
    category: 'sports',
    type: 'Scoreboard',
    date: 'Aug 2026',
    origSize: '5906 × 5906',
    url: '',
    desc: 'Rich burgundy-and-gold final tally board showing Vaadi Raihan (345) and Vaadi Furqan (300) standings.',
  },
  {
    id: 56,
    file: 'assets/posts/post-56.webp',
    title: 'Team Vaadi Raihan — Winners 2026',
    category: 'sports',
    type: 'Victory Banner',
    date: 'Aug 2026',
    origSize: '9449 × 5906',
    url: '',
    desc: 'Depth-layered widescreen victory banner with oversized white headline tucked cleanly behind the winning squad. Part of a 2024–2026 fest series.',
  },
  {
    id: 57,
    file: 'assets/posts/post-57.webp',
    title: 'Light Upon Light 2025 — Live Thumbnail',
    category: 'events',
    type: 'YouTube Thumbnail',
    date: 'Sep 2025',
    origSize: '1280 × 720',
    url: '',
    desc: 'Warm golden lantern livestream thumbnail designed for the 2025 Light Upon Light Meelad Fest broadcast.',
  },
  {
    id: 59,
    file: 'assets/posts/post-59.webp',
    title: 'Noorun Ala Noor 2024 — Kalaprathibha',
    category: 'sports',
    type: 'Highlight Card',
    date: 'Sep 2024',
    origSize: '2953 × 2953',
    url: '',
    desc: 'Golden-ochre split highlight poster celebrating both Kalaprathibha and Kalathilakam winners at the 2024 fest.',
  },
];

// NHC Service Centre CSC Perla — AI Video Ads (created with Claude)
const VIDEOS = [
  {
    id: 1,
    file: 'assets/videos/nhc-ad-01.mp4',
    poster: 'assets/videos/vid-01.webp',
    title: 'All In One Place — NHC Ad',
    duration: '0:48',
    desc: 'Animated Malayalam story showing how citizens can access multiple government e-services in one stop at NHC Service Centre CSC Perla.',
  },
  {
    id: 2,
    file: 'assets/videos/nhc-ad-02.mp4',
    poster: 'assets/videos/vid-02.webp',
    title: 'Gold Shop PAN Story Ad',
    duration: '0:52',
    desc: 'Short narrative ad walking through a family wedding gold purchase and quick PAN card assistance through NHC Perla.',
  },
  {
    id: 3,
    file: 'assets/videos/nhc-ad-03.mp4',
    poster: 'assets/videos/vid-03.webp',
    title: 'Local Body Services Ad',
    duration: '0:45',
    desc: 'Light-hearted neighbourhood story highlighting everyday local body and panchayath online services available at the centre.',
  },
  {
    id: 4,
    file: 'assets/videos/nhc-ad-04.mp4',
    poster: 'assets/videos/vid-04.webp',
    title: 'New PAN Card — Breaking News',
    duration: '0:35',
    desc: 'Playful TV breaking-news parody announcing fast PAN card services for residents in Perla.',
  },
  {
    id: 5,
    file: 'assets/videos/nhc-ad-05.mp4',
    poster: 'assets/videos/vid-05.webp',
    title: 'Police Online Services Ad',
    duration: '0:54',
    desc: 'Festival-committee storyline explaining online police clearance and event permission filings done easily at CSC Perla.',
  },
  {
    id: 6,
    file: 'assets/videos/nhc-ad-06.mp4',
    poster: 'assets/videos/vid-06.webp',
    title: 'Sharadachechi — Pink Ration Card',
    duration: '0:45',
    desc: 'Relatable household story reel informing residents about pink ration card updates and eligibility services.',
  },
  {
    id: 7,
    file: 'assets/videos/nhc-ad-07.mp4',
    poster: 'assets/videos/vid-07.webp',
    title: 'Water Authority BPL Ad',
    duration: '0:56',
    desc: 'Continuation character ad explaining Kerala Water Authority BPL billing benefits and online support at NHC Perla.',
  },
];

// State
let activeFilter = 'all';
let activeView = 'wall';
let visiblePosts = [...POSTS];
let currentLightboxIdx = 0;
let currentVideoIdx = 0;

// DOM refs (optional depending on whether we are on index.html or works.html)
const posterWall = document.getElementById('posterWall');
const posterIndex = document.getElementById('posterIndex');
const indexPreview = document.getElementById('indexPreview');
const indexPreviewImg = document.getElementById('indexPreviewImg');
const header = document.getElementById('siteHeader');
const progressBar = document.getElementById('progressBar');
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
const lightbox = document.getElementById('lightbox');
const videoGrid = document.getElementById('videoGrid');
const videoModal = document.getElementById('videoModal');
const vmPlayer = document.getElementById('vmPlayer');
const copyToast = document.getElementById('copyToast');

const pad2 = (n) => String(n).padStart(2, '0');

// Update category counts dynamically
function updateCounts() {
  const allEl = document.getElementById('countAll');
  if (!allEl) return;
  allEl.textContent = POSTS.length;
  document.getElementById('countEvents').textContent = POSTS.filter((p) => p.category === 'events').length;
  document.getElementById('countCampaigns').textContent = POSTS.filter((p) => p.category === 'campaigns').length;
  document.getElementById('countSports').textContent = POSTS.filter((p) => p.category === 'sports').length;
}

const hasScrollFX = document.body.classList.contains('page-works') || document.body.classList.contains('page-home');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let scrollObserver = null;

function setupScrollObserver() {
  if (!hasScrollFX || prefersReduced || !('IntersectionObserver' in window)) {
    return;
  }
  if (scrollObserver) scrollObserver.disconnect();
  scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
}

function observeScrollElements(root = document, stagger = false) {
  if (!hasScrollFX) return;
  const targets = root.querySelectorAll(
    '.section-head-split, .toolbar, .poster-card, .index-row, .web-card, .video-card, .archive-note, .about-heading-col, .about-content-col, .quiet-note'
  );
  if (!scrollObserver) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }
  targets.forEach((el, idx) => {
    if (el.classList.contains('in')) return;
    el.classList.add('scroll-anim');
    if (idx % 2 === 1) el.classList.add('tilt-r');
    if (stagger) {
      el.style.setProperty('--anim-delay', `${Math.min(idx % 5, 4) * 85}ms`);
    }
    scrollObserver.observe(el);
  });
}

// Render Masonry Wall + Index List
function renderArchive() {
  if (!posterWall || !posterIndex) return;
  visiblePosts = activeFilter === 'all'
    ? [...POSTS]
    : POSTS.filter((p) => p.category === activeFilter);

  // Masonry Wall
  posterWall.innerHTML = visiblePosts.map((p, idx) => `
    <button type="button" class="poster-card" data-open-id="${p.id}" aria-label="View ${p.title}">
      <div class="poster-media">
        <img src="${p.file}" alt="${p.title} — ${CATEGORY_LABELS[p.category]} poster by Hadi Creations" loading="lazy" />
        <span class="poster-num">${pad2(idx + 1)}</span>
        ${p.type === 'Carousel' ? '<span class="poster-pill">Carousel</span>' : ''}
      </div>
      <div class="poster-caption">
        <div>
          <h3>${p.title}</h3>
          <span class="cat">${CATEGORY_LABELS[p.category]}</span>
        </div>
        <span class="poster-arrow" aria-hidden="true">↗</span>
      </div>
    </button>
  `).join('');

  // Index View
  posterIndex.innerHTML = visiblePosts.map((p, idx) => `
    <button type="button" class="index-row" data-open-id="${p.id}" data-preview="${p.file}">
      <span class="idx-num">${pad2(idx + 1)}</span>
      <span class="idx-title">${p.title}</span>
      <span class="idx-cat">${CATEGORY_LABELS[p.category]}</span>
      <span class="idx-type">${p.type}</span>
      <span class="idx-date">${p.date.includes(', ') ? p.date.replace(', ', ' ’').slice(0, -4) + p.date.slice(-2) : p.date}</span>
      <span class="idx-open" aria-hidden="true">↗</span>
    </button>
  `).join('');

  if (hasScrollFX && scrollObserver) {
    observeScrollElements(posterWall, true);
    observeScrollElements(posterIndex, false);
  }

  // Attach hover preview listeners for Index view
  posterIndex.querySelectorAll('.index-row').forEach((row) => {
    row.addEventListener('mouseenter', () => {
      indexPreviewImg.src = row.dataset.preview;
      indexPreview.classList.add('visible');
    });
    row.addEventListener('mouseleave', () => {
      indexPreview.classList.remove('visible');
    });
  });
}

// Track cursor for floating index preview
document.addEventListener('mousemove', (e) => {
  if (!indexPreview || !indexPreview.classList.contains('visible')) return;
  const x = Math.min(window.innerWidth - 245, e.clientX + 24);
  const y = Math.min(window.innerHeight - 280, Math.max(20, e.clientY - 120));
  indexPreview.style.left = `${x}px`;
  indexPreview.style.top = `${y}px`;
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on);
    });
    indexPreview.classList.remove('visible');
    renderArchive();
  });
});

// View toggle (Wall / Index)
document.querySelectorAll('.view-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeView = btn.dataset.view;
    document.querySelectorAll('.view-btn').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
    posterWall.classList.toggle('hidden', activeView !== 'wall');
    posterIndex.classList.toggle('hidden', activeView !== 'index');
    indexPreview.classList.remove('visible');
  });
});

// ==================== LIGHTBOX ====================
function openLightboxById(id) {
  let idx = visiblePosts.findIndex((p) => p.id === id);
  if (idx === -1) {
    // Opened from hero stage while filtered out: switch to full list
    visiblePosts = [...POSTS];
    idx = visiblePosts.findIndex((p) => p.id === id);
  }
  if (idx === -1) return;
  currentLightboxIdx = idx;
  updateLightbox();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function updateLightbox() {
  const p = visiblePosts[currentLightboxIdx];
  document.getElementById('lbImg').src = p.file;
  document.getElementById('lbImg').alt = p.title;
  document.getElementById('lbCounter').textContent = `${pad2(currentLightboxIdx + 1)} / ${pad2(visiblePosts.length)}`;
  document.getElementById('lbBadge').textContent = p.type;
  document.getElementById('lbTitle').textContent = p.title;
  document.getElementById('lbCategory').textContent = CATEGORY_LABELS[p.category];
  document.getElementById('lbDesc').textContent = p.desc;
  document.getElementById('lbDate').textContent = p.date;
  document.getElementById('lbFormat').textContent = p.type;
  document.getElementById('lbSize').textContent = p.origSize + ' px';
  const instaLink = document.getElementById('lbInstaLink');
  if (p.url) {
    instaLink.href = p.url;
    instaLink.classList.remove('hidden');
  } else {
    instaLink.classList.add('hidden');
  }
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function stepLightbox(dir) {
  currentLightboxIdx = (currentLightboxIdx + dir + visiblePosts.length) % visiblePosts.length;
  updateLightbox();
}

function renderVideos() {
  if (!videoGrid) return;
  videoGrid.innerHTML = VIDEOS.map((v, idx) => `
    <button type="button" class="video-card" data-video-idx="${idx}" aria-label="Play ${v.title}">
      <div class="video-thumb">
        <img src="${v.poster}" alt="${v.title} video thumbnail" width="480" height="853" loading="lazy" />
        <span class="video-num">${pad2(v.id)}</span>
        <span class="video-play" aria-hidden="true"><i>▶</i></span>
        <span class="video-dur">${v.duration}</span>
      </div>
      <div class="video-info">
        <h3>${v.title}</h3>
        <span>AI Video · Click to play</span>
      </div>
    </button>
  `).join('') + `
    <a href="https://nhcperla.online" target="_blank" rel="noopener noreferrer" class="video-card video-card-cta">
      <div class="video-cta-inner">
        <span class="mono">SERIES HOME</span>
        <h3>NHC Service Centre CSC Perla</h3>
        <p>Visit the live portal paired with these 7 Malayalam AI ad reels.</p>
        <span class="mono video-cta-link">Visit nhcperla.online ↗</span>
      </div>
    </a>
  `;
}

function openVideoModal(idx) {
  currentVideoIdx = idx;
  updateVideoModal();
  videoModal.classList.add('open');
  videoModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function updateVideoModal() {
  const v = VIDEOS[currentVideoIdx];
  document.getElementById('vmCounter').textContent = `${pad2(currentVideoIdx + 1)} / ${pad2(VIDEOS.length)}`;
  document.getElementById('vmTitle').textContent = v.title;
  document.getElementById('vmDesc').textContent = v.desc;
  document.getElementById('vmDuration').textContent = v.duration;
  vmPlayer.poster = v.poster;
  vmPlayer.src = v.file;
  vmPlayer.play().catch(() => {});
}

function closeVideoModal() {
  vmPlayer.pause();
  vmPlayer.removeAttribute('src');
  vmPlayer.load();
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function stepVideoModal(dir) {
  currentVideoIdx = (currentVideoIdx + dir + VIDEOS.length) % VIDEOS.length;
  updateVideoModal();
}

// Event delegation for opening posters & videos anywhere
document.addEventListener('click', (e) => {
  const vTrigger = e.target.closest('[data-video-idx]');
  if (vTrigger) {
    openVideoModal(Number(vTrigger.dataset.videoIdx));
    return;
  }
  const trigger = e.target.closest('[data-open-id]');
  if (trigger) {
    openLightboxById(Number(trigger.dataset.openId));
  }
});

const vmClose = document.getElementById('vmClose');
if (vmClose) {
  vmClose.addEventListener('click', closeVideoModal);
  document.getElementById('vmBackdrop').addEventListener('click', closeVideoModal);
  document.getElementById('vmPrev').addEventListener('click', () => stepVideoModal(-1));
  document.getElementById('vmNext').addEventListener('click', () => stepVideoModal(1));
}

const lbClose = document.getElementById('lbClose');
if (lbClose) {
  lbClose.addEventListener('click', closeLightbox);
  document.getElementById('lbBackdrop').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lbNext').addEventListener('click', () => stepLightbox(1));
}

document.addEventListener('keydown', (e) => {
  if (videoModal && videoModal.classList.contains('open')) {
    if (e.key === 'Escape') closeVideoModal();
    if (e.key === 'ArrowLeft') stepVideoModal(-1);
    if (e.key === 'ArrowRight') stepVideoModal(1);
    return;
  }
  if (!lightbox || !lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') stepLightbox(-1);
  if (e.key === 'ArrowRight') stepLightbox(1);
});

// Touch swipe support inside lightbox
if (lightbox) {
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });
}

// ==================== COPY HEX SWATCH ====================
document.querySelectorAll('.swatch').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const hex = btn.dataset.hex;
    try {
      await navigator.clipboard.writeText(hex);
      copyToast.textContent = `Copied ${hex} ✓`;
    } catch {
      copyToast.textContent = hex;
    }
    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      copyToast.textContent = 'Click swatch to copy';
    }, 1800);
  });
});

// ==================== NAV, SCROLL & REVEAL ====================
menuBtn.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  mobileNav.setAttribute('aria-hidden', !open);
  document.body.classList.toggle('no-scroll', open);
});

mobileNav.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  });
});

// ==================== APPLE-STYLE PINNED SCROLL STORYTELLING ENGINE ====================
const scrollBadge = document.getElementById('scrollBadge');
const scrollRingFg = document.getElementById('scrollRingFg');
const watermarks = Array.from(document.querySelectorAll('.scroll-watermark'));
const RING_CIRC = 113.1; // 2 * PI * 18

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

// Compute normalized scroll progress (0..1) inside a sticky pin-track
function getPinProgress(track) {
  const r = track.getBoundingClientRect();
  const total = Math.max(1, r.height - window.innerHeight);
  return clamp01(-r.top / total);
}

// Smooth magnetic cursor follower (desktop fine pointers only)
const cursorRing = document.getElementById('cursorRing');
if (cursorRing && !prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let mx = -100, my = -100, cx = -100, cy = -100;
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  }, { passive: true });
  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, .poster-card, .web-card, .video-card, .social-card, .rail-card, .burst-card');
    cursorRing.classList.toggle('hovering', Boolean(interactive));
  }, { passive: true });
  (function cursorLoop() {
    cx += (mx - cx) * 0.16;
    cy += (my - cy) * 0.16;
    cursorRing.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(cursorLoop);
  })();
}

// Interactive 3D hover tilt on cards (desktop fine pointers only)
if (!prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.poster-card.in, .web-card.in, .video-card.in');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) translate3d(0, -6px, 0) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) scale(1.02)`;
  }, { passive: true });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.poster-card.in, .web-card.in, .video-card.in');
    if (card && !card.contains(e.relatedTarget)) {
      card.style.transform = '';
    }
  }, { passive: true });
}

// Cached DOM refs for pinned chapters & scroll parallax
const pinHomeHero = document.querySelector('[data-pin="home-hero"]');
const pinHomeSocial = document.querySelector('[data-pin="home-social"]');
const pinWorksHero = document.querySelector('[data-pin="works-hero"]');
const pinRail = document.querySelector('[data-pin="works-rail"]');

const socialFanCards = Array.from(document.querySelectorAll('.pin-social-grid .social-card'));
const socialHeadEl = document.querySelector('.social-stage-head');
const burstCards = Array.from(document.querySelectorAll('.burst-card'));
const worksStageCenter = document.querySelector('.works-stage-center');
const railTrack = document.getElementById('railTrack');
const railCounter = document.getElementById('railCounter');
const railBar = document.getElementById('railBar');
const railCardsCount = document.querySelectorAll('.rail-card').length;

// Smoothed (lerped) scroll value so wheel steps glide like silk
let smoothY = window.scrollY;
let rafRunning = false;

function renderScrollFrame(y) {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = clamp01(y / max);

  if (header) header.classList.toggle('scrolled', y > 24);
  if (progressBar) progressBar.style.width = `${(pct * 100).toFixed(2)}%`;
  if (scrollBadge) scrollBadge.textContent = `${Math.round(pct * 100)}%`;
  if (scrollRingFg) scrollRingFg.style.strokeDashoffset = (RING_CIRC * (1 - pct)).toFixed(2);

  if (prefersReduced) return;

  // --- HOME CHAPTER 1: Kinetic Split-Drift Hero with Counter-Rotating Rings ---
  if (pinHomeHero) {
    const p = getPinProgress(pinHomeHero);
    const titleLayer = pinHomeHero.querySelector('.hero-layer-title');
    const halo = pinHomeHero.querySelector('.hero-halo');
    const ringOuter = pinHomeHero.querySelector('.hero-ring:not(.hero-ring-inner)');
    const ringInner = pinHomeHero.querySelector('.hero-ring-inner');
    const ptL = pinHomeHero.querySelector('.pt-l');
    const ptR = pinHomeHero.querySelector('.pt-r');
    const actions = pinHomeHero.querySelector('.hero-actions-inline');
    const cue = pinHomeHero.querySelector('.scroll-cue');

    const ease = smoothstep(0.0, 0.95, p);
    const fadeOut = 1 - smoothstep(0.55, 1.0, p);
    if (titleLayer) {
      titleLayer.style.opacity = fadeOut.toFixed(3);
      titleLayer.style.transform = `translate3d(0, ${(-ease * 48).toFixed(1)}px, 0) scale(${lerp(1, 1.28, ease).toFixed(3)})`;
    }
    if (ptL) ptL.style.transform = `translate3d(${(-ease * 135).toFixed(1)}px, 0, 0)`;
    if (ptR) ptR.style.transform = `translate3d(${(ease * 135).toFixed(1)}px, 0, 0)`;
    if (actions) actions.style.transform = `translate3d(0, ${(ease * 22).toFixed(1)}px, 0)`;
    if (cue) cue.style.opacity = (1 - smoothstep(0, 0.25, p)).toFixed(3);

    if (halo) {
      halo.style.transform = `scale(${lerp(0.75, 1.85, p).toFixed(3)})`;
      halo.style.opacity = lerp(0.88, 0.4, p).toFixed(3);
    }
    if (ringOuter) {
      ringOuter.style.transform = `scale(${lerp(0.84, 1.65, p).toFixed(3)}) rotate(${(p * 145).toFixed(1)}deg)`;
      ringOuter.style.opacity = (1 - p * 0.5).toFixed(3);
    }
    if (ringInner) {
      ringInner.style.transform = `scale(${lerp(0.92, 1.38, p).toFixed(3)}) rotate(${(-p * 110).toFixed(1)}deg)`;
      ringInner.style.opacity = (1 - p * 0.42).toFixed(3);
    }
  }

  // --- HOME CHAPTER 3: Smooth Pinned Social Arc-to-Row Fan-In ---
  if (pinHomeSocial && window.innerWidth > 820) {
    const p = getPinProgress(pinHomeSocial);
    const sHalo = pinHomeSocial.querySelector('.social-halo');
    if (sHalo) {
      sHalo.style.transform = `scale(${lerp(0.75, 1.38, smoothstep(0, 0.85, p)).toFixed(3)})`;
      sHalo.style.opacity = lerp(0.35, 0.95, smoothstep(0, 0.65, p)).toFixed(3);
    }
    if (socialHeadEl) {
      const hIn = smoothstep(0.0, 0.34, p);
      socialHeadEl.style.opacity = lerp(0.85, 1, hIn).toFixed(3);
      socialHeadEl.style.transform = `translate3d(0, ${lerp(34, 0, hIn).toFixed(1)}px, 0) scale(${lerp(1.13, 1, hIn).toFixed(3)})`;
    }
    socialFanCards.forEach((card, i) => {
      // Center-out staggered arc that locks cleanly into a row by p=0.72
      const dist = Math.abs(i - 2);
      const start = 0.04 + dist * 0.09;
      const t = smoothstep(start, start + 0.38, p);
      if (t >= 0.999) {
        card.style.opacity = '1';
        card.style.transform = '';
      } else {
        const xStart = (i - 2) * 86;
        const yStart = 96 + dist * 34;
        const rotZ = (i - 2) * 6.5 * (1 - t);
        const rotY = (i - 2) * -12 * (1 - t);
        const sc = lerp(0.84, 1, t);
        card.style.opacity = smoothstep(0.0, 0.55, t).toFixed(3);
        card.style.transform = `perspective(1100px) translate3d(${lerp(xStart, 0, t).toFixed(1)}px, ${lerp(yStart, 0, t).toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      }
    });
  }

  // --- WORKS CHAPTER 1: Pinned 3D Poster Burst Stage (framed cleanly in outer margins) ---
  if (pinWorksHero) {
    const p = getPinProgress(pinWorksHero);
    const halo = pinWorksHero.querySelector('.hero-halo');
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const outerX = Math.max(vw * 0.36, Math.min(vw * 0.43, 520));
    const outerY = Math.min(vh * 0.22, 185);
    const targets = [
      { x: -outerX, y: -outerY * 0.85, r: -11 },
      { x: outerX, y: -outerY * 0.78, r: 10 },
      { x: -outerX * 0.96, y: outerY * 0.98, r: -7 },
      { x: outerX * 0.96, y: outerY * 0.94, r: 8 },
    ];
    const spread = smoothstep(0.0, 0.82, p);
    const fadeOut = 1 - smoothstep(0.82, 1.0, p) * 0.28;
    burstCards.forEach((card, i) => {
      const tgt = targets[i];
      const tx = lerp(tgt.x * 0.86, tgt.x * 1.06, spread);
      const ty = lerp(tgt.y * 0.72, tgt.y * 1.08, spread);
      const rot = lerp(tgt.r * 0.65, tgt.r * 1.25, spread);
      const sc = lerp(0.88, 1.08, spread);
      card.style.opacity = (lerp(0.82, 1, spread) * fadeOut).toFixed(3);
      card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    });
    if (worksStageCenter) {
      worksStageCenter.style.transform = `scale(${lerp(1, 1.05, spread).toFixed(3)})`;
    }
    if (halo) {
      halo.style.transform = `scale(${lerp(0.7, 1.9, p).toFixed(3)})`;
    }
  }

  // --- WORKS CHAPTER 2: Pinned Horizontal Highlight Rail ---
  if (pinRail && railTrack) {
    const p = getPinProgress(pinRail);
    const maxShift = Math.max(0, railTrack.scrollWidth - window.innerWidth);
    const tx = -p * maxShift;
    railTrack.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;
    if (railBar) railBar.style.width = `${(p * 100).toFixed(1)}%`;
    if (railCounter && railCardsCount > 0) {
      const cur = Math.min(railCardsCount, Math.max(1, Math.round(p * (railCardsCount - 1)) + 1));
      railCounter.textContent = `${pad2(cur)} / ${pad2(railCardsCount)}`;
    }
  }

  // --- Giant Drifting Outline Watermarks (both pages) ---
  const vh = window.innerHeight;
  watermarks.forEach((wm) => {
    const section = wm.parentElement;
    const rect = section.getBoundingClientRect();
    const prog = (vh - rect.top) / (vh + rect.height);
    const clamped = Math.max(-0.2, Math.min(1.2, prog));
    const dir = Number(wm.dataset.drift) || 1;
    const tx = -50 + (clamped - 0.5) * 58 * dir;
    const ty = (clamped - 0.5) * 95;
    const skew = (clamped - 0.5) * 9 * dir;
    wm.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(1)}px, 0) skewX(${skew.toFixed(1)}deg)`;
  });
}

function tickScroll() {
  const targetY = window.scrollY;
  smoothY += (targetY - smoothY) * 0.14;
  renderScrollFrame(smoothY);
  if (Math.abs(targetY - smoothY) > 0.35) {
    requestAnimationFrame(tickScroll);
  } else {
    smoothY = targetY;
    renderScrollFrame(smoothY);
    rafRunning = false;
  }
}

function scheduleScrollTick() {
  if (!rafRunning) {
    rafRunning = true;
    requestAnimationFrame(tickScroll);
  }
}

window.addEventListener('scroll', scheduleScrollTick, { passive: true });
window.addEventListener('resize', scheduleScrollTick, { passive: true });

// Initialize
setupScrollObserver();
updateCounts();
renderArchive();
renderVideos();
if (hasScrollFX) {
  observeScrollElements(document, true);
  renderScrollFrame(window.scrollY);
}
