/* ==========================================================================
   ROSARIO SPINA — PORTFOLIO INTERACTION ENGINE
   Figma Embed Config · EN/IT Instant i18n · Scroll & Pointer Parallax
   Keynote Teaser Player · Editorial Touch-Swipe Lightbox · Email Copy
   ========================================================================== */

'use strict';

/**
 * CENTRALIZED FIGMA PROTOTYPE CONFIGURATION
 * --------------------------------------------------------------------------
 * Paste or update any public Figma file/prototype/deck URL below.
 * The portfolio automatically builds the official Figma embed URL:
 *   https://www.figma.com/embed?embed_host=share&url=<encoded-url>
 * Leave a field empty ('') to show an editorial placeholder until ready.
 */
const FIGMA_PROTOTYPES = {
  accura:
    'https://www.figma.com/proto/q0aoMRipdWOVZuemTqbJsl/App?node-id=331-1415&p=f&viewport=1191%2C45%2C0.44&t=TfTMw0YgE6JHo8Zf-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=255%3A1561&page-id=190%3A1123',
  abby:
    'https://www.figma.com/proto/5S72sErLYE3uyOKZ0MWBaj/User-Interface?node-id=35-17&p=f&viewport=446%2C259%2C0.02&t=2vqJs5CGU308ZgO9-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=35%3A17&page-id=0%3A1',
  'speak-route':
    'https://www.figma.com/proto/0eci81Z2XDQJikd7NiHX8Q/Speak-Route---Spina-Rosario-Maria-Cristian?node-id=19-253&page-id=9%3A9&starting-point-node-id=10%3A267&t=IOGy8PHgQcINyuqv-1'
};

/**
 * GALLERY CATALOG FOR EDITORIAL LIGHTBOX
 */
const GALLERIES = {
  'focus-os': [
    {
      src: 'assets/FocusOS/Frame 6.png',
      en: 'Focus OS — Adaptive 16:10 Lockscreen promoting contextual missed-call actions without unlocking.',
      it: 'Focus OS — Lockscreen adattiva 16:10 con azioni contestuali immediate senza sbloccare il device.'
    },
    {
      src: 'assets/FocusOS/Frame 18.png',
      en: 'Focus OS — Camera interface featuring 3-state tactile mode selector and smart subject tracking.',
      it: 'Focus OS — Interfaccia Fotocamera con controlli tattili a 3 stati e tracciamento intelligente del soggetto.'
    },
    {
      src: 'assets/FocusOS/Frame 12.png',
      en: 'Focus OS — Contextual Wallet surface paired with Google Pay and the “Chiedi a Focus” ambient voice module.',
      it: 'Focus OS — Superficie Wallet contestuale con Google Pay e modulo vocale “Chiedi a Focus”.'
    },
    {
      src: 'assets/FocusOS/Frame 13.png',
      en: 'Focus OS — Tactile media player card exploring soft spatial depth and three-state playback controls.',
      it: 'Focus OS — Modulo media tattile con profondità spaziale calibrata e controlli a 3 stati.'
    },
    {
      src: 'assets/FocusOS/Frame 17.png',
      en: 'Focus OS — Dynamic multi-card stack surfacing upcoming agenda items alongside contextual passes.',
      it: 'Focus OS — Composizione dinamica a card con eventi imminenti e pass contestuali.'
    },
    {
      src: 'assets/FocusOS/Screenshot 2026-07-23 111646.png',
      en: 'Focus OS — Hard-surface 3D device chassis modeled in Blender for keynote camera choreography.',
      it: 'Focus OS — Modellazione 3D hard-surface del device su Blender per camera choreography in stile keynote.'
    }
  ],
  accura: [
    {
      src: 'assets/Accura/Screenshot 2026-11-30 131034.png',
      en: 'Accura — Coastal telemetry dashboard translating waves, wind, UV index, and microplastic density into readable widgets.',
      it: 'Accura — Dashboard ambientale mobile-first: onde, vento, indice UV e densità di microplastiche resi leggibili.'
    },
    {
      src: 'assets/Accura/Screenshot 2026-11-30 131119.png',
      en: 'Accura — “Riassunto AI” module framed by an iridescent aura to distinguish AI synthesis from raw sensor data.',
      it: 'Accura — Modulo “Riassunto AI” con aura iridescente dedicata per sintetizzare lo stato del mare.'
    },
    {
      src: 'assets/Accura/Screenshot 2026-11-30 131106.png',
      en: 'Accura — Interactive coastal sensor map for locating modular monitoring stations.',
      it: 'Accura — Mappa interattiva dei sensori modulari lungo la costa.'
    },
    {
      src: 'assets/Accura/Screenshot 2026-11-30 131056.png',
      en: 'Accura — Saved coastal stations view for quick daily sea-quality checks.',
      it: 'Accura — Schermata località preferite per il monitoraggio rapido quotidiano.'
    }
  ],
  abby: [
    {
      src: 'assets/Abby/Screenshot 2026-11-30 131811.png',
      en: 'Abby — Voice assistant hub anchored by the amber ABACT geometric rosette.',
      it: 'Abby — Hub vocale dell’assistente con rosetta geometrica ambra dedicata.'
    },
    {
      src: 'assets/Abby/Screenshot 2026-11-30 131722.png',
      en: 'Abby — Institutional authentication with direct MIUR-AFAM single sign-on.',
      it: 'Abby — Schermata di accesso con integrazione diretta MIUR-AFAM.'
    },
    {
      src: 'assets/Abby/Screenshot 2026-11-30 131755.png',
      en: 'Abby — Inclusive onboarding allowing feminine, masculine, or gender-neutral language preferences.',
      it: 'Abby — Onboarding inclusivo con scelta del pronome (Femminile, Maschile, Neutrale).'
    },
    {
      src: 'assets/Abby/Screenshot 2026-11-30 131842.png',
      en: 'Abby — Conversational chat powered by a ChatGPT-4o academic knowledge base.',
      it: 'Abby — Chat conversazionale istruita su ChatGPT-4o con knowledge base accademica.'
    },
    {
      src: 'assets/Abby/Screenshot 2026-11-30 131905.png',
      en: 'Abby — Student profile featuring a customizable gender-neutral avatar.',
      it: 'Abby — Profilo studente con avatar neutro personalizzabile.'
    },
    {
      src: 'assets/Abby/Screenshot 2026-11-30 131827.png',
      en: 'Abby — Voice response state delivering verified professor office hours in real time.',
      it: 'Abby — Risposta vocale in tempo reale sugli orari di ricevimento docenti.'
    },
    {
      src: 'assets/Abby/Screenshot 2026-11-30 131851.png',
      en: 'Abby — Searchable conversation history drawer organized chronologically.',
      it: 'Abby — Cronologia conversazioni ricercabile e organizzata per data.'
    }
  ],
  'speak-route': [
    {
      src: 'assets/SpeakRoute/Screenshot 2026-11-30 131514.png',
      en: 'Speak Route — Warm yellow brand identity and streamlined returning-learner entry.',
      it: 'Speak Route — Identità visiva giallo-ambra e schermata di accesso immediata.'
    },
    {
      src: 'assets/SpeakRoute/Screenshot 2026-11-30 131535.png',
      en: 'Speak Route — Personalized Home highlighting goal-driven job interview modules and PRO status.',
      it: 'Speak Route — Home personalizzata centrata su colloqui di lavoro e stato Speak Route PRO.'
    },
    {
      src: 'assets/SpeakRoute/Screenshot 2026-11-30 131545.png',
      en: 'Speak Route — Learn hub combining Short Lessons, Live Lessons with real-time transcription, and AI Coach.',
      it: 'Speak Route — Hub Learn con Lezioni brevi, Lezioni Live con trascrizione in tempo reale e AI Coach.'
    },
    {
      src: 'assets/SpeakRoute/Screenshot 2026-11-30 131554.png',
      en: 'Speak Route — Real-world scenario catalog: job interviews, professional emails, and business small talk.',
      it: 'Speak Route — Catalogo percorsi su contesti reali: colloqui, email professionali e business meeting.'
    },
    {
      src: 'assets/SpeakRoute/Screenshot 2026-11-30 131525.png',
      en: 'Speak Route — Account creation and SSO login flow.',
      it: 'Speak Route — Flusso di accesso e registrazione account.'
    }
  ],
  print: [
    {
      src: 'assets/Sisal Menu/mokup/IMG-20260109-WA0116.jpg',
      en: 'Sisal Wincity — Trifold Menu Sport mockup showing cover and interior editorial layout.',
      it: 'Sisal Wincity — Mockup del Menu Sport pieghevole con copertina e impaginazione interna.'
    },
    {
      src: 'assets/Sisal Menu/mokup/IMG-20260109-WA0118.jpg',
      en: 'Sisal Wincity — Standing 3D trifold presentation highlighting brand consistency across folds.',
      it: 'Sisal Wincity — Presentazione tridimensionale del pieghevole e continuità di brand sulle ante.'
    },
    {
      src: 'assets/Sisal Menu/menu/1.png',
      en: 'Sisal Wincity — Print-ready exterior layout (booking panel, spine, and cover).',
      it: 'Sisal Wincity — Esecutivo di stampa esterno (prenotazione, dorso e copertina).'
    },
    {
      src: 'assets/Sisal Menu/menu/2.png',
      en: 'Sisal Wincity — Print-ready interior grid organizing Cocktails, Beers, Beverages, and Food.',
      it: 'Sisal Wincity — Griglia interna di stampa con gerarchia tipografica per Cocktail, Birre, Beverage e Food.'
    },
    {
      src: 'assets/Sisal Menu/foto reali/IMG-20260115-WA0004.jpg',
      en: 'Sisal Wincity — Printed edition live on tables inside the Sisal Wincity venue.',
      it: 'Sisal Wincity — Edizione stampata reale sui tavoli della sala Sisal Wincity.'
    }
  ]
};

