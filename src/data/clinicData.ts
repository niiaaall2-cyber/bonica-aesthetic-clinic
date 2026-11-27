export type ProtocolCategory = 'All' | 'Structural' | 'Regenerative' | 'Laser & Light';

export interface SkinScanZone {
  id: string;
  label: string;
  finding: string;
  protocolName: string;
  metric: string;
  boxClass: string;
}

export interface ProtocolItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: Exclude<ProtocolCategory, 'All'>;
  duration: string;
  downtime: string;
  longevity: string;
  depthLabel: string;
  depthPercent: number;
  priceFrom: string;
  summary: string;
  clinicalNotes: string;
  indications: string[];
  image: string;
  imageFocus: string;
}

export interface PhilosophyPillar {
  id: string;
  index: string;
  title: string;
  tag: string;
  description: string;
  metricLabel: string;
  metricValue: string;
}

export interface ProofConcern {
  id: string;
  tab: string;
  headline: string;
  stat: string;
  statLabel: string;
  protocolId: string;
  protocolLabel: string;
  description: string;
  timeline: string;
}

export interface CaseStudy {
  id: string;
  patientLabel: string;
  protocolUsed: string;
  timeline: {
    phase: string;
    heading: string;
    detail: string;
  }[];
  quote: string;
  measuredOutcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SCAN_ZONES: SkinScanZone[] = [
  {
    id: 'forehead',
    label: 'Forehead Texture',
    finding: 'Micro-relief & sun clarity',
    protocolName: 'Dual-Wavelength Glass Laser',
    metric: '−62% pigment index',
    boxClass: 'top-[19%] left-[44%] w-[92px] h-[68px]',
  },
  {
    id: 'periorbital',
    label: 'Fine Lines',
    finding: 'Orbital dermis elasticity',
    protocolName: 'Periorbital Quiet Brightening',
    metric: '+34% dermal density',
    boxClass: 'top-[37%] left-[53%] w-[98px] h-[74px]',
  },
  {
    id: 'cheek',
    label: 'Dermal Hydration',
    finding: 'Malar contour & barrier',
    protocolName: 'Sculptural Biostimulation',
    metric: '96.4% natural motion',
    boxClass: 'top-[54%] left-[35%] w-[96px] h-[76px]',
  },
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    id: 'mapping',
    index: '01',
    title: '3D Diagnostic Mapping',
    tag: 'Innovative',
    description:
      'Every treatment begins with multi-spectral VISIA imaging and dynamic muscle mapping—measuring bone support, pore architecture, and vascularity down to 0.1 mm.',
    metricLabel: 'Resolution',
    metricValue: '0.1 mm Dermal Scan',
  },
  {
    id: 'microdose',
    index: '02',
    title: 'Micro-Dose Precision',
    tag: 'Revolutionary',
    description:
      'Instead of heavy volume or frozen expressions, our physicians place micro-aliquots of bio-integrative matrices across deep structural planes to keep your smile natural.',
    metricLabel: 'Expression',
    metricValue: '96.4% Natural Motion',
  },
  {
    id: 'longevity',
    index: '03',
    title: 'Cellular Regeneration',
    tag: 'Empowering',
    description:
      'Polynucleotides, exosomes, and dual-wavelength lasers stimulate endogenous Type I & III collagen over 12-week cycles so skin builds its own resilience.',
    metricLabel: 'Collagen Gain',
    metricValue: '+41% Barrier Density',
  },
];

