/* ==========================================================================
   ROSARIO SPINA — PORTFOLIO INTERACTION ENGINE
   Centralized Figma Embed Config · EN/IT Instant i18n · Theme Switcher
   Scroll Reveals · Focus OS Parallax · Editorial Lightbox · Video Drawer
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
    'hero.kickerMid': 'Catania, Italy · Built for Product-Driven Teams',
    'hero.kickerRight': 'Portfolio Edition · 2026',
    'hero.headline':
      'Designing <em>human-first</em> products where artistic intuition meets <em>engineering rigor</em>.',
    'hero.lead':
      'I’m Rosario Spina, a 22-year-old UX/UI Designer & Creative Technologist from Catania. Trained in New Technologies of Art at ABACT, studying Computer Science, and working across AWS Cloud & GenAI at Accenture—I turn complex systems and AI into tactile, shippable interfaces.',
    'hero.ctaWork': 'Explore Selected Work',
    'hero.ctaPhilosophy': 'Design Philosophy',
    'hero.floatLeftLabel': 'Craft & Focus',
    'hero.floatLeftValue': 'Product UI · Generative UI · 3D',
    'hero.floatLeftSub': 'ABACT Graduate · Age 22',
    'hero.floatRightLabel': 'Under the Hood',
    'hero.floatRightValue': 'Accenture Cloud & GenAI',
    'hero.floatRightSub': 'CS Student (L-31) · Front-End & Maker',

    'index.focus': 'Thesis · Generative UI',
    'index.accura': 'Climate Tech · Dashboard',
    'index.abby': 'AI Assistant · IxD',
    'index.speak': 'EdTech · Product UI',
    'index.technest': 'Web Platform · Live',

    'work.eyebrow': '01 — Selected Monographs',
    'work.heading': 'Crafted systems, <em>tested prototypes</em>, shipped code.',
    'work.desc':
      'Switch between curated visual case studies, interactive Figma prototypes, live code, and keynote motion to inspect both the design thinking and execution.',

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
    'focus.h1': 'Beyond Static App Grids',
    'focus.p1':
      'Modern mobile interfaces force users to hunt across folders and apps even for predictable daily intents. Focus OS explores a Generative UI paradigm where the operating system composes ephemeral, context-aware surfaces on the fly—elevating a missed call, a loyalty card at checkout, or camera controls onto a wider 16:10 canvas that breathes.',
    'focus.h2': 'Tactile Architecture & “Chiedi a Focus”',
    'focus.p2':
      'In Figma, I designed a cohesive UI system anchored by three-state tactile controls (idle, focused, active), an adaptive lockscreen that promotes actionable cards without unlocking, and the ambient “Chiedi a Focus” voice module—signaled by a restrained iridescent ring that never competes with user content.',
    'focus.h3': '3D Hardware Craft & Local AI Pipeline',
    'focus.p3':
      'To test the software as a complete product rather than flat artboards, I modeled the physical device hard-surface geometry in Blender, directed keynote-style camera choreography, and generated bespoke visual textures using locally hosted AI models for complete creative control.',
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
    'accura.role': 'UX/UI Designer & Brand Identity',
    'accura.deliverables': 'Mobile Dashboard UI, AI Summary Pattern, Logo & Visual Identity',
    'accura.h1': 'Making Marine Science Immediately Readable',
    'accura.p1':
      'Environmental sensor feeds—wave height, wind vectors, UV index, humidity, and microplastic density (kg/km²)—easily overwhelm everyday swimmers and coastal researchers alike. I structured a mobile-first widget hierarchy that separates instant safety verdicts from deep telemetry at a glance.',
    'accura.h2': '“Riassunto AI” & Brand Craft',
    'accura.p2':
      'To bridge raw data and human intuition, I designed the “Riassunto AI” sheet framed by a soft iridescent aura—visually distinguishing synthesized AI guidance from raw sensor readings. Alongside the product UI, I shaped Accura’s logo and clean marine visual identity.',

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
    'abby.h1': 'Bridging Research, Inclusive UI & Real AI Engineering',
    'abby.p1':
      'Inside a 7-person multidisciplinary team, I co-directed the visual system and interaction flows while personally owning the technical instruction of the ChatGPT-4o model on ABACT’s academic knowledge base plus Python optimization and debugging. Onboarding prioritizes dignity and zero friction: MIUR-AFAM institutional login, gender-inclusive pronoun selection, and a neutral default avatar.',
    'abby.beforeTag': 'Without Abby',
    'abby.beforeText':
      '“Gianpiero il Creativo” digs through nested PDF notices, broken menus, and conflicting department pages just to verify a professor’s office hours or CFA credits.',
    'abby.afterTag': 'With Abby',
    'abby.afterText':
      'One voice prompt or chat query returns verified schedules, deadlines, and revision hours in seconds—saved automatically in a searchable conversation history.',

    // Speak Route
    'speak.discipline': 'End-to-End Mobile UX/UI · AI Voice Coach · Product Monetization',
    'speak.subtitle':
      'A goal-oriented English learning app moving past textbook tiers to prepare learners for high-stakes real-world contexts—interviews, executive emails, and meetings.',
    'speak.stageMeta': 'Goal-Based Tracks · Live Transcription · AI Coach & PRO Tier',
    'speak.cap0': 'Brand & Entry',
    'speak.cap1': 'Goal Home & PRO',
    'speak.cap2': 'Live & AI Coach Hub',
    'speak.cap3': 'Real-World Scenarios',
    'speak.role': 'End-to-End UX/UI Designer',
    'speak.features':
      'Custom Goal Paths, Voice/Text AI Coach, Live Lessons w/ Real-Time Transcription, Gamification, PRO Tier',
    'speak.h1': 'Context Over Generic Grammar Drills',
    'speak.p1':
      'Traditional language apps trap professionals inside repetitive beginner modules. Speak Route reorganizes the entire learning journey around immediate career milestones: mastering job interviews, writing sharp business emails, and navigating small talk in international meetings.',
    'speak.h2': 'AI Simulations, Live Transcription & Speak Route PRO',
    'speak.p2':
      'I designed a dual-mode AI Coach (voice and text) for safe role-play rehearsals, paired with live tutor sessions featuring real-time transcription, lightweight progress gamification, and a clearly articulated Speak Route PRO tier built for conversion without dark patterns.',

    // TechNest
    'technest.discipline': 'Information Architecture · Semantic HTML & CSS · Live Deploy',
    'technest.subtitle':
      'An educational web platform built from scratch to demystify PC hardware architecture and operating systems for curious beginners.',
    'technest.liveLabel': 'Interactive Live Preview',
    'technest.visitShort': 'Open ↗',
    'technest.h1': 'From Information Architecture to Production Markup',
    'technest.p1':
      'Understanding how computers work shouldn’t require wading through dense datasheets. I structured the entire information architecture and coded the front-end in clean, semantic HTML and CSS—translating complex hardware subsystems and OS mechanics into calm, visual learning modules deployed live on GitHub Pages.',
    'technest.role': 'Information Architecture & Full Front-End Development',
    'technest.ctaLive': 'Visit Live Platform ↗',

    // Side Quests & Print
    'side.eyebrow': 'Side Quests & Print',
    'side.heading': 'Editorial craft beyond the screen.',
    'side.printTag': 'Print & Editorial Layout',
    'side.printTitle': 'Sisal Wincity — Trifold Menu',
    'side.printBadge': '5 photos · Zoom',
    'side.printDesc':
      'A compact print exercise focused on typographic hierarchy, disciplined editorial grids, and respectful adaptation of an established hospitality brand into a tactile physical artifact.',
    'side.makerTag': 'Hands-On Hardware Ethos',
    'side.makerTitle': 'Smartphone & PC Hardware Repair',
    'side.makerDesc':
      'Off the clock, I diagnose and repair smartphones and desktop PCs down to the component level. Taking physical devices apart sharpens the exact same instinct I bring to UX: respect the constraints, trace every bottleneck, and leave things cleaner than I found them.',

    // About / Philosophy
    'about.eyebrow': '02 — Philosophy & Trajectory',
    'about.quote':
      '“The best digital products emerge where <em>artistic sensitivity</em> meets <em>engineering rigor</em>.”',
    'about.philTitle': 'Designing with an Understanding of What’s Under the Hood',
    'about.philBody':
      'I don’t design interfaces merely to look refined in static slides—I build experiences with emotional resonance and immediate utility, turning dense systems and AI models into intuitive, human tools. Knowing how front-end code, Linux/Cloud infrastructure, performance budgets, and physical hardware behave allows me to design concrete solutions that ship fast alongside engineers.',
    'about.ambitionTag': 'What Drives Me',
    'about.ambitionBody':
      'I thrive in fiercely product-driven environments obsessed with craft detail, execution velocity, and impact at the scale of millions of users—places where uniting a fine-art visual eye with a technical builder’s mindset turns ambitious ideas into effortless everyday tools.',

    // Experience & Education
    'exp.heading': 'Experience',
    'exp.acc1Period': 'Present',
    'exp.acc1Role': 'Infra Managed Service Analyst (Apprenticeship)',
    'exp.acc1Desc':
      'Operating on Linux/Cloud infrastructure and automation workflows, bringing systems reliability thinking into my product engineering mindset.',
    'exp.acc2Period': '6-Month Track',
    'exp.acc2Role': 'Cloud Team & GenAI Garage Intern',
    'exp.acc2Desc':
      'Split between the Cloud Team (AWS infrastructure management across EC2, S3, IAM, and vulnerability patching) and the GenAI Garage (front-end development on the Consip project and generative AI workflow integration).',
    'exp.darwinRole': 'Front-End Developer Intern',
    'exp.darwinDesc':
      'Engineered reusable UI components and responsive interfaces in Angular, TypeScript, HTML, and SCSS inside a production front-end workflow.',

    'edu.heading': 'Hybrid Education',
    'edu.pegasoPeriod': 'In Progress',
    'edu.pegasoRole': 'B.Sc. in Computer Science for Digital Enterprises (L-31)',
    'edu.pegasoOrg': 'Università Telematica Pegaso · Digital Transformation & Cybersecurity',
    'edu.pegasoDesc':
      'Deepening computer science fundamentals, software architecture, and cybersecurity to pair creative product design with formal engineering discipline.',
    'edu.abactPeriod': 'Sep 2026',
    'edu.abactRole': 'B.A. in New Technologies of Art (DAPL08)',
    'edu.abactOrg': 'Accademia di Belle Arti di Catania (ABACT)',
    'edu.abactDesc':
      'Graduated with an experimental thesis on Generative UI (“Focus OS”), spanning interaction design, 3D hard-surface modeling, and visual direction.',
    'edu.hsPeriod': 'Diploma',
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
    'caps.engLabel': '03 · Engineering & Systems',
    'caps.engItems':
      'HTML5 · CSS / SCSS · JavaScript · TypeScript · Angular · Python · Linux · AWS (EC2, S3, IAM) · Automation · PC & Mobile Hardware',

    // Contact & Footer
    'contact.eyebrow': '03 — Get in Touch',
    'contact.headline': 'Let’s build products people <em>feel</em> and remember.',
    'contact.sub':
      'Open to UX/UI & Product Design roles in ambitious, high-craft teams—always glad to walk through interactive prototypes or discuss product design.',
    'contact.emailLabel': 'Direct Email',
    'contact.copyHint': 'Copy',
    'contact.copyAction': 'Copy address',
    'contact.copied': 'Copied ✓',
    'contact.liveProjectLabel': 'Live Web Build',
    'footer.location': 'Catania, Sicily',
    'footer.colophon': 'Hand-crafted in semantic HTML, CSS & Vanilla JavaScript.',
    'lightbox.close': 'Close'
  },

  it: {
    'a11y.skip': 'Vai al contenuto principale',
    'nav.work': 'Progetti',
    'nav.about': 'Percorso & Filosofia',
    'nav.contact': 'Contatti',

    'hero.kickerLeft': 'UX/UI Designer & Creative Technologist',
    'hero.kickerMid': 'Catania, Italia · Pensato per team product-driven',
    'hero.kickerRight': 'Edizione Portfolio · 2026',
    'hero.headline':
      'Progetto interfacce <em>a misura d’uomo</em> dove sensibilità artistica e <em>rigore ingegneristico</em> si incontrano.',
    'hero.lead':
      'Sono Rosario Spina, UX/UI Designer e Creative Technologist di 22 anni da Catania. Laureato in Nuove Tecnologie dell’Arte all’ABACT, studente di Informatica e operativo in Accenture tra AWS Cloud e GenAI: trasformo sistemi complessi e modelli AI in esperienze tattili e realmente sviluppabili.',
    'hero.ctaWork': 'Esplora i Progetti',
    'hero.ctaPhilosophy': 'Filosofia di Design',
    'hero.floatLeftLabel': 'Design & Craft',
    'hero.floatLeftValue': 'Product UI · Generative UI · 3D',
    'hero.floatLeftSub': 'Laureato ABACT · 22 anni',
    'hero.floatRightLabel': 'Sotto il Cofano',
    'hero.floatRightValue': 'Accenture Cloud & GenAI',
    'hero.floatRightSub': 'Informatica (L-31) · Front-End & Maker',

    'index.focus': 'Tesi · Generative UI',
    'index.accura': 'Climate Tech · Dashboard',
    'index.abby': 'Assistente AI · IxD',
    'index.speak': 'EdTech · Product UI',
    'index.technest': 'Piattaforma Web · Live',

    'work.eyebrow': '01 — Monografie Selezionate',
    'work.heading': 'Sistemi progettati, <em>prototipi interattivi</em>, codice in produzione.',
    'work.desc':
      'Alterna tra case study visivi, prototipi Figma interattivi, codice live e video keynote per esplorare sia il processo UX sia la cura esecutiva.',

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
    'focus.h1': 'Oltre le Griglie Statiche di App',
    'focus.p1':
      'Gli smartphone attuali costringono a navigare cartelle e icone anche per intenzioni quotidiane prevedibili. Focus OS esplora la Generative UI: il sistema compone superfici effimere e contestuali in tempo reale—dalla chiamata persa alla carta fedeltà in cassa fino alla fotocamera—sfruttando il respiro visivo del formato 16:10.',
    'focus.h2': 'Architettura Tattile e “Chiedi a Focus”',
    'focus.p2':
      'Su Figma ho costruito un UI system basato su controlli tattili a tre stati, una lockscreen adattiva che anticipa azioni dirette senza sblocco e il modulo vocale “Chiedi a Focus”, riconoscibile da un anello iridescente misurato che accompagna l’utente senza mai sovrastare i contenuti.',
    'focus.h3': 'Artigianato 3D e Pipeline AI in Locale',
    'focus.p3':
      'Per validare il software come prodotto fisico reale e non come semplici artboard, ho modellato il dispositivo in hard-surface su Blender, curato la regia di camera in stile keynote e generato asset visivi tramite modelli AI eseguiti in locale.',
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
    'accura.role': 'UX/UI Designer & Brand Identity',
    'accura.deliverables': 'Dashboard Mobile UI, Modulo Riassunto AI, Logo & Identità Visiva',
    'accura.h1': 'Rendere Leggibili Dati Ambientali Complessi',
    'accura.p1':
      'Metriche come altezza delle onde, vento, indice UV, umidità e densità di microplastiche (kg/km²) rischiano di risultare opache per l’utente finale. Ho progettato una dashboard mobile-first su Figma che separa la valutazione immediata della balneabilità dalla telemetria dettagliata in widget chiari e armonici.',
    'accura.h2': '“Riassunto AI” e Identità di Brand',
    'accura.p2':
      'Per tradurre i dati dei sensori in consigli naturali, ho progettato il modulo “Riassunto AI” incorniciato da un’aura iridescente dedicata, distinguendo subito la sintesi AI dalle rilevazioni grezze. Ho inoltre curato il logo e il linguaggio visivo della startup.',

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
    'abby.h1': 'Ricerca UX, Design Inclusivo e Ottimizzazione AI',
    'abby.p1':
      'All’interno di un team di 7 persone ho co-curato Art Direction e Interaction Design, seguendo in prima persona l’addestramento del modello su ChatGPT-4o (knowledge base accademica) e il debugging in Python. L’onboarding mette l’inclusività al centro: accesso istituzionale MIUR-AFAM, scelta del pronome e avatar neutro di default.',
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
    'speak.role': 'UX/UI Designer End-to-End',
    'speak.features':
      'Percorsi Personalizzati, AI Coach Voce/Testo, Lezioni Live con Trascrizione Real-Time, Gamification, Speak Route PRO',
    'speak.h1': 'Contesti Reali al Posto di Esercizi Scolastici',
    'speak.p1':
      'Molte app linguistiche intrappolano chi lavora in moduli ripetitivi e astratti. Speak Route riorganizza il percorso attorno a traguardi concreti: preparare un colloquio in inglese, scrivere email chiare e gestire lo small talk nei meeting internazionali.',
    'speak.h2': 'Simulazioni AI, Trascrizione Live e Speak Route PRO',
    'speak.p2':
      'Ho disegnato su Figma un AI Coach vocale e testuale per simulazioni senza imbarazzo, flussi di lezioni live con trascrizione in tempo reale, dinamiche di gamification leggere e la struttura del piano Speak Route PRO.',

    // TechNest
    'technest.discipline': 'Architettura dell’Informazione · HTML & CSS Semantico · Live',
    'technest.subtitle':
      'Piattaforma web educativa creata per spiegare in modo chiaro e visivo il funzionamento dell’hardware PC e dei sistemi operativi ai principianti.',
    'technest.liveLabel': 'Anteprima Live Interattiva',
    'technest.visitShort': 'Apri ↗',
    'technest.h1': 'Dall’Architettura dell’Informazione al Codice Semantico',
    'technest.p1':
      'Capire come funziona un computer non dovrebbe richiedere manuali tecnici inaccessibili. Ho progettato l’intera architettura dell’informazione e scritto il front-end in HTML e CSS semantico, trasformando componenti hardware e sistemi operativi in moduli visivi accessibili, pubblicati live su GitHub Pages.',
    'technest.role': 'Architettura dell’Informazione & Sviluppo Front-End Completo',
    'technest.ctaLive': 'Visita il Sito Live ↗',

    // Side Quests & Print
    'side.eyebrow': 'Side Quests & Stampa',
    'side.heading': 'Sensibilità editoriale anche fuori dallo schermo.',
    'side.printTag': 'Stampa & Griglie Editoriali',
    'side.printTitle': 'Sisal Wincity — Menu Pieghevole',
    'side.printBadge': '5 foto · Ingrandisci',
    'side.printDesc':
      'Un esercizio compatto di progettazione grafica stampata: gerarchia tipografica, griglie editoriali rigorose e adattamento coerente di un’identità di brand esistente.',
    'side.makerTag': 'Mentalità Hardware & Maker',
    'side.makerTitle': 'Riparazione Hardware Smartphone & PC',
    'side.makerDesc':
      'Nel tempo libero diagnostico e riparo smartphone e PC a livello hardware. Aprire e comprendere i dispositivi fisici allena lo stesso istinto che porto nella UX: rispettare i vincoli reali, individuare ogni attrito e progettare soluzioni pulite.',

    // Philosophy
    'about.eyebrow': '02 — Filosofia & Percorso',
    'about.quote':
      '“I prodotti digitali migliori nascono dall’incontro tra <em>sensibilità artistica</em> e <em>rigore ingegneristico</em>.”',
    'about.philTitle': 'Progettare Conoscendo Cosa Succede “Sotto il Cofano”',
    'about.philBody':
      'Non voglio disegnare interfacce solo belle da guardare in una presentazione: progetto esperienze con risonanza emotiva e utilità immediata, trasformando sistemi complessi e modelli AI in strumenti intuitivi e umani. Conoscere codice front-end, cloud, performance e hardware mi permette di proporre soluzioni concrete, veloci e realmente implementabili insieme agli sviluppatori.',
    'about.ambitionTag': 'Il Contesto che Cerco',
    'about.ambitionBody':
      'Do il meglio in contesti fortemente product-driven, ossessionati dalla qualità del dettaglio, dalla velocità di esecuzione e dall’impatto su milioni di utenti—ambienti in cui unire direzione visiva e mentalità tecnica trasforma idee ambiziose in strumenti quotidiani impeccabili.',

    // Experience & Education
    'exp.heading': 'Esperienze',
    'exp.acc1Period': 'Attuale',
    'exp.acc1Role': 'Infra Managed Service Analyst (Apprendistato)',
    'exp.acc1Desc':
      'Opero su infrastrutture Linux/Cloud e flussi di automazione, integrando una solida cultura sistemistica nel mio approccio al prodotto digitale.',
    'exp.acc2Period': 'Tirocinio 6 Mesi',
    'exp.acc2Role': 'Cloud Team & GenAI Garage Intern',
    'exp.acc2Desc':
      'Percorso diviso tra Cloud Team (gestione infrastruttura AWS: EC2, S3, IAM, vulnerability patching) e GenAI Garage (sviluppo front-end sul progetto Consip e integrazione di flussi di AI generativa).',
    'exp.darwinRole': 'Front-End Developer Intern',
    'exp.darwinDesc':
      'Sviluppo di componenti riutilizzabili e interfacce responsive in Angular, TypeScript, HTML e SCSS in ambiente produttivo.',

    'edu.heading': 'Formazione Ibrida',
    'edu.pegasoPeriod': 'In Corso',
    'edu.pegasoRole': 'Laurea in Informatica per le Aziende Digitali (L-31)',
    'edu.pegasoOrg': 'Università Telematica Pegaso · Digital Transformation & Cybersecurity',
    'edu.pegasoDesc':
      'Consolidamento delle basi ingegneristiche, architetture software e cybersecurity a supporto della pratica di product design.',
    'edu.abactPeriod': 'Set 2026',
    'edu.abactRole': 'Laurea in Nuove Tecnologie dell’Arte (DAPL08)',
    'edu.abactOrg': 'Accademia di Belle Arti di Catania (ABACT)',
    'edu.abactDesc':
      'Laureato con una tesi sperimentale sulla Generative UI (“Focus OS”), unendo interaction design, modellazione 3D e direzione visiva.',
    'edu.hsPeriod': 'Diploma',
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
    'caps.engLabel': '03 · Sviluppo & Sistemi',
    'caps.engItems':
      'HTML5 · CSS / SCSS · JavaScript · TypeScript · Angular · Python · Linux · AWS (EC2, S3, IAM) · Automazione · Hardware PC & Mobile',

    // Contact & Footer
    'contact.eyebrow': '03 — Contatti',
    'contact.headline': 'Costruiamo prodotti che le persone <em>sentono</em> e ricordano.',
    'contact.sub':
      'Aperto a opportunità come UX/UI & Product Designer in team ambiziosi e orientati alla qualità—sempre felice di mostrare i prototipi interattivi o confrontarmi sul design di prodotto.',
    'contact.emailLabel': 'Email Diretta',
    'contact.copyHint': 'Copia',
    'contact.copyAction': 'Copia indirizzo',
    'contact.copied': 'Copiata ✓',
    'contact.liveProjectLabel': 'Progetto Web Live',
    'footer.location': 'Catania, Sicilia',
    'footer.colophon': 'Scritto a mano in HTML semantico, CSS e JavaScript puro.',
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
  const container = img.closest('.media-slot, .browser-preview-body, .print-visual');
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