/**
 * COMPLETE BILINGUAL DICTIONARY (EN DEFAULT / IT INSTANT SWITCH)
 */
const TRANSLATIONS = {
  en: {
    'a11y.skip': 'Skip to main content',
    'nav.work': 'Selected Work',
    'nav.about': 'Experience & Philosophy',
    'nav.contact': 'Contact',

    'hero.kickerLeft': 'UX/UI Designer & Creative Technologist',
    'hero.kickerMid': 'Catania, Italy',
    'hero.headline':
      'I design <em>digital interfaces</em> and build them with <em>front-end code</em>.',
    'hero.lead':
      'I am Rosario Spina, a UX/UI Designer based in Catania. I design interfaces and interactive prototypes in Figma, work with 3D in Blender, and write front-end code, alongside my work on Linux and Cloud infrastructure at Accenture. I am looking for a junior UX/UI or Product Design role.',
    'hero.ctaWork': 'Explore Selected Work',
    'hero.ctaPhilosophy': 'Design Philosophy',
    'hero.floatLeftLabel': 'Design & Prototyping',
    'hero.floatLeftValue': 'Product UI · Generative UI · 3D',
    'hero.floatLeftSub': 'B.A. New Technologies of Art (ABACT)',
    'hero.floatRightLabel': 'Technical Background',
    'hero.floatRightValue': 'Accenture · Cloud & GenAI',
    'hero.floatRightSub': 'CS Student (L-31) · Front-End & Hardware',

    'index.focus': 'Thesis · Generative UI',
    'index.accura': 'Climate Tech · Dashboard',
    'index.abby': 'AI Assistant · IxD',
    'index.speak': 'EdTech · Product UI',
    'index.technest': 'Web Platform · Live',

    'work.eyebrow': '01 — Selected Projects',
    'work.heading': 'Interactive prototypes, <em>academic projects</em>, and one live website.',
    'work.desc':
      'Each project summarizes the problem, my role, and its current state—with interactive Figma prototypes, a keynote teaser video, or a live preview.',

    'switcher.visual': 'Visual & Case Study',
    'switcher.figma': 'Interactive Figma Prototype',
    'switcher.focusVideo': 'Keynote Teaser Video',
    'gallery.clickZoom': 'Tap or click any screen to inspect',

    'meta.role': 'Role',
    'meta.context': 'Context',
    'meta.stack': 'Tools & Pipeline',
    'meta.format': 'Form Factor',
    'meta.deliverables': 'Deliverables',
    'meta.research': 'UX Research',
    'meta.features': 'Core Flows',

    'figma.embedLabel': 'Interactive 16:10 Figma Frame',
    'figma.reload': 'Reload',
    'figma.openExternal': 'Open in Figma',
    'figma.emptyTitle': 'Figma Prototype Ready to Connect',
    'figma.emptyDesc':
      'Paste the public Figma prototype URL inside FIGMA_PROTOTYPES in main.js to render this 16:10 interactive embed directly here.',
    'figma.emptyBack': 'Return to Visual Case Study',

    // Focus OS
    'focus.badge': 'Featured Thesis · 2026',
    'focus.discipline': 'Generative UI · OS Concept · Blender 3D',
    'focus.subtitle':
      'A mobile operating system reimagined through Generative UI—replacing static app grids with a fluid environment calibrated for 16:10 displays.',
    'focus.stageMeta': '16:10 Adaptive Display Surfaces · Interactive Lightbox',
    'focus.cap0': '01 · Adaptive Lockscreen',
    'focus.cap1': '02 · 3-State Tactile Camera UI',
    'focus.cap2': '03 · Contextual Wallet & Chiedi a Focus',
    'focus.cap3Title': 'Tactile Media Surface',
    'focus.cap3Sub': '3-state soft controls & spatial depth',
    'focus.cap4Title': 'Dynamic Card Composition',
    'focus.cap4Sub': 'Proactive agenda + pass surfacing',
    'focus.cap5Title': 'Blender Hard-Surface Hardware',
    'focus.cap5Sub': 'Custom 16:10 chassis & keynote camera rig',
    'focus.role': 'Solo Author — Concept, UX/UI Architecture, 3D Industrial Design & Motion',
    'focus.context': 'B.A. Experimental Thesis · ABACT (Sep 2026)',
    'focus.format': '16:10 Mobile Display System',
    'focus.h1': 'Problem',
    'focus.p1':
      'Most mobile operating systems rely on static grids of icons and folders. Even for predictable daily actions—calling someone back, opening a loyalty card, or switching camera modes—users have to navigate through several screens.',
    'focus.h2': 'What I Did',
    'focus.p2':
      'As a solo thesis project, I designed a Generative UI concept for a 16:10 mobile display in Figma: an adaptive lockscreen with contextual cards, three-state tactile controls (idle, focused, active), and the “Chiedi a Focus” voice trigger framed by an iridescent ring. I also modeled the hardware chassis in Blender, directed keynote-style camera movements, and generated visual textures using local AI models.',
    'focus.h3': 'Current Status',
    'focus.p3':
      'Completed as my B.A. experimental thesis in New Technologies of Art at ABACT (September 2026). The project consists of static UI screens, 3D hardware renders, and the automated keynote teaser video in the second tab; it is a design concept, not a working operating system or clickable app prototype.',
    'focus.h4': 'Limits & Open Questions',
    'focus.p4':
      'On paper the system holds up: AI Guardrails constrain visual consistency, Edge AI keeps data on the device, and Human in the Loop leaves the final word to the user. Two concrete limits remain. The first is hardware efficiency: running generative models locally on a mobile device, on the move, still comes at a cost in power consumption and performance. The second is trust: even with guardrails, entrusting sensitive data to an agent that can hallucinate is, today, too risky. Focus OS is therefore a concept to explore a direction, not a market-ready solution.',
    'focus.videoToolbar': 'Keynote Concept Film',
    'focus.videoMeta': 'Blender 3D · Camera Choreography · Generative UI',
    'focus.videoEmptyTitle': 'Teaser Video Ready',
    'focus.videoEmptyDesc':
      'Drop your compressed teaser video at <code>assets/FocusOS/teaser.mp4</code> to play it directly inside this cinema frame.',

    // Accura
    'accura.discipline': 'UX/UI Design · Brand Identity · Environmental Telemetry',
    'accura.subtitle':
      'Mobile-first marine monitoring dashboard and visual identity for a startup tracking coastal microplastics through modular IoT sensors.',
    'accura.stageMeta': 'Mobile-First Dashboard · Iridescent AI Summary · Coastal Map',
    'accura.cap0': 'Coastal Dashboard',
    'accura.cap1': 'Riassunto AI Aura',
    'accura.cap2': 'Sensor Map Discovery',
    'accura.cap3': 'Saved Stations',
    'accura.role': 'UX/UI Designer & Brand Identity (startup team, app prototype)',
    'accura.deliverables': 'Mobile Dashboard UI, AI Summary Pattern, Logo & Visual Identity',
    'accura.h0': 'Context',
    'accura.p0':
      'A real project, not my own, born inside a startup organized by PhD students in physics and other disciplines, each with their own role. I took part in developing the app prototype and designed the logo and visual identity. The team placed third at Start Cup Catania 2025.',
    'accura.h1': 'Problem',
    'accura.p1':
      'Data collected by modular marine sensors—wave height, wind speed, UV index, humidity, and microplastic density (kg/km²)—can be hard to read quickly on a phone for swimmers and coastal visitors.',
    'accura.h2': 'What I Did',
    'accura.p2':
      'I designed the mobile-first dashboard in Figma, separating an immediate sea-quality status at the top from detailed telemetry widgets below. I also designed the “Riassunto AI” panel with a soft iridescent border to visually separate AI summaries from raw sensor readings, along with Accura’s logo and visual identity.',
    'accura.h3': 'Current Status',
    'accura.p3':
      'Interactive mobile prototype in Figma (available in the tab above) covering the coastal dashboard, AI summary drawer, sensor map, and saved stations.',

    // Abby
    'abby.discipline': 'Conversational AI · Interaction Design · Python / GPT-4o',
    'abby.subtitle':
      'A voice-and-chat AI assistant built to untangle the fragmented navigation and accessibility barriers of the Academy of Fine Arts of Catania website.',
    'abby.stageMeta': 'Voice + Chat Assistant · Inclusive Onboarding · MIUR-AFAM SSO',
    'abby.cap0': 'Voice Hub',
    'abby.cap1': 'MIUR-AFAM Login',
    'abby.cap2': 'Inclusive Onboarding',
    'abby.cap3': 'Chat & Voice Sync',
    'abby.cap4': 'Neutral Avatar Profile',
    'abby.role':
      'Co-Lead Art Direction & IxD · LLM Prompt Engineering & Python Debugging (Team of 7)',
    'abby.research':
      'Desk Research, Student Interviews, Persona (“Gianpiero il Creativo”), Comparative Journey Map',
    'abby.h0': 'Context',
    'abby.p0':
      'A university project for the Interaction Design exam, carried out in a group of 7. The idea of the AI assistant was mine. I contributed to the desk research and the interface design, and I built the assistant and configured it on the Academy\'s knowledge base.',
    'abby.h1': 'Problem',
    'abby.p1':
      'The website of the Academy of Fine Arts of Catania (ABACT) had navigation and accessibility issues, making it difficult for students to find professor office hours, deadlines, or CFA credit rules hidden across nested PDFs and inconsistent department pages.',
    'abby.h2': 'What I Did',
    'abby.p2':
      'In a 7-person team, I co-led Art Direction and Interaction Design and personally worked on instructing the ChatGPT-4o model on ABACT’s academic knowledge base, plus optimization and debugging in Python. The project included desk research, student interviews, a user persona (“Gianpiero il Creativo”), a comparative journey map, and inclusive onboarding with MIUR-AFAM login, pronoun selection, and a neutral default avatar.',
    'abby.h3': 'Current Status',
    'abby.p3':
      'Academic group project completed as an interactive Figma prototype (available in the tab above), alongside the comparative user journey summarized below.',
    'abby.beforeTag': 'Without Abby',
    'abby.beforeText':
      '“Gianpiero il Creativo” digs through nested PDF notices, broken menus, and conflicting department pages just to verify a professor’s office hours or CFA credits.',
    'abby.afterTag': 'With Abby',
    'abby.afterText':
      'One voice prompt or chat query returns verified schedules, deadlines, and revision hours in seconds—saved automatically in a searchable conversation history.',

    // Speak Route
    'speak.discipline': 'End-to-End Mobile UX/UI · AI Voice Coach · Product Monetization',
    'speak.subtitle':
      'A goal-oriented English learning app moving past textbook tiers to prepare learners for real-world contexts—interviews, professional emails, and meetings.',
    'speak.stageMeta': 'Goal-Based Tracks · Live Transcription · AI Coach & PRO Tier',
    'speak.cap0': 'Brand & Entry',
    'speak.cap1': 'Goal Home & PRO',
    'speak.cap2': 'Live & AI Coach Hub',
    'speak.cap3': 'Real-World Scenarios',
    'speak.role': 'End-to-end concept and design (solo exam project)',
    'speak.features':
      'Custom Goal Paths, Voice/Text AI Coach, Live Lessons w/ Real-Time Transcription, Gamification, PRO Tier',
    'speak.h0': 'Context',
    'speak.p0':
      'A university exam project, conceived and designed entirely by me, from idea to prototype. It drew interest from someone who wanted to develop it, but we did not reach an agreement.',
    'speak.h1': 'Problem',
    'speak.p1':
      'Many English-learning apps follow generic school levels instead of helping adults practice concrete work situations like job interviews, professional emails, and business meetings.',
    'speak.h2': 'What I Did',
    'speak.p2':
      'I designed the full mobile app in Figma: goal-based learning paths, a voice and text AI Coach for practice simulations, live lessons with real-time transcription, lightweight gamification, and the Speak Route PRO tier.',
    'speak.h3': 'Current Status',
    'speak.p3':
      'Interactive mobile prototype in Figma (available in the tab above) covering account entry, goal-based home, learning hub, and real-world scenario catalog.',

    // TechNest
    'technest.discipline': 'Information Architecture · Semantic HTML & CSS · Live Deploy',
    'technest.subtitle':
      'An educational web platform built from scratch to explain PC hardware architecture and operating systems visually for beginners.',
    'technest.liveLabel': 'Interactive Live Preview',
    'technest.visitShort': 'Open ↗',
    'technest.h1': 'Problem',
    'technest.p1':
      'Beginners who want to understand how PC hardware and operating systems work often face dense technical documentation that is hard to approach.',
    'technest.h2': 'What I Did',
    'technest.p2':
      'An exam project carried out in a pair with Alessio Pertoldi, with an equal split (50/50). I mainly handled the front-end development in semantic HTML and CSS.',
    'technest.h3': 'Current Status',
    'technest.p3':
      'Published and live on GitHub Pages—navigable directly in the preview above or via the external link.',
    'technest.role': 'Front-end development and information architecture (pair project)',
    'technest.ctaLive': 'Visit Live Platform ↗',

    // Side Quests & Print
    'side.eyebrow': 'Side Quests & Print',
    'side.heading': 'Editorial craft beyond the screen.',
    'side.printTag': 'Print & Editorial Layout',
    'side.printTitle': 'Sisal Wincity — Trifold Menu',
    'side.printBadge': '5 photos · Zoom',
    'side.printDesc':
      'January 2026. Started as a personal exercise on a real brand, the menu was well received and then produced. A compact print exercise focused on typographic hierarchy, disciplined editorial grids, and respectful adaptation of an established hospitality brand into a tactile physical artifact.',
    'side.makerTag': 'Hands-On Hardware Ethos',
    'side.makerTitle': 'Smartphone & PC Hardware Repair',
    'side.makerDesc':
      'Off the clock, I diagnose and repair smartphones and desktop PCs down to the component level. Taking physical devices apart sharpens the exact same instinct I bring to UX: respect the constraints, trace every bottleneck, and leave things cleaner than I found them.',

    // About / Philosophy
    'about.eyebrow': '02 — Philosophy & Trajectory',
    'about.quote':
      '“The best digital products emerge where <em>artistic sensitivity</em> meets <em>engineering rigor</em>.”',
    'about.philTitle': 'Working Close to Code and Systems',
    'about.philBody':
      'I want interfaces to be clear and genuinely useful, not just polished in slides. Writing front-end code, working on Linux and Cloud infrastructure, and repairing hardware in my spare time help me understand technical constraints early and collaborate smoothly with developers.',
    'about.ambitionTag': 'What I’m Looking For',
    'about.ambitionBody':
      'I am looking for a junior UX/UI or Product Design role in a team that cares about usability, clear design systems, and close collaboration between design and engineering—where I can keep learning while contributing with both prototypes and code.',

    // Experience & Education
    'exp.heading': 'Experience',
    'exp.acc1Period': 'Sep 2026 – Present',
    'exp.acc1Role': 'Infra Managed Service Analyst (Apprenticeship)',
    'exp.acc1Desc': 'Working on Linux/Cloud infrastructure and automation workflows.',
    'exp.acc2Period': 'Mar – Sep 2026',
    'exp.acc2Role': 'Cloud Team & GenAI Garage Intern',
    'exp.acc2Desc':
      'Split between the Cloud Team (AWS infrastructure management across EC2, S3, IAM, and vulnerability patching) and the GenAI Garage (front-end development on the Consip project and generative AI workflow integration).',
    'exp.darwinPeriod': 'Jan – Mar 2024',
    'exp.darwinRole': 'Front-End Developer Intern',
    'exp.darwinDesc':
      'Engineered reusable UI components and responsive interfaces in Angular, TypeScript, HTML, and SCSS inside a production front-end workflow.',

    'edu.heading': 'Hybrid Education',
    'edu.pegasoPeriod': 'Sep 2026 – Present',
    'edu.pegasoRole': 'B.Sc. in Computer Science for Digital Enterprises (L-31)',
    'edu.pegasoOrg': 'Università Telematica Pegaso · Digital Transformation & Cybersecurity',
    'edu.pegasoDesc':
      'Studying computer science fundamentals, software architecture, and cybersecurity to strengthen my technical foundation.',
    'edu.abactPeriod': 'Oct 2023 – Sep 2026',
    'edu.abactRole': 'B.A. in New Technologies of Art (DAPL08)',
    'edu.abactOrg': 'Accademia di Belle Arti di Catania (ABACT)',
    'edu.abactDesc':
      'Graduated with an experimental thesis on Generative UI (“Focus OS”), spanning interaction design, 3D hard-surface modeling, and visual direction.',
    'edu.hsPeriod': '2023',
    'edu.hsRole': 'Business Information Systems',
    'edu.hsOrg': 'Sistemi Informativi Aziendali',
    'edu.hsDesc':
      'Foundational training in databases, business processes, and applied information systems.',

    'caps.designLabel': '01 · Design & Direction',
    'caps.designItems':
      'UX Architecture · UI Design Systems · Figma Prototyping · Interaction Design · User Research & Journeys · Editorial Typography · Brand Identity',
    'caps.creativeLabel': '02 · 3D & AI Craft',
    'caps.creativeItems':
      'Generative UI Systems · Blender Hard-Surface Modeling · Keynote Camera Choreography · Local AI Visual Pipelines · ChatGPT-4o & Prompt Engineering',
    'caps.engLabel': '03 · Engineering & Systems — working knowledge',
    'caps.engItems':
      'HTML5 · CSS / SCSS · JavaScript · TypeScript · Angular · Python · Linux · AWS (EC2, S3, IAM) · Automation · PC & Mobile Hardware',

    // Contact & Footer
    'contact.eyebrow': '03 — Get in Touch',
    'contact.headline': 'Looking for a <em>junior UX/UI</em> or Product Design role.',
    'contact.sub':
      'If you are hiring or would like to walk through any of my prototypes in detail, feel free to reach out by email or LinkedIn.',
    'contact.emailLabel': 'Direct Email',
    'contact.copyHint': 'Copy',
    'contact.copyAction': 'Copy address',
    'contact.copied': 'Copied ✓',
    'contact.liveProjectLabel': 'Live Web Build',
    'footer.location': 'Catania, Sicily',
    'footer.colophon': 'Built with semantic HTML, CSS and vanilla JavaScript.',
    'lightbox.close': 'Close'
  },

  it: {
    'a11y.skip': 'Vai al contenuto principale',
    'nav.work': 'Progetti',
    'nav.about': 'Percorso & Filosofia',
    'nav.contact': 'Contatti',

    'hero.kickerLeft': 'UX/UI Designer & Creative Technologist',
    'hero.kickerMid': 'Catania, Italia',
    'hero.headline':
      'Progetto <em>interfacce digitali</em> e le sviluppo con <em>codice front-end</em>.',
    'hero.lead':
      'Sono Rosario Spina, UX/UI Designer con base a Catania. Progetto interfacce e prototipi interattivi su Figma, lavoro in 3D su Blender e scrivo codice front-end, affiancando il mio percorso su infrastrutture Linux e Cloud in Accenture. Cerco un ruolo junior in UX/UI o Product Design.',
    'hero.ctaWork': 'Esplora i Progetti',
    'hero.ctaPhilosophy': 'Filosofia di Design',
    'hero.floatLeftLabel': 'Design & Prototipazione',
    'hero.floatLeftValue': 'Product UI · Generative UI · 3D',
    'hero.floatLeftSub': 'Laurea Nuove Tecnologie dell’Arte (ABACT)',
    'hero.floatRightLabel': 'Background Tecnico',
    'hero.floatRightValue': 'Accenture · Cloud & GenAI',
    'hero.floatRightSub': 'Studente Informatica (L-31) · Front-End & Hardware',

    'index.focus': 'Tesi · Generative UI',
    'index.accura': 'Climate Tech · Dashboard',
    'index.abby': 'Assistente AI · IxD',
    'index.speak': 'EdTech · Product UI',
    'index.technest': 'Piattaforma Web · Live',

    'work.eyebrow': '01 — Progetti Selezionati',
    'work.heading': 'Prototipi interattivi, <em>progetti accademici</em> e un sito online.',
    'work.desc':
      'Ogni progetto riassume il problema, il mio ruolo e lo stato attuale, con prototipi Figma interattivi, un video teaser o un’anteprima live.',

    'switcher.visual': 'Visual & Case Study',
    'switcher.figma': 'Prototipo Figma Interattivo',
    'switcher.focusVideo': 'Video Teaser Keynote',
    'gallery.clickZoom': 'Tocca o clicca uno schermo per ingrandire',

    'meta.role': 'Ruolo',
    'meta.context': 'Contesto',
    'meta.stack': 'Strumenti & Pipeline',
    'meta.format': 'Formato Display',
    'meta.deliverables': 'Deliverable',
    'meta.research': 'Ricerca UX',
    'meta.features': 'Flussi Chiave',

    'figma.embedLabel': 'Frame Figma Interattivo 16:10',
    'figma.reload': 'Ricarica',
    'figma.openExternal': 'Apri su Figma',
    'figma.emptyTitle': 'Prototipo Figma pronto al collegamento',
    'figma.emptyDesc':
      'Incolla l’URL pubblico del file Figma dentro FIGMA_PROTOTYPES in main.js per visualizzare l’embed interattivo 16:10 direttamente qui.',
    'figma.emptyBack': 'Torna al Case Study',

    // Focus OS
    'focus.badge': 'Tesi in Evidenza · 2026',
    'focus.discipline': 'Generative UI · Concept OS · Blender 3D',
    'focus.subtitle':
      'Un sistema operativo mobile ripensato attraverso la Generative UI: addio griglie statiche, spazio a un ambiente fluido ottimizzato per display 16:10.',
    'focus.stageMeta': 'Superfici Adattive 16:10 · Lightbox Interattiva',
    'focus.cap0': '01 · Lockscreen Adattiva',
    'focus.cap1': '02 · Camera UI con Controlli a 3 Stati',
    'focus.cap2': '03 · Wallet Contestuale & Chiedi a Focus',
    'focus.cap3Title': 'Superficie Media Tattile',
    'focus.cap3Sub': 'Controlli a 3 stati e profondità calibrata',
    'focus.cap4Title': 'Composizione Dinamica a Card',
    'focus.cap4Sub': 'Agenda proattiva + tessere contestuali',
    'focus.cap5Title': 'Hardware 3D su Blender',
    'focus.cap5Sub': 'Chassis 16:10 hard-surface & camera choreography',
    'focus.role':
      'Autore unico — Ideazione, Architettura UX/UI, Modellazione 3D & Camera Choreography',
    'focus.context': 'Tesi Sperimentale Triennale · ABACT (Settembre 2026)',
    'focus.format': 'Sistema Display Mobile 16:10',
    'focus.h1': 'Problema',
    'focus.p1':
      'La maggior parte dei sistemi operativi mobili si basa su griglie statiche di icone e cartelle. Anche per azioni quotidiane prevedibili—richiamare qualcuno, aprire una tessera fedeltà o cambiare modalità fotocamera—bisogna passare attraverso più schermate.',
    'focus.h2': 'Cosa ho fatto',
    'focus.p2':
      'Come progetto di tesi individuale, ho disegnato su Figma un concept di Generative UI per display 16:10: una lockscreen adattiva con card contestuali, controlli tattili a tre stati (idle, focused, active) e il modulo vocale “Chiedi a Focus” con anello iridescente. Ho inoltre modellato il dispositivo su Blender, curato i movimenti di camera in stile keynote e generato texture visive con modelli AI eseguiti in locale.',
    'focus.h3': 'Stato attuale',
    'focus.p3':
      'Completato come tesi sperimentale in Nuove Tecnologie dell’Arte all’ABACT (settembre 2026). Il progetto comprende schermate UI statiche, render 3D del dispositivo e il video teaser keynote visibile nel secondo tab; è un concept di design, non un sistema operativo funzionante né un prototipo cliccabile.',
    'focus.h4': 'Limiti e questioni aperte',
    'focus.p4':
      'Sulla carta il sistema regge: le AI Guardrails vincolano la coerenza visiva, l\'Edge AI tiene i dati sul dispositivo e lo Human in the Loop lascia l\'ultima parola all\'utente. Restano però due limiti concreti. Il primo è l\'efficienza hardware: far girare modelli generativi in locale su un dispositivo mobile, in mobilità, ha oggi un costo in termini di consumi e prestazioni. Il secondo è la fiducia: nonostante le guardrails, affidare dati sensibili a un agente che può avere allucinazioni è oggi troppo rischioso. Focus OS è quindi un concept per esplorare una direzione, non una soluzione pronta per il mercato.',
    'focus.videoToolbar': 'Concept Film Keynote',
    'focus.videoMeta': 'Blender 3D · Camera Choreography · Generative UI',
    'focus.videoEmptyTitle': 'Video Teaser Pronto',
    'focus.videoEmptyDesc':
      'Inserisci il video compresso in <code>assets/FocusOS/teaser.mp4</code> per riprodurlo direttamente in questo player cinema.',

    // Accura
    'accura.discipline': 'UX/UI Design · Brand Identity · Monitoraggio Ambientale',
    'accura.subtitle':
      'Dashboard mobile-first e identità visiva per una startup dedicata al monitoraggio delle microplastiche marine tramite sensori modulari.',
    'accura.stageMeta': 'Dashboard Mobile-First · Modulo Riassunto AI · Mappa Costiera',
    'accura.cap0': 'Dashboard Costiera',
    'accura.cap1': 'Aura Riassunto AI',
    'accura.cap2': 'Mappa Sensori',
    'accura.cap3': 'Località Preferite',
    'accura.role': 'UX/UI Designer & Brand Identity (team di startup, prototipo dell\'app)',
    'accura.deliverables': 'Dashboard Mobile UI, Modulo Riassunto AI, Logo & Identità Visiva',
    'accura.h0': 'Contesto',
    'accura.p0':
      'Progetto reale, non mio, nato dentro una startup organizzata da dottorandi in fisica e altre discipline, ognuno con un proprio ruolo. Ho partecipato allo sviluppo del prototipo dell\'applicazione e ho curato logo e identità visiva. Il team si è classificato terzo a Start Cup Catania 2025.',
    'accura.h1': 'Problema',
    'accura.p1':
      'I dati rilevati dai sensori marini modulari—altezza delle onde, vento, indice UV, umidità e densità di microplastiche (kg/km²)—risultano difficili da leggere al volo su smartphone per bagnanti e utenti non tecnici.',
    'accura.h2': 'Cosa ho fatto',
    'accura.p2':
      'Ho progettato su Figma la dashboard mobile-first, separando in alto la valutazione immediata della balneabilità dai widget di telemetria sottostanti. Ho disegnato il pannello “Riassunto AI” con bordo iridescente per distinguere la sintesi AI dai dati grezzi dei sensori, oltre al logo e all’identità visiva della startup.',
    'accura.h3': 'Stato attuale',
    'accura.p3':
      'Prototipo mobile interattivo su Figma (navigabile nel tab qui sopra) che copre dashboard costiera, pannello Riassunto AI, mappa sensori e località preferite.',

    // Abby
    'abby.discipline': 'AI Conversazionale · Interaction Design · Python / GPT-4o',
    'abby.subtitle':
      'Assistente virtuale AI (voce + chat) progettato per superare i problemi di navigazione e accessibilità del sito dell’Accademia di Belle Arti di Catania.',
    'abby.stageMeta': 'Assistente Voce + Chat · Onboarding Inclusivo · Login MIUR-AFAM',
    'abby.cap0': 'Hub Vocale',
    'abby.cap1': 'Login MIUR-AFAM',
    'abby.cap2': 'Onboarding Inclusivo',
    'abby.cap3': 'Chat & Voce',
    'abby.cap4': 'Profilo Avatar Neutro',
    'abby.role':
      'Co-lead Art Direction & IxD · Istruzione ChatGPT-4o & Debugging Python (Team di 7 persone)',
    'abby.research':
      'Ricerca Desk, Interviste, User Persona (“Gianpiero il Creativo”), User Journey Map Comparativa',
    'abby.h0': 'Contesto',
    'abby.p0':
      'Progetto universitario per l\'esame di Interaction Design, svolto in un gruppo di 7 persone. L\'idea dell\'assistente AI è mia. Ho contribuito alla ricerca desk e al design dell\'interfaccia, e mi sono occupato di creare l\'assistente e istruirlo sulla base di conoscenza dell\'Accademia.',
    'abby.h1': 'Problema',
    'abby.p1':
      'Il sito dell’Accademia di Belle Arti di Catania (ABACT) presentava problemi di navigazione e accessibilità, rendendo complesso trovare orari di ricevimento, scadenze o informazioni sui CFA nascosti tra PDF annidati e pagine di dipartimento incoerenti.',
    'abby.h2': 'Cosa ho fatto',
    'abby.p2':
      'All’interno di un team di 7 persone ho co-curato Art Direction e Interaction Design e ho seguito in prima persona l’istruzione del modello su ChatGPT-4o (knowledge base accademica) e il debugging in Python. Il percorso ha incluso ricerca desk, interviste, la persona “Gianpiero il Creativo”, una User Journey Map comparativa e un onboarding inclusivo con accesso MIUR-AFAM, scelta del pronome e avatar neutro di default.',
    'abby.h3': 'Stato attuale',
    'abby.p3':
      'Progetto accademico di gruppo completato come prototipo interattivo su Figma (navigabile nel tab qui sopra), affiancato dal confronto del percorso utente qui sotto.',
    'abby.beforeTag': 'Senza Abby',
    'abby.beforeText':
      '“Gianpiero il Creativo” naviga tra circolari PDF annidate, menu frammentati e pagine di dipartimento incoerenti solo per trovare un orario di ricevimento o i CFA necessari.',
    'abby.afterTag': 'Con Abby',
    'abby.afterText':
      'Una singola richiesta vocale o via chat restituisce in pochi secondi orari verificati, scadenze e revisioni—archiviati automaticamente in una cronologia ricercabile.',

    // Speak Route
    'speak.discipline': 'UX/UI Mobile Completo · AI Coach Vocale · Tier PRO',
    'speak.subtitle':
      'App per l’apprendimento dell’inglese che supera i livelli scolastici tradizionali per allenare contesti reali: colloqui di lavoro, email professionali e business meeting.',
    'speak.stageMeta': 'Percorsi per Obiettivo · Trascrizione Live · AI Coach & Tier PRO',
    'speak.cap0': 'Brand & Accesso',
    'speak.cap1': 'Home Obiettivi & PRO',
    'speak.cap2': 'Hub Live & AI Coach',
    'speak.cap3': 'Scenari Reali',
    'speak.role': 'Ideazione e progettazione end-to-end (progetto individuale d\'esame)',
    'speak.features':
      'Percorsi Personalizzati, AI Coach Voce/Testo, Lezioni Live con Trascrizione Real-Time, Gamification, Speak Route PRO',
    'speak.h0': 'Contesto',
    'speak.p0':
      'Progetto d\'esame universitario, ideato e progettato interamente da me, dall\'idea al prototipo. Ha suscitato l\'interesse di chi voleva svilupparlo, ma non si è arrivati a un accordo.',
    'speak.h1': 'Problema',
    'speak.p1':
      'Molte app per imparare l’inglese seguono livelli scolastici generici invece di allenare contesti lavorativi concreti come colloqui di lavoro, email professionali e business meeting.',
    'speak.h2': 'Cosa ho fatto',
    'speak.p2':
      'Ho progettato l’intera app mobile su Figma: percorsi personalizzati per obiettivo, un AI Coach vocale e testuale per le simulazioni, lezioni live con trascrizione in tempo reale, elementi di gamification e la struttura del piano Speak Route PRO.',
    'speak.h3': 'Stato attuale',
    'speak.p3':
      'Prototipo mobile interattivo su Figma (navigabile nel tab qui sopra) che copre accesso, home per obiettivi, hub di studio e catalogo scenari reali.',

    // TechNest
    'technest.discipline': 'Architettura dell’Informazione · HTML & CSS Semantico · Live',
    'technest.subtitle':
      'Piattaforma web educativa creata per spiegare in modo chiaro e visivo il funzionamento dell’hardware PC e dei sistemi operativi ai principianti.',
    'technest.liveLabel': 'Anteprima Live Interattiva',
    'technest.visitShort': 'Apri ↗',
    'technest.h1': 'Problema',
    'technest.p1':
      'Chi parte da zero per capire come funzionano l’hardware di un PC e i sistemi operativi si trova spesso davanti a documentazione tecnica complessa e poco accessibile.',
    'technest.h2': 'Cosa ho fatto',
    'technest.p2':
      'Progetto d\'esame realizzato in coppia con Alessio Pertoldi, con contributo paritario (50/50). Io mi sono occupato in prevalenza dello sviluppo del front-end in HTML e CSS semantici.',
    'technest.h3': 'Stato attuale',
    'technest.p3':
      'Pubblicato online su GitHub Pages, navigabile direttamente nell’anteprima qui sopra o tramite il link esterno.',
    'technest.role': 'Sviluppo front-end e architettura dell\'informazione (progetto in coppia)',
    'technest.ctaLive': 'Visita il Sito Live ↗',

    // Side Quests & Print
    'side.eyebrow': 'Side Quests & Stampa',
    'side.heading': 'Sensibilità editoriale anche fuori dallo schermo.',
    'side.printTag': 'Stampa & Griglie Editoriali',
    'side.printTitle': 'Sisal Wincity — Menu Pieghevole',
    'side.printBadge': '5 foto · Ingrandisci',
    'side.printDesc':
      'Gennaio 2026. Nato come esercizio personale su un brand reale, il menu è piaciuto ed è stato realizzato. Un esercizio compatto di progettazione grafica stampata: gerarchia tipografica, griglie editoriali rigorose e adattamento coerente di un’identità di brand esistente.',
    'side.makerTag': 'Mentalità Hardware & Maker',
    'side.makerTitle': 'Riparazione Hardware Smartphone & PC',
    'side.makerDesc':
      'Nel tempo libero diagnostico e riparo smartphone e PC a livello hardware. Aprire e comprendere i dispositivi fisici allena lo stesso istinto che porto nella UX: rispettare i vincoli reali, individuare ogni attrito e progettare soluzioni pulite.',

    // Philosophy
    'about.eyebrow': '02 — Filosofia & Percorso',
    'about.quote':
      '“I prodotti digitali migliori nascono dall’incontro tra <em>sensibilità artistica</em> e <em>rigore ingegneristico</em>.”',
    'about.philTitle': 'Lavorare Vicino a Codice e Sistemi',
    'about.philBody':
      'Cerco di progettare interfacce chiare e davvero utili, non solo curate in presentazione. Scrivere codice front-end, lavorare su infrastrutture Linux e Cloud e riparare hardware nel tempo libero mi aiuta a capire subito i vincoli tecnici e a collaborare in modo concreto con gli sviluppatori.',
    'about.ambitionTag': 'Cosa Cerco',
    'about.ambitionBody':
      'Cerco un ruolo junior in UX/UI o Product Design in un team attento all’usabilità, a design system ordinati e al lavoro fianco a fianco tra design e sviluppo—un contesto in cui continuare a imparare contribuendo sia con i prototipi sia con il codice.',

    // Experience & Education
    'exp.heading': 'Esperienze',
    'exp.acc1Period': 'Set 2026 – Oggi',
    'exp.acc1Role': 'Infra Managed Service Analyst (Apprendistato)',
    'exp.acc1Desc': 'Opero su infrastrutture Linux/Cloud e flussi di automazione.',
    'exp.acc2Period': 'Mar – Set 2026',
    'exp.acc2Role': 'Cloud Team & GenAI Garage Intern',
    'exp.acc2Desc':
      'Percorso diviso tra Cloud Team (gestione infrastruttura AWS: EC2, S3, IAM, vulnerability patching) e GenAI Garage (sviluppo front-end sul progetto Consip e integrazione di flussi di AI generativa).',
    'exp.darwinPeriod': 'Gen – Mar 2024',
    'exp.darwinRole': 'Front-End Developer Intern',
    'exp.darwinDesc':
      'Sviluppo di componenti riutilizzabili e interfacce responsive in Angular, TypeScript, HTML e SCSS in ambiente produttivo.',

    'edu.heading': 'Formazione Ibrida',
    'edu.pegasoPeriod': 'Set 2026 – Oggi',
    'edu.pegasoRole': 'Laurea in Informatica per le Aziende Digitali (L-31)',
    'edu.pegasoOrg': 'Università Telematica Pegaso · Digital Transformation & Cybersecurity',
    'edu.pegasoDesc':
      'Studio basi di informatica, architetture software e cybersecurity per consolidare la mia preparazione tecnica.',
    'edu.abactPeriod': 'Ott 2023 – Set 2026',
    'edu.abactRole': 'Laurea in Nuove Tecnologie dell’Arte (DAPL08)',
    'edu.abactOrg': 'Accademia di Belle Arti di Catania (ABACT)',
    'edu.abactDesc':
      'Laureato con una tesi sperimentale sulla Generative UI (“Focus OS”), unendo interaction design, modellazione 3D e direzione visiva.',
    'edu.hsPeriod': '2023',
    'edu.hsRole': 'Sistemi Informativi Aziendali',
    'edu.hsOrg': 'Diploma Superiore Tecnico-Informatico',
    'edu.hsDesc':
      'Formazione di base su sistemi informativi, database e processi digitali aziendali.',

    'caps.designLabel': '01 · Design & Direzione Visiva',
    'caps.designItems':
      'Architettura UX · UI Design Systems · Prototipazione Figma · Interaction Design · Ricerca UX & Journey Map · Tipografia Editoriale · Brand Identity',
    'caps.creativeLabel': '02 · 3D & Generative AI',
    'caps.creativeItems':
      'Generative UI · Modellazione Hard-Surface Blender · Camera Choreography · Modelli AI Locali · Istruzione ChatGPT-4o & Prompt Engineering',
    'caps.engLabel': '03 · Sviluppo & Sistemi — conoscenza operativa',
    'caps.engItems':
      'HTML5 · CSS / SCSS · JavaScript · TypeScript · Angular · Python · Linux · AWS (EC2, S3, IAM) · Automazione · Hardware PC & Mobile',

    // Contact & Footer
    'contact.eyebrow': '03 — Contatti',
    'contact.headline': 'Cerco un ruolo <em>junior</em> in UX/UI o Product Design.',
    'contact.sub':
      'Se stai cercando una figura junior o vuoi vedere nel dettaglio i miei prototipi, scrivimi via email o su LinkedIn.',
    'contact.emailLabel': 'Email Diretta',
    'contact.copyHint': 'Copia',
    'contact.copyAction': 'Copia indirizzo',
    'contact.copied': 'Copiata ✓',
    'contact.liveProjectLabel': 'Progetto Web Live',
    'footer.location': 'Catania, Sicilia',
    'footer.colophon': 'Realizzato con HTML semantico, CSS e JavaScript vanilla.',
    'lightbox.close': 'Chiudi'
  }
};