export const PROOF_CONCERNS: ProofConcern[] = [
  {
    id: 'laxity',
    tab: 'Jawline & Lift',
    headline: 'Ultrasound-guided lifting without surgical downtime.',
    stat: '2.1 mm',
    statLabel: 'Average submental & brow vector elevation at Week 12',
    protocolId: 'micro-ultrasound-lift',
    protocolLabel: 'PR-04 · Real-Time Ultrasound Lift',
    description:
      'High-resolution ultrasound lets our physicians visualize the exact 4.5 mm SMAS collagen layer in real time—tightening structural support without disturbing natural facial fat pads.',
    timeline: '75 min single visit · Zero social downtime',
  },
  {
    id: 'clarity',
    tab: 'Glass Skin & Pores',
    headline: 'Dual-wavelength optical clarity calibrated to your pigment.',
    stat: '−62%',
    statLabel: 'Measured reduction in subsurface UV pigment & pore roughness',
    protocolId: 'glass-laser-architecture',
    protocolLabel: 'PR-02 · Dual-Wavelength Glass Laser',
    description:
      'Simultaneous 1927nm Thulium and 1550nm Erbium wavelengths clear sun damage and refine pore texture while sparing the outer barrier for rapid 48-hour recovery.',
    timeline: '45 min suite session · 48 hr light bronzing',
  },
  {
    id: 'undereye',
    tab: 'Under-Eye Fatigue',
    headline: 'Brightening delicate periorbital skin without filler puffiness.',
    stat: '+34%',
    statLabel: 'Increase in under-eye dermal thickness after two sessions',
    protocolId: 'periorbital-brightening',
    protocolLabel: 'PR-05 · Periorbital Quiet Brightening',
    description:
      'Non-hygroscopic polynucleotides and amino-acid complexes thicken translucent tear-trough skin and calm vascular shadowing without water retention.',
    timeline: '40 min session · 24 hr subtle recovery',
  },
  {
    id: 'barrier',
    tab: 'Cellular Glow',
    headline: 'Endogenous collagen & barrier restoration from within.',
    stat: '96.4%',
    statLabel: 'Patient-reported luminosity & barrier comfort at Day 28',
    protocolId: 'polynucleotide-meso',
    protocolLabel: 'PR-03 · Polynucleotide & Exosome Infusion',
    description:
      'Purified DNA fractions and biomimetic growth factors calm micro-inflammation, restore lipid cohesion, and prepare skin ahead of seasonal or editorial milestones.',
    timeline: '50 min session · 12–24 hr glow recovery',
  },
];

