/**
 * Blog Data Model & Mock Backend Repository
 * Ready for future backend integration (API / CMS / Database)
 */
import { getImageUrl } from './siteData';

export const BLOG_CATEGORIES = [
  'All',
  'Clinical Guides',
  'Elderly Care',
  'Post-Surgery Care',
  'Home ICU',
  'Equipment Guide'
];

export const BLOG_POSTS = [
  {
    id: 'post-1',
    slug: 'patient-attendant-vs-nurse-difference',
    title: 'Patient Attendant vs. Home Nurse: How to Choose the Right Caregiver for Your Loved One',
    subtitle: 'Understand the distinct roles, clinical qualifications, daily tasks, and cost differences between a trained nurse and a general patient caretaker at home.',
    excerpt: 'Confused whether you need a qualified nurse or a patient attendant at home? Here is a complete comparison of clinical duties, daily activities, cost implications, and how to assess what your family member needs.',
    category: 'Clinical Guides',
    featured: true,
    readTime: '7 min read',
    publishDate: 'November 22, 2026',
    updatedDate: 'November 26, 2026',
    coverImage: getImageUrl('mon0', 1200),
    coverImageAlt: 'Trained healthcare nurse reviewing clinical patient care plan at home',
    author: {
      name: 'Dr. Priya Sharma, MD',
      role: 'Clinical Director & Critical Care Specialist',
      avatar: getImageUrl('doc0', 200),
      bio: 'Dr. Priya Sharma has 16+ years of clinical and home healthcare experience across leading Mumbai hospitals. She leads caregiver training and clinical protocols at IMAC At Home.'
    },
    reviewer: {
      name: 'Sister Mary Fernandez, B.Sc. Nursing',
      role: 'Head of Home Nursing Operations',
      verified: true
    },
    keyTakeaways: [
      'Patient Attendants assist with Activities of Daily Living (ADLs) such as bathing, mobility, feeding, and hygiene — they do not perform clinical or invasive procedures.',
      'Home Nurses are registered nursing graduates qualified for IV drips, surgical wound dressings, catheterization, Ryle’s tube feeding, and doctor-prescribed medication.',
      'For stable elderly seniors who need mobility support and companionship, a patient attendant is the most cost-effective and compassionate solution.',
      'Post-surgical patients and tracheostomy or ventilator-dependent individuals strictly require qualified nursing care.',
      'A hybrid model (12h nurse + 12h attendant) is often ideal during transition periods after hospital discharge.'
    ],
    tableOfContents: [
      { id: 'introduction', title: 'Why Choosing the Right Caregiver Matters' },
      { id: 'what-is-patient-attendant', title: 'What Does a Patient Attendant Do?' },
      { id: 'what-is-home-nurse', title: 'What Does a Home Nurse Do?' },
      { id: 'comparison-table', title: 'Detailed Comparison Table: Nurse vs. Attendant' },
      { id: 'decision-checklist', title: '5 Questions to Determine Which You Need' },
      { id: 'cost-and-shifts', title: 'Shifts, Pricing & Replacement Policies' },
      { id: 'conclusion', title: 'Summary & Next Steps' }
    ],
    // Structured Comparison Table
    tableData: {
      caption: 'Comparison Matrix: Home Nurse vs. Patient Care Attendant',
      headers: ['Aspect', 'Patient Attendant (Caretaker)', 'Registered Home Nurse (GNM / B.Sc.)'],
      rows: [
        ['Primary Qualification', 'Certified Caregiver Course / 1+ yr practical geriatric training', 'Nursing Council Registered (GNM, B.Sc. Nursing)'],
        ['Personal Hygiene & Bathing', 'Yes — Bed sponge, shower assistance, oral care', 'Overseen or assisted when clinically relevant'],
        ['Mobility & Wheelchair Transfers', 'Yes — Bed to chair, walking support, fall prevention', 'Yes — Post-operative gait and transfer support'],
        ['Medication Management', 'Oral pill reminders strictly as per timetable', 'Administration of Oral, Subcutaneous & IV medications'],
        ['Injections & IV Drips', 'No — Strictly non-clinical scope', 'Yes — IV fluids, cannula insertion, daily injections'],
        ['Surgical Wound Dressing', 'No — Dressing must not be handled by attendants', 'Yes — Aseptic dressings, suture line checks, stoma care'],
        ['Catheter & Ryle’s Tube', 'Emptying drainage bags; reporting leaks', 'Catheter insertion, flushing, tube replacement & feeding'],
        ['Emergency Recognition', 'Trained to alert family & call IMAC coordinator', 'Immediate vitals triage, CPR, basic life support'],
        ['Typical Daily Cost', 'Cost-effective for long-term daily assistance', 'Clinical rate based on shift duration (12h / 24h)']
      ]
    },
    contentSections: [
      {
        id: 'introduction',
        heading: 'Why Choosing the Right Caregiver Matters',
        paragraphs: [
          'When a family member is discharged from a hospital in Mumbai or Thane, doctors frequently issue instructions like: "Ensure round-the-clock bedside assistance at home." For many families, this triggers immediate anxiety: do you hire a nurse or an attendant? What is the practical difference, and how do you ensure the caregiver is qualified and trustworthy?',
          'Choosing the wrong type of caregiver can either compromise the patient’s clinical safety (if an attendant is asked to manage medical equipment beyond their training) or inflate your household expenses unnecessarily (if a registered nurse is hired simply to assist with routine meals and companionship).',
          'In this guide, we break down the scope of each role, provide an actionable comparison table, and help you determine the safest, most cost-effective arrangement for your patient.'
        ]
      },
      {
        id: 'what-is-patient-attendant',
        heading: 'What Does a Patient Attendant Do?',
        paragraphs: [
          'A Patient Attendant (also commonly known as a bedside caretaker, general duty assistant, or healthcare aide) specializes in Activities of Daily Living (ADLs). Their primary objective is to maintain dignity, comfort, safety, and hygiene for patients who have limited mobility or chronic conditions.',
          'Attendants are compassionate companions who take over demanding physical routines such as morning sponge baths, diaper changes, bed repositioning every two hours to prevent pressure ulcers (bedsores), and preparing senior-friendly meals.'
        ],
        bulletPoints: [
          'Assisting with sponge baths, hair washing, and oral dental hygiene.',
          'Helping patients stand, walk, sit in a wheelchair, or transfer safely without fall risk.',
          'Timely reminders for doctor-prescribed oral medications.',
          'Assisting bedridden patients with bedpan usage, urinal bottles, or adult diapers.',
          'Engaging in active conversation, cognitive companionship, and emotional reassurance.'
        ]
      },
      {
        id: 'what-is-home-nurse',
        heading: 'What Does a Home Nurse Do?',
        paragraphs: [
          'A Home Nurse is a qualified healthcare professional who has completed recognized clinical nursing education (General Nursing and Midwifery — GNM or Bachelor of Science in Nursing — B.Sc. Nursing) and holds a valid registration with the Nursing Council.',
          'Unlike an attendant, a home nurse is legally and clinically authorized to carry out invasive medical tasks, administer intravenous (IV) therapies, operate specialized ICU equipment, and adjust treatment protocols in direct consultation with the treating doctor.'
        ],
        bulletPoints: [
          'Administering intravenous medications, IV saline fluids, and intramuscular injections.',
          'Aseptic cleaning and sterile dressing of surgical incisions, bedsores, and burns.',
          'Insertion, irrigation, and maintenance of urinary Foley catheters.',
          'Ryle’s tube (nasogastric) insertion, feeding, and aspiration prevention.',
          'Continuous monitoring of vitals (Blood Pressure, SpO2, Blood Sugar, Temperature, ECG rhythm).',
          'Tracheostomy care, suctioning, nebulization, and ventilator/BiPAP monitoring.'
        ]
      },
      {
        id: 'decision-checklist',
        heading: '5 Questions to Determine Which You Need',
        paragraphs: [
          'Before booking care across Mumbai, Thane, or Navi Mumbai, review these five diagnostic questions with your treating physician:'
        ],
        checklist: [
          { q: 'Does the patient have surgical incisions, stitches, or an open wound that requires daily sterile dressing?', a: 'If YES: You require a Home Nurse.' },
          { q: 'Is the patient fed via a Ryle’s tube or do they have a tracheostomy cannula?', a: 'If YES: You require an ICU or clinical Home Nurse.' },
          { q: 'Does the patient only need help with bathing, toilet assistance, meals, and mobility?', a: 'If YES: A Patient Attendant is the ideal and cost-effective match.' },
          { q: 'Is the patient in stable condition recovering from an orthopedic surgery (e.g., knee or hip replacement)?', a: 'Recommendation: 1–2 weeks of short nursing visits for wound checks + full-day attendant for walking support.' },
          { q: 'Does the patient have dementia or Alzheimer’s and needs constant watch to prevent wandering?', a: 'Recommendation: A Patient Attendant with geriatric training.' }
        ]
      },
      {
        id: 'cost-and-shifts',
        heading: 'Shifts, Pricing & Replacement Policies',
        paragraphs: [
          'Both nursing and attendant care can be structured around your family’s routine. Common options include 12-hour day shifts (typically 8:00 AM to 8:00 PM), 12-hour night shifts (8:00 PM to 8:00 AM), or 24-hour live-in arrangements.',
          'At IMAC At Home, every caregiver undergoes background identity verification, police clearance, and medical health screening. If a caregiver is not a personal fit for your family or falls ill, your dedicated care coordinator arranges a replacement at no additional charge.'
        ]
      },
      {
        id: 'conclusion',
        heading: 'Summary & Next Steps',
        paragraphs: [
          'Caring for an ailing or elderly family member at home should never feel overwhelming. Understanding whether your patient needs clinical interventions or physical assistance is the foundational first step.',
          'If you are uncertain about the medical requirements, our team offers free bedside clinical assessments across Mumbai, Thane, Navi Mumbai, and Panvel to advise you transparently.'
        ]
      }
    ],
    relatedPostSlugs: [
      'icu-setup-at-home-complete-checklist',
      'preventing-bedsores-elderly-care-guide',
      'medical-equipment-rental-checklist-mumbai'
    ]
  },
  {
    id: 'post-2',
    slug: 'icu-setup-at-home-complete-checklist',
    title: 'ICU Setup at Home in Mumbai: The Essential Equipment, Staffing & Cost Checklist',
    subtitle: 'Everything families need to know before transitioning a critically ill or tracheostomy-dependent patient from a hospital ICU to home care.',
    excerpt: 'A comprehensive medical checklist for home ICU setups. Learn about necessary medical equipment, ICU-trained nursing shifts, emergency escalation protocols, and realistic cost comparisons versus hospital ICU stays.',
    category: 'Home ICU',
    featured: false,
    readTime: '9 min read',
    publishDate: 'November 18, 2026',
    updatedDate: 'November 25, 2026',
    coverImage: getImageUrl('icu1', 1200),
    coverImageAlt: 'ICU setup at home with multi-parameter monitor, oxygen concentrator and ICU bed',
    author: {
      name: 'Dr. Anand Kulkarni, Intensivist',
      role: 'Head of Critical Care Services',
      avatar: getImageUrl('doc1', 200),
      bio: 'Dr. Anand Kulkarni is a senior critical care physician who advises families on safe transitions from hospital ICUs to doctor-supervised home intensive care.'
    },
    reviewer: {
      name: 'Dr. Priya Sharma, MD',
      role: 'Clinical Director',
      verified: true
    },
    keyTakeaways: [
      'Home ICU is only suitable for medically stable patients whose vitals do not require active defibrillation or acute surgical intervention.',
      'A true home ICU consists of 4 pillars: medical-grade equipment, 24×7 ICU-trained nurses, treating physician oversight, and an emergency hospital tie-up.',
      'Costs are typically 60% to 70% lower than private hospital ICU billing, while reducing the risk of hospital-acquired infections (HAI).',
      'Uninterrupted power backup (dual inverters or battery UPS) is non-negotiable for ventilator and oxygen-dependent patients.'
    ],
    tableOfContents: [
      { id: 'when-is-home-icu-suitable', title: 'When Is a Home ICU Medically Suitable?' },
      { id: 'essential-equipment', title: 'Essential Equipment Checklist' },
      { id: 'staffing-and-nursing', title: 'Staffing: What Credentials Are Required?' },
      { id: 'comparison-table', title: 'Cost Comparison: Hospital ICU vs. Home ICU' },
      { id: 'safety-and-escalation', title: 'Emergency Escalation & Ambulance Protocols' }
    ],
    tableData: {
      caption: 'Estimated Cost & Comfort Comparison: Private Hospital ICU vs. Home ICU (Mumbai)',
      headers: ['Parameter', 'Private Hospital ICU (Tier 1/2)', 'IMAC Home ICU Setup'],
      rows: [
        ['Average Daily Cost', '₹35,000 – ₹75,000+ per day', '₹7,500 – ₹14,000 per day (Equipment + 24h Staff)'],
        ['Hospital-Acquired Infection Risk', 'High (Multi-drug resistant pathogens)', 'Significantly lower in sterile private home bedroom'],
        ['Family Presence & Comfort', 'Restricted to 30 mins/day visiting hours', 'Unlimited family presence, emotional reassurance'],
        ['Medical Oversight', 'Resident ICU doctors on floor', 'Dedicated treating doctor tele-rounds + visits'],
        ['Equipment Quality', 'Hospital grade', 'Hospital grade (certified BiPAP, 5-para monitor, suction)'],
        ['Personalized Attention', '1 nurse per 2–3 beds', 'Dedicated 1:1 nurse at the patient’s bedside continuously']
      ]
    },
    contentSections: [
      {
        id: 'when-is-home-icu-suitable',
        heading: 'When Is a Home ICU Medically Suitable?',
        paragraphs: [
          'An ICU setup at home is not a replacement for an acute emergency trauma centre. It is designed for patients who have stabilized in a hospital ICU but require prolonged organ support, continuous respiratory ventilation, tracheostomy management, or end-of-life palliative care.',
          'Typical candidates include patients with severe neurological strokes, advanced ALS/MND, chronic COPD on non-invasive ventilation, or elderly patients recovering from major cardiac or abdominal surgery.'
        ]
      },
      {
        id: 'essential-equipment',
        heading: 'Essential Equipment Checklist',
        paragraphs: [
          'A proper home ICU setup must duplicate critical hospital capabilities. At IMAC At Home, our biomedical team inspects and calibrates every machine before home delivery:'
        ],
        bulletPoints: [
          'Motorized 3-Function / 5-Function ICU Hospital Bed with side railings.',
          'Multi-Parameter Patient Monitor (5-Para) tracking SpO2, NIBP, ECG, Pulse, and Respiratory Rate.',
          'Medical-grade Oxygen Concentrator (5L or 10L continuous flow) with backup oxygen cylinders.',
          'BiPAP or Home Ventilator machine with heated humidifier and appropriate masks/circuits.',
          'Electric High-Vacuum Suction Machine with sterile disposable suction catheters.',
          'Anti-decubitus alternating air mattress with motorized pump to eliminate pressure sores.',
          'Syringe Infusion Pumps for precise micro-dosage administration of critical medications.'
        ]
      },
      {
        id: 'staffing-and-nursing',
        heading: 'Staffing: What Credentials Are Required?',
        paragraphs: [
          'Equipment alone does not save lives — skilled hands do. A home ICU demands two 12-hour shifts of ICU-trained nursing staff with verifiable experience in intubation/tracheostomy care, ABG interpretation, and emergency resuscitation.',
          'Our care coordinators maintain daily communication with the patient’s consulting physician, sending morning and evening vitals logs with digital trends.'
        ]
      },
      {
        id: 'safety-and-escalation',
        heading: 'Emergency Escalation & Ambulance Protocols',
        paragraphs: [
          'Every home ICU patient must have a mapped evacuation route. Before admission, IMAC care managers register the nearest tertiary hospital (within 15–20 minutes drive in Mumbai or Thane) and establish direct access to an Advanced Life Support (ALS) cardiac ambulance.'
        ]
      }
    ],
    relatedPostSlugs: [
      'patient-attendant-vs-nurse-difference',
      'medical-equipment-rental-checklist-mumbai',
      'preventing-bedsores-elderly-care-guide'
    ]
  },
  {
    id: 'post-3',
    slug: 'preventing-bedsores-elderly-care-guide',
    title: 'How to Prevent and Manage Bedsores (Pressure Ulcers) in Bedridden Patients at Home',
    subtitle: 'A clinical protocol on skin integrity, 2-hour repositioning cycles, air mattresses, and nutritional care for bedridden seniors.',
    excerpt: 'Bedsores can develop in as little as 4 hours of unassisted pressure. Learn the essential clinical protocols to detect, prevent, and treat pressure ulcers in bedridden or post-stroke patients at home.',
    category: 'Elderly Care',
    featured: false,
    readTime: '6 min read',
    publishDate: 'November 15, 2026',
    updatedDate: 'November 24, 2026',
    coverImage: getImageUrl('cg3', 1200),
    coverImageAlt: 'Caregiver gently repositioning senior patient to prevent pressure ulcers',
    author: {
      name: 'Sister Mary Fernandez, B.Sc. Nursing',
      role: 'Head of Home Nursing Operations',
      avatar: getImageUrl('n4', 200),
      bio: 'Sister Mary Fernandez has over 20 years of clinical ward and home nursing leadership, specializing in tissue viability, geriatric care, and aseptic wound healing.'
    },
    reviewer: {
      name: 'Dr. Priya Sharma, MD',
      role: 'Clinical Director',
      verified: true
    },
    keyTakeaways: [
      'Pressure ulcers occur when continuous pressure compresses capillary blood vessels over bony prominences (sacrum, heels, elbows, hips).',
      'The gold standard of prevention is strict 2-hour lateral repositioning (left tilt, back, right tilt).',
      'An alternating pressure air mattress reduces peak skin interface pressure by up to 60%.',
      'Adequate dietary protein (1.2–1.5g per kg body weight) and zinc are essential for tissue regeneration.',
      'Never massage reddened skin areas — friction damages already compromised micro-vessels.'
    ],
    tableOfContents: [
      { id: 'what-causes-bedsores', title: 'What Causes Bedsores?' },
      { id: 'stages-of-bedsores', title: 'The 4 Stages of Pressure Ulcers' },
      { id: 'comparison-table', title: 'Bedsore Staging & Treatment Guide' },
      { id: 'prevention-protocol', title: 'The 5-Step Prevention Protocol' },
      { id: 'when-to-call-nurse', title: 'When to Call a Wound Care Nurse' }
    ],
    tableData: {
      caption: 'Clinical Staging and Treatment Requirements for Pressure Sores',
      headers: ['Stage', 'Visual Symptoms', 'Skin Depth', 'Required Care Action'],
      rows: [
        ['Stage 1', 'Non-blanchable redness; warm or firm to touch', 'Intact skin; epidermal distress', 'Offload pressure immediately; apply barrier cream; 2h turns'],
        ['Stage 2', 'Shallow open sore or serum-filled blister', 'Partial thickness skin loss (dermis)', 'Sterile hydrocolloid dressing; strict moisture management'],
        ['Stage 3', 'Deep crater; visible subcutaneous fat tissue', 'Full thickness tissue loss', 'Doctor consultation, hydrogel/foam dressing, wound debridement'],
        ['Stage 4', 'Extensive crater exposing muscle, tendon, or bone', 'Full thickness with tissue necrosis', 'Emergency surgical care; daily specialized nurse dressings']
      ]
    },
    contentSections: [
      {
        id: 'what-causes-bedsores',
        heading: 'What Causes Bedsores?',
        paragraphs: [
          'Bedsores (also termed pressure ulcers or decubitus ulcers) are localized damage to the skin and underlying soft tissue. They occur primarily over bony prominences when sustained pressure cuts off capillary blood circulation.',
          'In bedridden patients, the most vulnerable spots are the sacrum (tailbone), heels, ankles, elbows, and back of the head. Without circulation, cells begin dying in as few as 2 to 4 hours.'
        ]
      },
      {
        id: 'stages-of-bedsores',
        heading: 'The 4 Stages of Pressure Ulcers',
        paragraphs: [
          'Catching bedsores early makes the difference between a simple cream application and months of complex wound dressings. Doctors categorize pressure sores across four progressive stages.'
        ]
      },
      {
        id: 'prevention-protocol',
        heading: 'The 5-Step Prevention Protocol',
        paragraphs: [
          'Our caregivers and nurses follow a strict 5-pillar prevention strategy:'
        ],
        bulletPoints: [
          'The 2-Hour Turn Clock: Reposition the patient every 2 hours using pillows between knees and behind back.',
          'Alternating Air Mattress: Keep a motorized pressure relief mattress running 24×7 beneath the bedsheet.',
          'Keep Skin Clean & Dry: Change diapers immediately upon soiling; clean skin with pH-balanced foam and dry gently.',
          'Barrier Creams: Apply zinc oxide or dimethicone barrier creams over the sacral area to resist moisture breakdown.',
          'High-Protein Nutrition: Ensure eggs, paneer, lentils, or protein supplements as approved by the doctor.'
        ]
      },
      {
        id: 'when-to-call-nurse',
        heading: 'When to Call a Wound Care Nurse',
        paragraphs: [
          'If the skin breaks, blisters, exudes foul-smelling fluid, or turns black/yellow, stop treating it with household remedies. Contact a qualified wound dressing nurse immediately to prevent septic infection.'
        ]
      }
    ],
    relatedPostSlugs: [
      'patient-attendant-vs-nurse-difference',
      'icu-setup-at-home-complete-checklist',
      'medical-equipment-rental-checklist-mumbai'
    ]
  },
  {
    id: 'post-4',
    slug: 'medical-equipment-rental-checklist-mumbai',
    title: 'Renting Medical Equipment at Home in Mumbai: Beds, Oxygen & BiPAP Checklist',
    subtitle: 'A practical consumer guide to security deposits, sanitation standards, delivery speeds, and technical demonstrations.',
    excerpt: 'Need a hospital bed, oxygen concentrator, or BiPAP machine on rent? Avoid costly mistakes with this checklist covering medical hygiene, testing procedures, refundable deposits, and monthly rental economics.',
    category: 'Equipment Guide',
    featured: false,
    readTime: '6 min read',
    publishDate: 'November 10, 2026',
    updatedDate: 'November 22, 2026',
    coverImage: getImageUrl('bed1', 1200),
    coverImageAlt: 'Hospital bed and medical equipment delivered at home for patient rehabilitation',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Head of Biomedical Operations',
      avatar: getImageUrl('mn0', 200),
      bio: 'Rohan leads medical device procurement, calibration, and home logistics at IMAC At Home across Mumbai Metropolitan Region.'
    },
    reviewer: {
      name: 'Dr. Priya Sharma, MD',
      role: 'Clinical Director',
      verified: true
    },
    keyTakeaways: [
      'Renting medical equipment is generally 75% more cost-effective than buying for recoveries lasting under 6 months.',
      'Always verify that the equipment provider sterilizes devices between rentals and provides freshly sealed patient consumables (tubing, filters, masks).',
      'BiPAP and CPAP machines require an exact pressure prescription from your pulmonologist before delivery.',
      'Ensure the technician performs a physical hands-on demonstration for family members at the time of installation.'
    ],
    tableOfContents: [
      { id: 'buy-vs-rent', title: 'Should You Buy or Rent Medical Equipment?' },
      { id: 'essential-checklist', title: 'Checklist Before Accepting Equipment Delivery' },
      { id: 'comparison-table', title: 'Rental Rates & Deposit Guide (Mumbai)' },
      { id: 'maintenance-and-support', title: 'Maintenance, Breakdown & Support Protocol' }
    ],
    tableData: {
      caption: 'Representative Medical Equipment Rental & Security Deposit Benchmark (Mumbai)',
      headers: ['Equipment Type', 'Suitability', 'Rental Tenure', 'Included Support'],
      rows: [
        ['Electric 3-Function Hospital Bed', 'Post-surgery recovery, back/leg elevation, bedbound care', 'Monthly', 'Free mattress, side rails, installation & demo'],
        ['Oxygen Concentrator (5L / 10L)', 'COPD, lung fibrosis, low SpO2 recovery', 'Weekly / Monthly', 'Sterile humidifier bottle, nasal cannula, 24×7 backup'],
        ['Auto-BiPAP / CPAP Machine', 'Sleep apnea, respiratory distress, hypercapnia', 'Monthly', 'Heated tubing, mask fitting demo, data card report'],
        ['Suction Machine (Electric)', 'Tracheostomy airway clearance, saliva aspiration', 'Monthly', 'Disposable suction tubing, overflow valve bottle'],
        ['Foldable Wheelchair (Commode / Normal)', 'Mobility support, outpatient hospital visits', 'Monthly', 'Calibrated brakes, removable footrests']
      ]
    },
    contentSections: [
      {
        id: 'buy-vs-rent',
        heading: 'Should You Buy or Rent Medical Equipment?',
        paragraphs: [
          'When faced with a sudden hospitalization or post-discharge plan, families are often urged to purchase hospital beds or oxygen machines. In 80% of situations, renting is far more practical.',
          'Post-operative recoveries typically last between 3 to 12 weeks. Once the patient regains independent mobility, purchased hospital beds become heavy white elephants that clutter Mumbai apartments and are difficult to resell.'
        ]
      },
      {
        id: 'essential-checklist',
        heading: 'Checklist Before Accepting Equipment Delivery',
        paragraphs: [
          'Before signing the delivery challan in Mumbai, Thane, or Navi Mumbai, ensure the technician demonstrates the following:'
        ],
        bulletPoints: [
          'Check Electrical Safety: Test motor controls on hospital beds (head up, foot up, height adjustment) smoothly with weight.',
          'Verify Oxygen Purity: Ensure the oxygen concentrator reading shows 93% ± 3% purity on an analyzer.',
          'Inspect Hygiene: Ensure no visible stains, rust, or odor. The unit must have undergone medical sterilization.',
          'Fresh Consumables: Masks, tubing, and filters must be unsealed directly in front of the family.',
          'Emergency Hotline: Note down the 24×7 biomedical replacement helpline.'
        ]
      },
      {
        id: 'maintenance-and-support',
        heading: 'Maintenance, Breakdown & Support Protocol',
        paragraphs: [
          'At IMAC At Home, if any machine experiences a technical glitch or alarms, our local dispatch units across Thane, Andheri, and Navi Mumbai carry replacement devices with rapid response times.'
        ]
      }
    ],
    relatedPostSlugs: [
      'patient-attendant-vs-nurse-difference',
      'icu-setup-at-home-complete-checklist',
      'preventing-bedsores-elderly-care-guide'
    ]
  }
];

/**
 * Repository Helper Functions (API / Backend Simulation)
 */
export async function getBlogPosts({ category = 'All', search = '' } = {}) {
  let posts = [...BLOG_POSTS];
  if (category && category !== 'All') {
    posts = posts.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    const q = search.toLowerCase();
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
  return posts;
}

export async function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug) || null;
}

export async function getRelatedPosts(currentSlug, limit = 3) {
  const current = BLOG_POSTS.find((p) => p.slug === currentSlug);
  if (!current) return BLOG_POSTS.slice(0, limit);

  // Match by relatedPostSlugs or fallback to same category
  const matches = BLOG_POSTS.filter(
    (p) => p.slug !== currentSlug && (current.relatedPostSlugs?.includes(p.slug) || p.category === current.category)
  );

  return matches.slice(0, limit);
}