/* ==========================================================================
   STATE
   ========================================================================== */

const state = {
  lang: 'en',
  lightbox: {
    galleryKey: null,
    index: 0,
    lastFocused: null
  }
};

function t(key) {
  const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
  return dict[key] !== undefined ? dict[key] : TRANSLATIONS.en[key] || key;
}

/* ==========================================================================
   LANGUAGE (EN DEFAULT / IT TOGGLE)
   ========================================================================== */

function applyLanguage(lang) {
  const targetLang = lang === 'it' ? 'it' : 'en';
  state.lang = targetLang;
  document.documentElement.setAttribute('lang', targetLang);

  try {
    localStorage.setItem('rs-portfolio-lang', targetLang);
  } catch (e) {}

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key);
    if (translated) el.textContent = translated;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    const translated = t(key);
    if (translated) el.innerHTML = translated;
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === targetLang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  refreshEmptyFigmaStates();
  refreshLightboxCaption();
}

function initControls() {
  const initialLang = document.documentElement.getAttribute('lang') || 'en';
  state.lang = initialLang === 'it' ? 'it' : 'en';
  applyLanguage(state.lang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });
}

/* ==========================================================================
   GRACEFUL IMAGE FALLBACKS
   ========================================================================== */

function markFallback(img) {
  const container = img.closest('.media-slot, .print-visual');
  if (container) {
    container.classList.add('is-fallback');
  }
  img.dataset.failed = 'true';
}