export const PROTOCOLS: ProtocolItem[] = [
  {
    id: 'sculptural-biostimulation',
    code: 'PR-01',
    name: 'Sculptural Biostimulation',
    subtitle: 'Calcium Hydroxylapatite & Deep Plane Vectors',
    category: 'Structural',
    duration: '60 MIN',
    downtime: '24–48 HRS',
    longevity: '14–18 MOS',
    depthLabel: 'Sub-dermal & Supraperiosteal',
    depthPercent: 82,
    priceFrom: 'CHF 980',
    summary:
      'Vector-guided biostimulatory scaffolding that restores mid-face architecture and mandibular crispness while recruiting your own fibroblast collagen network.',
    clinicalNotes:
      'Administered via micro-cannula under topical cryo-analgesia. Progressively firms over 8 weeks with zero exaggerated volume.',
    indications: ['Jawline definition', 'Mid-face support', 'Tissue firmness'],
    image: '/images/hero-portrait.jpg',
    imageFocus: '50% 25%',
  },
  {
    id: 'glass-laser-architecture',
    code: 'PR-02',
    name: 'Dual-Wavelength Glass Laser',
    subtitle: '1927nm Thulium + 1550nm Erbium Resurfacing',
    category: 'Laser & Light',
    duration: '45 MIN',
    downtime: '48 HRS',
    longevity: '9–12 MOS',
    depthLabel: 'Epidermal–Papillary Junction',
    depthPercent: 48,
    priceFrom: 'CHF 760',
    summary:
      'Non-ablative fractional light calibrated simultaneously for solar pigment clearance and pore refinement, leaving skin luminous without raw downtime.',
    clinicalNotes:
      'Paired post-laser with chilled peptide mist and 830nm LED photobiomodulation to halve post-treatment redness.',
    indications: ['Sun pigment', 'Pore texture', 'Early photoaging'],
    image: '/images/clinic-interior.jpg',
    imageFocus: '35% 50%',
  },
  {
    id: 'polynucleotide-meso',
    code: 'PR-03',
    name: 'Polynucleotide & Exosome Infusion',
    subtitle: 'Cellular Bio-Revitalization Protocol',
    category: 'Regenerative',
    duration: '50 MIN',
    downtime: '12–24 HRS',
    longevity: '6–9 MOS',
    depthLabel: 'Reticular Dermis',
    depthPercent: 62,
    priceFrom: 'CHF 690',
    summary:
      'Purified DNA fractions and biomimetic growth-factor vesicles micro-channeled into stressed tissue to repair barrier lipids and awaken clarity.',
    clinicalNotes:
      'Ideal ahead of major milestones or as a seasonal cellular reset. Safe across Fitzpatrick skin types I–VI.',
    indications: ['Dehydration', 'Barrier redness', 'Neck fragility'],
    image: '/images/hero-portrait.jpg',
    imageFocus: '50% 45%',
  },
  {
    id: 'micro-ultrasound-lift',
    code: 'PR-04',
    name: 'Real-Time Ultrasound Lift',
    subtitle: 'Visualized SMAS & Platysma Tightening',
    category: 'Structural',
    duration: '75 MIN',
    downtime: 'ZERO DOWNTIME',
    longevity: '16–24 MOS',
    depthLabel: 'SMAS Fibromuscular Plane (4.5 mm)',
    depthPercent: 94,
    priceFrom: 'CHF 1,450',
    summary:
      'Live ultrasound imaging allows our physicians to target exact SMAS collagen fibers at 4.5 mm and 3.0 mm without disturbing facial fullness.',
    clinicalNotes:
      'Real-time depth verification prevents unwanted slimming while cleanly lifting brow tail and submental contour.',
    indications: ['Submental contour', 'Lateral brow lift', 'Lower-third laxity'],
    image: '/images/clinic-interior.jpg',
    imageFocus: '68% 55%',
  },
  {
    id: 'periorbital-brightening',
    code: 'PR-05',
    name: 'Periorbital Quiet Brightening',
    subtitle: 'Tear-Trough Biorevitalization & Vascular Toning',
    category: 'Regenerative',
    duration: '40 MIN',
    downtime: '24 HRS',
    longevity: '9–12 MOS',
    depthLabel: 'Orbicularis & Dermis',
    depthPercent: 56,
    priceFrom: 'CHF 580',
    summary:
      'Non-hygroscopic amino-acid and polynucleotide therapy engineered specifically for thin under-eye skin—brightening shadows without puffiness.',
    clinicalNotes:
      'Avoids dense hyaluronic filler under the eye, eliminating late-stage fluid retention.',
    indications: ['Tear-trough shadow', 'Vascular circles', 'Fine eye lines'],
    image: '/images/founder-portrait.jpg',
    imageFocus: '50% 24%',
  },
  {
    id: 'barrier-enzyme-peel',
    code: 'PR-06',
    name: 'Bespoke Barrier Chemical Architecture',
    subtitle: 'Lactic, Mandelic & Tranexamic Micro-Peel',
    category: 'Laser & Light',
    duration: '40 MIN',
    downtime: 'ZERO PEELING',
    longevity: '3–4 MOS',
    depthLabel: 'Stratum Corneum & Epidermis',
    depthPercent: 32,
    priceFrom: 'CHF 390',
    summary:
      'Custom-compounded acid ratios buffered to your skin pH, paired with lymphatic sculptural drainage for immediate glass-like clarity.',
    clinicalNotes:
      'Zero visible flaking. Safe year-round when paired with broad-spectrum mineral SPF.',
    indications: ['Pre-event radiance', 'Congested pores', 'Sensitive skin'],
    image: '/images/clinic-interior.jpg',
    imageFocus: '15% 60%',
  },
];

