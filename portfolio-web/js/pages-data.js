/* ==========================================================================
   Complete 36-Page Portfolio Data (Extracted from Fatemeh Khazri 2026 PDF)
   ========================================================================== */

window.PORTFOLIO_CHAPTERS = [
  { id: 'page-01', label: 'Cover', page: 1 },
  { id: 'page-02', label: 'About', page: 2 },
  { id: 'page-03', label: 'Journey', page: 3 },
  { id: 'page-04', label: 'Works', page: 4 },
  { id: 'page-05', label: 'Maml Das', page: 5 },
  { id: 'page-12', label: 'Trace', page: 12 },
  { id: 'page-17', label: 'Sculptural Elegance', page: 17 },
  { id: 'page-21', label: 'Monolith', page: 21 },
  { id: 'page-26', label: 'Echo', page: 26 },
  { id: 'page-32', label: 'Seven Stages', page: 32 },
  { id: 'page-36', label: 'Contact', page: 36 }
];

window.PORTFOLIO_PAGES = [
  {
    page: 1,
    chapter: 'Cover',
    type: 'cover',
    theme: 'paper',
    eyebrowLeft: 'FATEMEH KHAZRI',
    eyebrowRight: 'SELECTED WORKS / 2026',
    title: 'Portfolio.',
    subtitle: 'INDUSTRIAL & ACCESSORY DESIGNER',
    caption: 'DESIGN PORTFOLIO',
    linkedin: 'https://www.linkedin.com/in/fateme-khezri-b962273ab',
    linkedinText: 'www.linkedin.com/in/fateme-khezri-b962273ab',
    images: ['assets/images/page-01/golden-flight.png']
  },
  {
    page: 2,
    chapter: 'Profile',
    type: 'profile',
    theme: 'ivory',
    eyebrowLeft: '02 / PROFILE',
    eyebrowRight: 'Culture / Material · Form / Imagination',
    nameFirst: 'Fatemeh',
    nameLast: 'Khazri',
    role: 'INDUSTRIAL & ACCESSORY DESIGNER',
    bio: [
      'I am an Iranian industrial designer exploring the intersection of fashion, culture, materials and contemporary product design.',
      'My work translates cultural narratives, natural forms and creative imagination into distinctive objects, balancing artistic expression with functionality and thoughtful material choices.',
      'I am particularly passionate about handbags, footwear, accessories and contemporary leather goods.'
    ],
    gpa: '18.20',
    gpaMax: '/20',
    gpaLabel: "BACHELOR'S GPA",
    education: [
      { period: '2021–2025', degree: "Bachelor's degree in Industrial Design", school: 'Iran University of Science and Technology' },
      { period: 'Currently', degree: "Master's in Industrial Design · Specialization: Toy Design", school: 'Alzahra University · IN PROGRESS' }
    ],
    portrait: 'assets/images/extracted/img-105.png',
    sketches: [
      'assets/images/extracted/sketch-1.png',
      'assets/images/extracted/sketch-2.png',
      'assets/images/extracted/sketch-3.png',
      'assets/images/extracted/sketch-4.png'
    ]
  },
  {
    page: 3,
    chapter: 'Journey',
    type: 'journey',
    theme: 'paper',
    eyebrowLeft: 'FATEMEH KHAZRI / SELECTED WORKS 2026',
    eyebrowRight: '2021 — 2025',
    title: 'Creative',
    titleItalic: 'journey.',
    experience: [
      { year: '2021', role: 'Packaging Designer', org: 'Nabiollah, Iran', desc: 'Brand consistency and product presentation.' },
      { year: '2022', role: 'Industrial Designer', org: 'Nahrab, Iran', desc: 'Product development, concept design, usability and aesthetic refinement.' },
      { year: '2023–24', role: 'Visual Designer', org: 'Gaxuo Project · Hedayati Design Studio', desc: "Visual research, trend analysis, brand identity and women's handbag concept development." },
      { year: '2024–25', role: 'Product & Packaging Designer', org: 'Taq X Design, Iran', desc: 'Product development, packaging systems, brand positioning and visual storytelling.' },
      { year: '2025', role: 'Content Creator & Visual Media Designer', org: 'Noramehr Clinic', desc: 'Photography, video production, editing and digital visual communication.' }
    ],
    tools: ['SolidWorks', 'CLO 3D', 'KeyShot', 'Adobe Photoshop', 'Adobe Illustrator'],
    background: ['Product & Packaging', 'Corporate Gift Design', 'Concept Development', 'Visual Design & Art Direction', '3D Modeling & Visualization'],
    expertise: ['Handbag & Accessory', 'Footwear Concepts', 'Product Development', 'Material Exploration', 'Trend Research', 'Visual Storytelling']
  },
  {
    page: 4,
    chapter: 'Works',
    type: 'works',
    theme: 'paper',
    eyebrowLeft: 'FATEMEH KHAZRI / PORTFOLIO 2026',
    eyebrowRight: 'INDEX OF 06 PROJECTS',
    title: 'Selected',
    titleItalic: 'Works.',
    works: [
      { num: '01', title: 'MAML DAS', titleHtml: 'MAML <i>DAS</i>', spine: 'MAML DAS', category: 'HANDBAG · HERITAGE', caption: 'HANDBAG DESIGN / CULTURAL HERITAGE', target: 'page-05', cover: 'assets/selected-works/covers/maml-das.webp', aria: 'MAML DAS — Handbag Design and Cultural Heritage', desc: 'Inspired by the culture, mythology, and ecosystem of Hormuz Island. The project translates the island’s myth and sensory landscape into a contemporary handbag.' },
      { num: '02', title: 'TRACE', titleHtml: 'TRACE', spine: 'TRACE', category: 'TEXTURED BAG · ACCESSORY', caption: 'TEXTURED BAG / ACCESSORY DESIGN', target: 'page-12', cover: 'assets/selected-works/covers/trace.webp', aria: 'TRACE — Textured Bag and Accessory Design', desc: 'A study in surface, form, and function, exploring a sculptural texture and a structured volume for contemporary use.' },
      { num: '03', title: 'SCULPTURAL ELEGANCE', titleHtml: 'SCULPTURAL <i>ELEGANCE</i>', spine: 'SCULPTURAL ELEGANCE', category: 'FOOTWEAR DESIGN', caption: 'FOOTWEAR DESIGN', target: 'page-17', cover: 'assets/selected-works/covers/sculptural-elegance.webp', aria: 'SCULPTURAL ELEGANCE — Footwear Design', desc: 'A study of skeletal lines and sculptural form. Biomorphic rhythm and the structure of a fish skeleton are translated into a refined, contemporary flat shoe.' },
      { num: '04', title: 'STRATA', titleHtml: 'STRATA <i>/ MONOLITH</i>', spine: 'STRATA', category: 'FURNITURE · MONOLITH', caption: 'FURNITURE COLLECTION', target: 'page-21', cover: 'assets/selected-works/covers/strata-monolith.webp', aria: 'STRATA furniture collection, detailed project MONOLITH', desc: 'A furniture collection (detailed project: MONOLITH) investigating how natural stone and premium leather define structure and emotion.' },
      { num: '05', title: 'ECHO', titleHtml: 'ECHO', spine: 'ECHO', category: 'LIGHTING DESIGN', caption: 'LIGHTING DESIGN', target: 'page-26', cover: 'assets/selected-works/covers/echo.webp', aria: 'ECHO — Lighting Design', desc: 'One object, two personalities, infinite ways to reflect light. Ripples, topographic contours and crystal, using repeated optical-grade crystal modules and brushed-gold hardware.' },
      { num: '06', title: 'SEVEN STAGES', titleHtml: 'SEVEN <i>STAGES</i>', spine: 'SEVEN STAGES', category: 'BEVERAGE PACKAGING', caption: 'BEVERAGE PACKAGING DESIGN', target: 'page-32', cover: 'assets/selected-works/covers/seven-stages.webp', aria: 'SEVEN STAGES — Beverage Packaging Design', desc: 'A contemporary beverage packaging collection inspired by Rostam’s Seven Labours, translating each stage into an illustrated drink identity.' }
    ],
    moodboard: [
      { cls: 'one', img: 'hormuz-landscape', caption: 'HORMUZ / LANDSCAPE', alt: 'Hormuz Island landscape and mineral textures from MAML DAS research' },
      { cls: 'two', img: 'trace-texture', caption: 'TRACE / SURFACE STUDY', alt: 'TRACE sculptural leather texture and material exploration' },
      { cls: 'three', img: 'shoe-study', caption: 'LINE / FORM STUDY', alt: 'Sculptural Elegance footwear ideation and material study' },
      { cls: 'four', img: 'echo-ripples', caption: 'ECHO / RIPPLE & CRYSTAL', alt: 'ECHO lighting research: ripples, contours and crystal' },
      { cls: 'five', img: 'monolith-material', caption: 'STONE × LEATHER', alt: 'MONOLITH stone and leather material board' },
      { cls: 'six', img: 'hormuz-cultural', caption: 'CULTURAL ORIGINS', alt: 'MAML DAS cultural references and Hormuz inspirations' },
      { cls: 'seven', img: 'seven-stages-research', caption: 'SEVEN STAGES / VISUAL RESEARCH', alt: 'Seven Stages cultural and visual packaging research' },
      { cls: 'eight', img: 'maml-ideation', caption: 'HAND-FIRST / IDEATION', alt: 'MAML DAS handbag sketches and design development' }
    ]
  },
  // ---------------- PROJECT 01: MAML DAS (P05–P11) ----------------
  {
    page: 5,
    chapter: '01 Maml Das',
    type: 'opening',
    theme: 'paper',
    projectNum: '01',
    eyebrowLeft: '01 / PROJECT OPENING',
    eyebrowRight: 'Handbag Design / Cultural Heritage',
    title: 'MAML DAS',
    description: 'Inspired by the culture, mythology, and ecosystem of Hormuz Island.',
    images: ['assets/images/extracted/img-310.jpg']
  },
  {
    page: 6,
    chapter: '01 Maml Das',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'MAML DAS / 01',
    eyebrowRight: 'HORMUZ ORIGINS',
    title: 'Hormuz',
    titleItalic: 'Origins.',
    description: 'Maml Das begins with Hormuz Island — a landscape of red earth, sea light, mineral textures and layered local narratives.',
    images: ['assets/images/extracted/img-315.jpg']
  },
  {
    page: 7,
    chapter: '01 Maml Das',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'MAML DAS / 02',
    eyebrowRight: 'CULTURAL ORIGINS & LEGEND',
    title: 'Cultural',
    titleItalic: 'Origins.',
    description: 'Exploring the legend of Maml Das, local heritage, red soil pigments, and natural island forms.',
    images: ['assets/images/extracted/img-320.jpg']
  },
  {
    page: 8,
    chapter: '01 Maml Das',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'MAML DAS / 03',
    eyebrowRight: 'FROM EXPLORATION TO FINAL CONCEPT',
    title: 'Design',
    titleItalic: 'Development.',
    description: 'A systematic design process translating cultural mythology into sculptural silhouettes, stitch patterns, and horn-inspired hardware.',
    images: ['assets/images/extracted/img-325.jpg']
  },
  {
    page: 9,
    chapter: '01 Maml Das',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'MAML DAS / 04',
    eyebrowRight: 'PACKAGING & BRAND IDENTITY',
    title: 'Brand',
    titleItalic: 'Packaging.',
    description: 'A premium packaging system inspired by Hormuz textures, myth storytelling, and tactile collectible craftsmanship.',
    images: ['assets/images/extracted/img-330.jpg']
  },
  {
    page: 10,
    chapter: '01 Maml Das',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'MAML DAS / 05',
    eyebrowRight: 'HANDBAG DESIGN PROTOTYPE',
    title: 'Handcrafted',
    titleItalic: 'Prototype.',
    description: 'A physical handcrafted prototype of Maml Das developed to evaluate form, proportion, material behavior and construction details.',
    images: ['assets/images/extracted/img-335.jpg']
  },
  {
    page: 11,
    chapter: '01 Maml Das',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'MAML DAS / 06',
    eyebrowRight: 'FINAL OUTCOME',
    title: 'Final',
    titleItalic: 'Outcome.',
    description: 'Balancing cultural storytelling, material craft, and everyday sculptural usability.',
    images: ['assets/images/extracted/img-340.jpg']
  },
  // ---------------- PROJECT 02: TRACE (P12–P16) ----------------
  {
    page: 12,
    chapter: '02 Trace',
    type: 'opening',
    theme: 'paper',
    projectNum: '02',
    eyebrowLeft: '02 / PROJECT OPENING',
    eyebrowRight: 'Accessory Design / Textured Bag',
    title: 'TRACE',
    description: 'A study of surface, form, and function, exploring a sculptural texture and a structured volume for contemporary use.',
    images: ['assets/images/extracted/img-1122.jpg']
  },
  {
    page: 13,
    chapter: '02 Trace',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'TRACE / 01',
    eyebrowRight: 'CONCEPT & MATERIAL DIRECTION',
    title: 'Material',
    titleItalic: 'Direction.',
    description: 'A functional, modern bag with an architectural volume and quilted surface contour where flowing organic lines meet structured identity.',
    images: ['assets/images/extracted/img-349.jpg']
  },
  {
    page: 14,
    chapter: '02 Trace',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'TRACE / 02',
    eyebrowRight: 'IDEATION & FORM DEVELOPMENT',
    title: 'Ideation &',
    titleItalic: 'Form.',
    description: 'Modular carrying positions and detachable handle engineering for multi-way everyday carry.',
    images: ['assets/images/extracted/img-354.jpg']
  },
  {
    page: 15,
    chapter: '02 Trace',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'TRACE / 03',
    eyebrowRight: 'CLO 3D WORKFLOW & DIGITAL DEVELOPMENT',
    title: 'Digital',
    titleItalic: 'Development.',
    description: '3D pattern-making, construction layers, texture mapping, and technical drawings in CLO 3D.',
    images: ['assets/images/extracted/img-359.jpg']
  },
  {
    page: 16,
    chapter: '02 Trace',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'TRACE / 04',
    eyebrowRight: 'FINAL OUTCOME',
    title: 'Final',
    titleItalic: 'Design.',
    description: 'A contemporary textured bag combining tactile depth, architectural structure, and refined hardware.',
    images: ['assets/images/extracted/img-364.jpg']
  },
  // ---------------- PROJECT 03: SCULPTURAL ELEGANCE (P17–P20) ----------------
  {
    page: 17,
    chapter: '03 Sculptural',
    type: 'opening',
    theme: 'paper',
    projectNum: '03',
    eyebrowLeft: '03 / PROJECT OPENING',
    eyebrowRight: 'Footwear Concept',
    title: 'SCULPTURAL ELEGANCE',
    description: 'A study of skeletal lines and sculpted form.',
    images: ['assets/images/extracted/img-369.jpg']
  },
  {
    page: 18,
    chapter: '03 Sculptural',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'SCULPTURAL ELEGANCE / 01',
    eyebrowRight: 'MOOD BOARD & IDEATION',
    title: 'Mood Board',
    titleItalic: '& Ideation.',
    description: 'Biomorphic exploration inspired by rib structures, chocolate leather tones, and fluid anatomical rhythm.',
    images: ['assets/images/extracted/img-374.jpg']
  },
  {
    page: 19,
    chapter: '03 Sculptural',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'SCULPTURAL ELEGANCE / 02',
    eyebrowRight: 'FORM DEVELOPMENT',
    title: 'Form',
    titleItalic: 'Development.',
    description: 'From initial skeletal sketches to a refined silhouette: structural line extraction, 3D model study, and orthographic views.',
    images: ['assets/images/extracted/img-379.jpg']
  },
  {
    page: 20,
    chapter: '03 Sculptural',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'SCULPTURAL ELEGANCE / 03',
    eyebrowRight: 'FINAL OUTCOME',
    title: 'Final',
    titleItalic: 'Outcome.',
    description: 'A sculpted ballet flat inspired by biomorphic rhythm, ribbed leather lines, and quiet elegance.',
    images: ['assets/images/extracted/img-384.jpg']
  },
  // ---------------- PROJECT 04: MONOLITH (P21–P25) ----------------
  {
    page: 21,
    chapter: '04 Monolith',
    type: 'opening',
    theme: 'ivory',
    projectNum: '04',
    eyebrowLeft: '04 / FURNITURE COLLECTION',
    eyebrowRight: 'Stone × Leather',
    title: 'MONOLITH',
    description: 'Stone carries strength. Leather brings comfort. Leather folds over a solid travertine block — one continuous gesture.',
    images: ['assets/images/extracted/img-1123.jpg']
  },
  {
    page: 22,
    chapter: '04 Monolith',
    type: 'monolith-material',
    theme: 'paper',
    eyebrowLeft: 'MONOLITH / MATERIAL & CONCEPT',
    eyebrowRight: 'Mass against softness, permanence against warmth',
    title: 'Stone ×',
    titleItalic: 'Leather.',
    description: 'Stone fixes the form; leather only follows it. Edge stays stitched.',
    swatches: [
      { name: 'Cognac', hex: '#A65B2C', note: 'Warm cognac patina' },
      { name: 'Chocolate', hex: '#3B2A20', note: 'Deep saddle leather' },
      { name: 'Graphite', hex: '#3A3835', note: 'Architectural contrast' },
      { name: 'Ivory', hex: '#F4EEE3', note: 'Soft plaster relief' },
      { name: 'Travertine', hex: '#D8CBB4', note: 'Voids & linear grain = permanence' }
    ],
    images: [
      'assets/images/extracted/img-475.jpg',
      'assets/images/extracted/img-480.jpg',
      'assets/images/extracted/img-485.jpg',
      'assets/images/extracted/img-490.jpg'
    ]
  },
  {
    page: 23,
    chapter: '04 Monolith',
    type: 'gallery',
    theme: 'ivory',
    eyebrowLeft: 'MONOLITH / IDEATION & FOLDING',
    eyebrowRight: 'STONE VOLUME & SEAT PROPORTION STUDIES',
    title: 'From flat sheet',
    titleItalic: 'to monolith.',
    description: 'The process moves from a stone cube and flat leather sheet, through folding, ribbon-surface, armrest and backrest studies, to one refined concept.',
    images: [
      'assets/images/extracted/img-525.jpg',
      'assets/images/extracted/img-557.jpg',
      'assets/images/extracted/img-562.jpg',
      'assets/images/extracted/img-567.jpg',
      'assets/images/extracted/img-572.jpg'
    ]
  },
  {
    page: 24,
    chapter: '04 Monolith',
    type: 'monolith-family',
    theme: 'ivory',
    eyebrowLeft: 'MONOLITH / DESIGN DEVELOPMENT & COLLECTION',
    eyebrowRight: 'W × D × H (mm)',
    title: 'One family,',
    titleItalic: 'five pieces.',
    description: 'Leather wraps the stone edge — same continuous gesture across the entire collection.',
    pieces: [
      { name: '3-seat sofa', dims: '2400 × 930 × 720', material: 'Travertine + Saddle Leather' },
      { name: 'Lounge chair', dims: '900 × 930 × 720', material: 'Travertine + Saddle Leather' },
      { name: 'Ottoman', dims: '700 × 700 × 420', material: 'Travertine + Saddle Leather' },
      { name: 'Coffee table', dims: '1400 × 800 × 400', material: 'Monolithic Travertine Slab' },
      { name: 'Side table', dims: '400 × 400 × 450', material: 'Leather band across stone' }
    ],
    images: ['assets/images/extracted/img-604.jpg', 'assets/images/extracted/img-627.jpg']
  },
  {
    page: 25,
    chapter: '04 Monolith',
    type: 'board',
    theme: 'ivory',
    eyebrowLeft: 'THE MONOLITH COLLECTION · 2026',
    eyebrowRight: 'CONTRAST STITCH · LEATHER OVER STONE',
    title: 'Where Stone Carries',
    titleItalic: 'Strength.',
    description: 'Where Stone Carries Strength and Leather Brings Comfort.',
    images: ['assets/images/extracted/img-671.jpg']
  },
  // ---------------- PROJECT 05: ECHO (P26–P31) ----------------
  {
    page: 26,
    chapter: '05 Echo',
    type: 'opening',
    theme: 'dark',
    projectNum: '05',
    eyebrowLeft: '05 / LIGHTING DESIGN',
    eyebrowRight: 'ONE OBJECT · TWO PERSONALITIES',
    title: 'ECHO',
    description: 'ONE OBJECT. TWO PERSONALITIES. INFINITE WAYS TO REFLECT LIGHT.',
    images: ['assets/images/extracted/img-708.jpg']
  },
  {
    page: 27,
    chapter: '05 Echo',
    type: 'echo-moodboard',
    theme: 'dark',
    eyebrowLeft: 'INSPIRATION & MOODBOARD',
    eyebrowRight: 'ECHO / INSPIRATION',
    title: 'Ripples, Contours,',
    titleItalic: 'Crystal.',
    description: 'Light as reflection, not glow. Repetition · rhythm · depth · one point of light.',
    images: [
      'assets/images/extracted/img-820.jpg',
      'assets/images/extracted/img-803.jpg',
      'assets/images/extracted/img-789.jpg',
      'assets/images/extracted/img-798.jpg',
      'assets/images/extracted/img-808.jpg',
      'assets/images/extracted/img-835.jpg',
      'assets/images/extracted/img-813.jpg'
    ]
  },
  {
    page: 28,
    chapter: '05 Echo',
    type: 'gallery',
    theme: 'stone',
    eyebrowLeft: 'ECHO / IDEATION & EXPLORATION',
    eyebrowRight: 'BALANCED · ELEGANT · MANUFACTURABLE',
    title: 'Direction.',
    titleItalic: '',
    description: 'From water impact and ripple studies to ring geometries, edge and thickness studies — narrowing to thin floating crystal rings with a brushed gold suspension point.',
    images: ['assets/images/extracted/img-882.jpg', 'assets/images/extracted/img-895.jpg']
  },
  {
    page: 29,
    chapter: '05 Echo',
    type: 'gallery',
    theme: 'stone',
    eyebrowLeft: 'ECHO / FORM DEVELOPMENT & TECHNICAL DETAILS',
    eyebrowRight: 'Optical grade crystal, brushed gold hardware',
    title: 'From Concept',
    titleItalic: 'to Form.',
    description: 'Echo distills water and topography into one object: a disc of concentric grooves, catching light rather than emitting it, with a single point of brilliance held at its center.',
    images: ['assets/images/extracted/img-957.jpg', 'assets/images/extracted/img-975.jpg', 'assets/images/extracted/img-973.jpg']
  },
  {
    page: 30,
    chapter: '05 Echo',
    type: 'echo-vertical',
    theme: 'dark',
    eyebrowLeft: 'ECHO / VERTICAL COMPOSITION',
    eyebrowRight: 'VERTICAL MOVEMENT · REPEATED MODULES',
    title: 'Cascading',
    titleItalic: 'Light.',
    description: 'A column of crystal discs hung at varying heights, descending through the stair void like ripples falling through space.',
    pillars: [
      { title: 'VERTICAL MOVEMENT', text: 'Discs cascade through the full height of the void.' },
      { title: 'REPEATED MODULES', text: 'One crystal module, repeated with rhythm.' },
      { title: 'VARYING SUSPENSION', text: 'Different hanging heights create depth.' }
    ],
    images: ['assets/images/extracted/img-1004.jpg', 'assets/images/extracted/img-1043.jpg']
  },
  {
    page: 31,
    chapter: '05 Echo',
    type: 'board',
    theme: 'espresso',
    eyebrowLeft: 'ECHO / HORIZONTAL COMPOSITION',
    eyebrowRight: 'CONTINUOUS LINE OF WARM REFLECTED LIGHT',
    title: 'Ripples',
    titleItalic: 'settling.',
    description: 'Crystal discs clustered low over the table — a continuous line of warm, reflected light.',
    images: ['assets/images/extracted/img-1067.jpg']
  },
  // ---------------- PROJECT 06: SEVEN STAGES (P32–P35) ----------------
  {
    page: 32,
    chapter: '06 Seven Stages',
    type: 'opening',
    theme: 'paper',
    projectNum: '06',
    eyebrowLeft: '06 / PACKAGING DESIGN',
    eyebrowRight: 'HAFT KHAN · BEVERAGE COLLECTION',
    title: 'SEVEN STAGES',
    description: "A contemporary beverage packaging collection inspired by Rostam's Seven Labours, translating each stage into an illustrated drink identity.",
    images: ['assets/images/extracted/img-1085.jpg']
  },
  {
    page: 33,
    chapter: '06 Seven Stages',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'SEVEN STAGES / 01',
    eyebrowRight: 'CONCEPT & VISUAL RESEARCH',
    title: 'Concept &',
    titleItalic: 'Narrative.',
    description: 'Cultural narrative flow, miniature-inspired color palette, material & texture studies, and ornament motifs.',
    images: ['assets/images/extracted/img-1090.jpg']
  },
  {
    page: 34,
    chapter: '06 Seven Stages',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'SEVEN STAGES / 02',
    eyebrowRight: 'PRODUCT & PACKAGING DEVELOPMENT',
    title: 'Packaging',
    titleItalic: 'System.',
    description: 'Can family proportions, wraparound label architecture, matte-metallic finish, and secondary collector box.',
    images: ['assets/images/extracted/img-1095.jpg']
  },
  {
    page: 35,
    chapter: '06 Seven Stages',
    type: 'board',
    theme: 'paper',
    eyebrowLeft: 'SEVEN STAGES / 03',
    eyebrowRight: 'FINAL PRODUCT PRESENTATION',
    title: 'The Seven Stages',
    titleItalic: 'Collection.',
    description: 'Complete seven-can illustrated edition with collector gift box.',
    images: ['assets/images/extracted/img-1100.jpg']
  },
  // ---------------- OUTRO (P36) ----------------
  {
    page: 36,
    chapter: 'Contact',
    type: 'outro',
    theme: 'paper',
    eyebrowLeft: 'FATEMEH KHAZRI',
    eyebrowRight: 'SELECTED WORKS / 2026',
    title: 'Thank',
    titleItalic: 'you.',
    role: 'Industrial & Accessory Designer',
    tagline: 'Culture / Material / Form / Imagination',
    linkedin: 'https://www.linkedin.com/in/fateme-khezri-b962273ab',
    linkedinText: 'www.linkedin.com/in/fateme-khezri-b962273ab',
    phone: '09924618200',
    images: ['assets/images/extracted/img-1105.jpg']
  }
];