function initImageFallbacks() {
  document.querySelectorAll('img[data-fallback-img]').forEach((img) => {
    img.addEventListener('error', () => markFallback(img));
    if (img.complete && img.naturalWidth === 0) {
      markFallback(img);
    }
  });
}

/* ==========================================================================
   FIGMA INTERACTIVE PROTOTYPE & LIVE PREVIEW SWITCHER
   ========================================================================== */

function buildFigmaEmbedUrl(publicUrl) {
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(publicUrl)}`;
}

function renderEmptyFigmaState(mount, projectKey) {
  mount.innerHTML = `
    <div class="figma-empty-state" data-empty-project="${projectKey}">
      <h4>${t('figma.emptyTitle')}</h4>
      <p>${t('figma.emptyDesc')} (<code>FIGMA_PROTOTYPES['${projectKey}']</code>)</p>
      <div class="figma-empty-actions">
        <button type="button" class="btn btn-ghost" data-back-to-visual>${t('figma.emptyBack')}</button>
      </div>
    </div>
  `;

  const backBtn = mount.querySelector('[data-back-to-visual]');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      const article = mount.closest('.project-monograph');
      const visualTab = article && article.querySelector('[data-switch-target="visual"]');
      if (visualTab) visualTab.click();
    });
  }
}

function refreshEmptyFigmaStates() {
  document.querySelectorAll('.figma-empty-state[data-empty-project]').forEach((node) => {
    const projectKey = node.getAttribute('data-empty-project');
    const mount = node.closest('[data-figma-mount]');
    if (mount && projectKey) {
      renderEmptyFigmaState(mount, projectKey);
    }
  });
}

function mountFigmaFrame(shell, forceReload = false) {
  const projectKey = shell.getAttribute('data-figma-project');
  const mount = shell.querySelector('[data-figma-mount]');
  const externalLink = shell.querySelector('[data-figma-external]');
  const reloadBtn = shell.querySelector('[data-figma-reload]');
  if (!mount || !projectKey) return;

  const publicUrl = (FIGMA_PROTOTYPES[projectKey] || '').trim();

  if (!publicUrl) {
    if (externalLink) externalLink.hidden = true;
    if (reloadBtn) reloadBtn.hidden = true;
    renderEmptyFigmaState(mount, projectKey);
    return;
  }

  if (externalLink) {
    externalLink.href = publicUrl;
    externalLink.hidden = false;
  }
  if (reloadBtn) reloadBtn.hidden = false;

  if (mount.dataset.loaded === 'true' && !forceReload) return;

  mount.innerHTML = '';
  const iframe = document.createElement('iframe');
  iframe.src = buildFigmaEmbedUrl(publicUrl);
  iframe.title = `${projectKey} interactive Figma prototype`;
  iframe.allowFullscreen = true;
  iframe.loading = 'lazy';
  mount.appendChild(iframe);
  mount.dataset.loaded = 'true';
}

function mountLiveWebPreview(shell, forceReload = false) {
  const liveUrl = shell.getAttribute('data-live-url');
  const mount = shell.querySelector('[data-live-mount]');
  if (!liveUrl || !mount || (mount.dataset.loaded === 'true' && !forceReload)) return;

  mount.innerHTML = '';
  const iframe = document.createElement('iframe');
  iframe.src = liveUrl;
  iframe.title = 'TechNest live web platform preview';
  iframe.loading = 'lazy';
  mount.appendChild(iframe);
  mount.dataset.loaded = 'true';
}

function initProjectSwitchers() {
  document.querySelectorAll('.project-monograph').forEach((article) => {
    const tabs = Array.from(article.querySelectorAll('.switch-tab'));
    const panels = Array.from(article.querySelectorAll('.project-panel'));

    const activateTab = (tab) => {
      const target = tab.getAttribute('data-switch-target');

      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      panels.forEach((panel) => {
        const match = panel.getAttribute('data-panel') === target;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;

        // Pause any video inside panels being hidden
        if (!match) {
          panel.querySelectorAll('video').forEach((v) => v.pause());
        }

        if (match && target === 'figma') {
          const shell = panel.querySelector('.figma-shell[data-figma-project]');
          if (shell) mountFigmaFrame(shell);
        } else if (match && target === 'live') {
          const shell = panel.querySelector('.figma-shell[data-live-url]');
          if (shell) mountLiveWebPreview(shell);
        }
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const nextTab = tabs[(index + dir + tabs.length) % tabs.length];
          nextTab.focus();
          activateTab(nextTab);
        }
      });
    });

    const reloadBtn = article.querySelector('[data-figma-reload]');
    if (reloadBtn) {
      reloadBtn.addEventListener('click', () => {
        const shell = article.querySelector('.figma-shell[data-figma-project]');
        if (shell) mountFigmaFrame(shell, true);
      });
    }

    const liveReloadBtn = article.querySelector('[data-live-reload]');
    if (liveReloadBtn) {
      liveReloadBtn.addEventListener('click', () => {
        const shell = article.querySelector('.figma-shell[data-live-url]');
        if (shell) mountLiveWebPreview(shell, true);
      });
    }

    // Auto-mount any live web preview that is active by default (e.g., TechNest)
    const defaultLiveShell = article.querySelector(
      '.project-panel.is-active .figma-shell[data-live-url]'
    );
    if (defaultLiveShell) {
      if ('IntersectionObserver' in window) {
        const liveObs = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                mountLiveWebPreview(defaultLiveShell);
                obs.unobserve(defaultLiveShell);
              }
            });
          },
          { rootMargin: '320px 0px' }
        );
        liveObs.observe(defaultLiveShell);
      } else {
        mountLiveWebPreview(defaultLiveShell);
      }
    }
  });
}

/* ==========================================================================
   FOCUS OS KEYNOTE TEASER VIDEO FALLBACK
   ========================================================================== */

function initFocusTeaserFallback() {
  const video = document.getElementById('focus-teaser-video');
  const fallback = document.getElementById('focus-teaser-fallback');
  if (!video || !fallback) return;

  const viewport = video.closest('.teaser-viewport');
  const source = video.querySelector('source');

  const showFallback = () => {
    if (viewport) viewport.classList.add('is-missing');
    fallback.hidden = false;
  };

  video.addEventListener('error', showFallback);
  if (source) source.addEventListener('error', showFallback);

  const backBtn = fallback.querySelector('[data-back-to-visual]');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      const article = fallback.closest('.project-monograph');
      const visualTab = article && article.querySelector('[data-switch-target="visual"]');
      if (visualTab) visualTab.click();
    });
  }
}

/* ==========================================================================
   SCROLL MOTION: HEADER, INTERSECTION OBSERVER REVEALS & PARALLAX
   ========================================================================== */

function initHeaderAndNav() {
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const sections = ['work', 'about', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScrollHeader = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    }
  };

  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
}

function initScrollReveals() {
  const revealNodes = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  revealNodes.forEach((el) => observer.observe(el));
}

function initHeroDynamicMotion() {
  const stage = document.getElementById('hero-dynamic-stage');
  if (!stage) return;

  const layers = Array.from(stage.querySelectorAll('[data-hero-depth]'));
  if (!layers.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let scrollShift = 0;
  let rafId = null;

  const render = () => {
    rafId = null;
    if (reducedMotion.matches || window.innerWidth <= 920) {
      layers.forEach((el) => {
        el.style.transform = '';
      });
      return;
    }

    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    layers.forEach((el) => {
      const depth = parseFloat(el.getAttribute('data-hero-depth')) || 0;
      const moveX = currentX * depth;
      const moveY = currentY * depth * 0.65 + scrollShift * depth * 0.9;
      el.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0)`;
    });

    if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
      rafId = window.requestAnimationFrame(render);
    }
  };

  const schedule = () => {
    if (!rafId) rafId = window.requestAnimationFrame(render);
  };

  if (finePointer.matches) {
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      schedule();
    });

    stage.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      schedule();
    });
  }

  const onScroll = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.bottom < -120) return;
    scrollShift = Math.max(-0.5, Math.min(1.4, window.scrollY / 650));
    schedule();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  onScroll();
}