export const ATELIER_STEPS = [
  {
    step: '01',
    title: '3D Skin Cartography',
    detail:
      'A 25-minute VISIA scan capturing subsurface UV pigment, vascularity, pore density, and facial balance before any recommendation.',
  },
  {
    step: '02',
    title: 'Private Suite Execution',
    detail:
      'Performed personally by a board-certified physician inside acoustically isolated suites with HEPA-14 filtration and staggered arrivals.',
  },
  {
    step: '03',
    title: '14-Day Barrier Follow-Up',
    detail:
      'Complimentary two-week comparative scan and personalized home formulation calibration to lock in cellular gains.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-01',
    patientLabel: 'C. M., 36 · Architect',
    protocolUsed: 'PR-01 Sculptural Biostimulation + PR-02 Glass Laser',
    measuredOutcome: '+38% cheek elasticity · −62% solar pigment',
    quote:
      'Colleagues asked whether I had returned from a month in the mountains. No one suspected a clinic visit—my skin simply looked rested, bright, and unmistakably mine.',
    timeline: [
      {
        phase: 'WEEK 00',
        heading: 'Baseline Scan',
        detail: 'Mapped mid-face ligament shift and diffuse sun pigment without prescribing traditional filler.',
      },
      {
        phase: 'WEEK 04',
        heading: 'Cellular Awakening',
        detail: 'Pigment lifted evenly; early fibroblast activity tightened lower-cheek transition.',
      },
      {
        phase: 'WEEK 12',
        heading: 'Structural Peak',
        detail: 'Type I collagen matured with crisp jawline contour and translucent glass-skin finish.',
      },
    ],
  },
  {
    id: 'case-02',
    patientLabel: 'S. V., 44 · Art Historian',
    protocolUsed: 'PR-04 Ultrasound Lift + PR-05 Periorbital Brightening',
    measuredOutcome: '2.1 mm submental lift · 94% less morning eye fatigue',
    quote:
      'Dr. Bonica advised against what I initially requested and walked me through my 3D scan instead. That honesty and precision is why I trust this clinic completely.',
    timeline: [
      {
        phase: 'WEEK 00',
        heading: 'Ultrasound Calibration',
        detail: 'Visualized 4.5 mm SMAS depth to target lower-third laxity while keeping natural cheek fullness.',
      },
      {
        phase: 'WEEK 06',
        heading: 'Periorbital Density',
        detail: 'Completed second polynucleotide eye session; dermal thickness visibly softened dark shadowing.',
      },
      {
        phase: 'WEEK 14',
        heading: 'Natural Harmony',
        detail: 'Clean neck-jaw profile angle with completely preserved, expressive movement.',
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What happens during my initial 3D skin consultation?',
    answer:
      'Your 45-minute visit begins with multi-spectral VISIA skin imaging and dynamic facial assessment. Dr. Bonica or a senior aesthetic dermatologist walks you through subsurface hydration, pigment, and structural planes before building a phased roadmap—with zero pressure to treat the same day.',
  },
  {
    id: 'faq-2',
    question: 'Do you use traditional dermal fillers or biostimulators?',
    answer:
      'We favor regenerative biostimulation, real-time ultrasound tightening, and polynucleotides so your skin rebuilds its own collagen. When hyaluronic acid is indicated for bone-level support, we use micro-aliquots in deep structural planes to prevent migration or heaviness.',
  },
  {
    id: 'faq-3',
    question: 'How much downtime and privacy should I expect?',
    answer:
      'Appointments are staggered with private suites and discreet rear exit access so you never cross paths with other guests. Most regenerative and laser sessions involve 0 to 48 hours of mild warmth or subtle bronzing rather than overt social downtime.',
  },
  {
    id: 'faq-4',
    question: 'Is the consultation fee applied toward treatment?',
    answer:
      'Yes. The CHF 180 diagnostic assessment—including full 3D skin mapping and custom medical skincare guidance—is credited in full toward any protocol scheduled within 60 days.',
  },
];