function initFocusOsParallax() {
  const stage = document.getElementById('focus-parallax-stage');
  if (!stage) return;

  const cards = Array.from(stage.querySelectorAll('[data-parallax-speed]'));
  if (!cards.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ticking = false;

  const updateParallax = () => {
    ticking = false;
    if (reducedMotion.matches || window.innerWidth <= 920) {
      cards.forEach((card) => {
        card.style.transform = '';
      });
      return;
    }

    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom < -120 || rect.top > vh + 120) return;

    // Centered progress from -1 to +1 as Focus OS stage travels across viewport
    const progress = ((rect.top + rect.height * 0.5) - vh * 0.5) / vh;

    cards.forEach((card) => {
      const speed = parseFloat(card.getAttribute('data-parallax-speed')) || 0;
      const baseOffset = card.classList.contains('parallax-center') ? -10 : 0;
      const shift = Math.max(-28, Math.min(28, progress * speed * 320));
      card.style.transform = `translate3d(0, ${(baseOffset + shift).toFixed(2)}px, 0)`;
    });
  };

  const requestUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateParallax);
    }
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateParallax();
}

/* ==========================================================================
   EDITORIAL LIGHTBOX VIEWER
   ========================================================================== */

function refreshLightboxCaption() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox || lightbox.hidden || !state.lightbox.galleryKey) return;

  const items = GALLERIES[state.lightbox.galleryKey];
  if (!items || !items.length) return;
  const current = items[state.lightbox.index];
  const captionEl = document.getElementById('lightbox-caption');
  if (captionEl && current) {
    captionEl.textContent = current[state.lang] || current.en;
  }
}

function renderLightboxSlide() {
  const items = GALLERIES[state.lightbox.galleryKey];
  if (!items || !items.length) return;

  const current = items[state.lightbox.index];
  const imgEl = document.getElementById('lightbox-img');
  const counterEl = document.getElementById('lightbox-counter');
  const captionEl = document.getElementById('lightbox-caption');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (imgEl) {
    imgEl.src = current.src;
    imgEl.alt = current[state.lang] || current.en;
  }
  if (counterEl) {
    counterEl.textContent = `${state.lightbox.index + 1} / ${items.length}`;
  }
  if (captionEl) {
    captionEl.textContent = current[state.lang] || current.en;
  }
  const single = items.length <= 1;
  if (prevBtn) prevBtn.hidden = single;
  if (nextBtn) nextBtn.hidden = single;
}

function openLightbox(galleryKey, index) {
  const items = GALLERIES[galleryKey];
  const lightbox = document.getElementById('lightbox');
  if (!items || !items.length || !lightbox) return;

  state.lightbox.galleryKey = galleryKey;
  state.lightbox.index = Math.max(0, Math.min(index, items.length - 1));
  state.lightbox.lastFocused = document.activeElement;

  renderLightboxSlide();
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';

  const closeBtn = lightbox.querySelector('.lightbox-close');
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
  if (state.lightbox.lastFocused && typeof state.lightbox.lastFocused.focus === 'function') {
    state.lightbox.lastFocused.focus();
  }
}

function stepLightbox(delta) {
  const items = GALLERIES[state.lightbox.galleryKey];
  if (!items || items.length <= 1) return;
  state.lightbox.index = (state.lightbox.index + delta + items.length) % items.length;
  renderLightboxSlide();
}

function initLightbox() {
  document.querySelectorAll('.gallery-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      // Do not open lightbox if the image inside is a missing placeholder fallback
      const img = trigger.querySelector('img');
      if (img && (img.dataset.failed === 'true' || img.naturalWidth === 0)) {
        return;
      }
      const key = trigger.getAttribute('data-gallery');
      const idx = parseInt(trigger.getAttribute('data-index') || '0', 10);
      openLightbox(key, idx);
    });
  });

  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  // Native horizontal swipe gestures for smartphone & tablet
  const stage = lightbox.querySelector('.lightbox-stage');
  if (stage) {
    let touchStartX = 0;
    let touchStartY = 0;

    stage.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }
}

/* ==========================================================================
   ONE-CLICK EMAIL COPY
   ========================================================================== */

function initEmailCopy() {
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email');
      const feedbackEl =
        btn.querySelector('.copy-feedback') || btn.querySelector('span[data-i18n]');
      if (!email || !feedbackEl) return;

      const originalKey = feedbackEl.getAttribute('data-i18n');

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        feedbackEl.textContent = t('contact.copied');
        window.setTimeout(() => {
          if (originalKey) feedbackEl.textContent = t(originalKey);
        }, 2000);
      } catch (e) {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

/* ==========================================================================
   BOOTSTRAP
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initControls();
  initImageFallbacks();
  initProjectSwitchers();
  initFocusTeaserFallback();
  initHeaderAndNav();
  initScrollReveals();
  initHeroDynamicMotion();
  initFocusOsParallax();
  initLightbox();
  initEmailCopy();
});
