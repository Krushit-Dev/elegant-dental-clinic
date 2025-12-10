import { ServiceDetail } from './types';

export const SERVICE_CATEGORIES = [
  {
    title: "General Dentistry",
    services: [
      { label: "Routine Dental Checkup", slug: "routine-dental-checkup" },
      { label: "Scaling", slug: "scaling" },
      { label: "Polishing", slug: "polishing" },
      { label: "Dental Prophylaxis", slug: "dental-prophylaxis" },
      { label: "Fluoride Application", slug: "fluoride-application" },
      { label: "Tooth Filling - Temporary", slug: "tooth-filling-temporary" },
      { label: "Tooth Filling - Permanent", slug: "tooth-filling-permanent" },
      { label: "Dental Inlay", slug: "dental-inlay" },
      { label: "Dental Onlay", slug: "dental-onlay" },
      { label: "Root Canal Treatment", slug: "root-canal-treatment" },
      { label: "Crowns", slug: "crowns" },
      { label: "Aesthetic Crowns", slug: "aesthetic-crowns" },
      { label: "Post and Core", slug: "post-and-core" },
      { label: "Tooth Extraction", slug: "tooth-extraction" }
    ]
  },
  {
    title: "Cosmetic & Restorative",
    services: [
      { label: "Tooth Whitening", slug: "tooth-whitening" },
      { label: "Veneer - Smile Design", slug: "veneer-smile-design" },
      { label: "Tooth Jewellery", slug: "tooth-jewellery" },
      { label: "Closing Midline Diastema", slug: "closing-midline-diastema" },
      { label: "Gold Crowns", slug: "gold-crowns" },
      { label: "Snap On Smile", slug: "snap-on-smile" },
      { label: "Bridges", slug: "bridges" },
      { label: "Removable Partial Denture", slug: "removable-partial-denture" },
      { label: "Flexible Denture", slug: "flexible-denture" },
      { label: "Complete Denture", slug: "complete-denture" }
    ]
  },
  {
    title: "Specialised & Pediatric",
    services: [
      { label: "Orthodontist Specialist Consultation", slug: "orthodontist-consultation" },
      { label: "Braces and Orthodontic Review", slug: "braces-orthodontic-review" },
      { label: "Retainers - Removable", slug: "retainers-removable" },
      { label: "Retainers - Fixed", slug: "retainers-fixed" },
      { label: "Sports Guard", slug: "sports-guard" },
      { label: "Night Guard", slug: "night-guard" },
      { label: "Pediatric Dentist Consultation", slug: "pediatric-consultation" },
      { label: "Pediatric Dental Prophylaxis", slug: "pediatric-dental-prophylaxis" },
      { label: "Pit and Fissure Sealant", slug: "pit-and-fissure-sealant" },
      { label: "Pediatric Restoration", slug: "pediatric-restoration" },
      { label: "Pediatric Root Canal", slug: "pediatric-root-canal" },
      { label: "Stainless Steel Crown", slug: "stainless-steel-crown" },
      { label: "Space Maintainer", slug: "space-maintainer" }
    ]
  }
];

const DEFAULT_FAQ = [
  { question: "Does this procedure hurt?", answer: "We use modern anesthesia and gentle techniques to ensure your comfort throughout the procedure." },
  { question: "How long does the appointment take?", answer: "Most appointments range from 30 to 60 minutes, depending on the complexity of the case." },
  { question: "Is this covered by insurance?", answer: "Many insurance plans cover this procedure. We can help you check your benefits at our front desk." }
];

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  // --- GENERAL DENTISTRY ---
  "routine-dental-checkup": {
    slug: "routine-dental-checkup",
    title: "Routine Dental Checkup",
    subtitle: "Prevention is better than cure.",
    category: "General Dentistry",
    heroImage: "/images/service-images/REGULAR-DENTAL-CHECKUPS.jpg",
    description: "A comprehensive examination of your teeth, gums, and mouth to detect any issues early. Regular checkups are the foundation of good oral health.",
    whoNeedsIt: ["Everyone (recommended every 6 months)", "Patients with existing dental work", "Those experiencing mild sensitivity"],
    procedureSteps: [
      { title: "Examination", description: "Visual inspection of teeth and gums." },
      { title: "X-Rays", description: "If necessary, digital X-rays to check bone health and between teeth." },
      { title: "Consultation", description: "Discussion of findings and treatment planning." }
    ],
    benefits: ["Early detection of decay", "Gum disease prevention", "Oral cancer screening", "Peace of mind"],
    aftercare: ["Continue brushing twice daily", "Floss daily", "Book next appointment in 6 months"],
    faqs: DEFAULT_FAQ
  },
  "scaling": {
    slug: "scaling",
    title: "Dental Scaling",
    subtitle: "Remove plaque and calculus for healthy gums.",
    category: "General Dentistry",
    heroImage: "/images/service-images/dental-scaling.jpg",
    description: "Scaling is a treatment done to remove built-up plaque, calculus (tartar), and other deposits on teeth and gums. It cleans places that are difficult for you to reach with a toothbrush.",
    whoNeedsIt: ["Bleeding gums", "Visible tartar buildup", "Bad breath", "Anyone who hasn't had a cleaning in 6 months"],
    procedureSteps: [
      { title: "Assessment", description: "Checking gum health and pocket depths." },
      { title: "Ultrasonic Scaling", description: "Using vibration and water to loosen tartar." },
      { title: "Manual Scaling", description: "Fine removal of remaining deposits with hand instruments." }
    ],
    benefits: ["Stops gum bleeding", "Prevents gum disease (Gingivitis)", "Freshens breath", "Protects tooth roots"],
    aftercare: ["Gums might be slightly tender for a day", "Use a soft toothbrush", "Rinse with warm salt water if needed"],
    faqs: DEFAULT_FAQ
  },
  "polishing": {
    slug: "polishing",
    title: "Teeth Polishing",
    subtitle: "A smooth finish for a brighter smile.",
    category: "General Dentistry",
    heroImage: "/images/service-images/Teeth-polishing.jpg",
    description: "Once scaling is done, we polish your teeth to create a smooth surface that prevents further buildup of plaque. This treatment freshens breath and provides a glossy look.",
    whoNeedsIt: ["Following a scaling procedure", "Patients with surface stains from coffee or tea"],
    procedureSteps: [
      { title: "Paste Application", description: "A special prophylactic paste is applied." },
      { title: "Buffing", description: "A rotating rubber cup gently buffs the tooth surfaces." },
      { title: "Rinsing", description: "Washing away all grit and debris." }
    ],
    benefits: ["Removes surface stains", "Smooths teeth making it harder for plaque to stick", "Glossy appearance", "Fresh feeling"],
    aftercare: ["Avoid staining foods/drinks for 1 hour", "Regular brushing"],
    faqs: DEFAULT_FAQ
  },
  "dental-prophylaxis": {
    slug: "dental-prophylaxis",
    title: "Dental Prophylaxis",
    subtitle: "Complete preventive care for your oral health.",
    category: "General Dentistry",
    heroImage: "/images/Dental-Prophylaxis.png",
    description: "Prophylaxis comes from the Greek word meaning 'to prevent beforehand'. It is a thorough cleaning procedure (Scaling + Polishing) to prevent disease and damage to teeth and gums.",
    whoNeedsIt: ["All adults and children", "Patients wishing to prevent cavities and gum disease"],
    procedureSteps: [
      { title: "Scaling", description: "Removal of hardened plaque and tartar." },
      { title: "Polishing", description: "Smoothing the tooth surface." },
      { title: "Fluoride (Optional)", description: "Application of strengthening varnish." }
    ],
    benefits: ["Comprehensive clean", "Disease prevention", "Brighter smile", "Better breath"],
    aftercare: ["Maintain oral hygiene routine", "Regular visits"],
    faqs: DEFAULT_FAQ
  },
  "fluoride-application": {
    slug: "fluoride-application",
    title: "Fluoride Varnish",
    subtitle: "Strengthen your enamel and prevent cavities.",
    category: "General Dentistry",
    heroImage: "https://picsum.photos/id/999/1200/600",
    description: "Fluoride is a mineral found in food and water. We apply a concentrated protective layer of fluoride varnish to restore minerals to the tooth surface and prevent decay.",
    whoNeedsIt: ["Children with developing teeth", "Adults prone to cavities", "Patients with sensitive teeth"],
    procedureSteps: [
      { title: "Drying", description: "Teeth are dried with gauze or air." },
      { title: "Application", description: "Fluoride gel or foam is painted onto the teeth." },
      { title: "Setting", description: "Allowed to sit for a short period to absorb." }
    ],
    benefits: ["Strengthens enamel", "Reverses early decay", "Reduces sensitivity", "Quick and painless"],
    aftercare: ["Do not eat or drink for 30 minutes", "Do not brush until the next morning (for varnish)"],
    faqs: DEFAULT_FAQ
  },
  "tooth-filling-temporary": {
    slug: "tooth-filling-temporary",
    title: "Temporary Fillings",
    subtitle: "Interim protection for your tooth.",
    category: "General Dentistry",
    heroImage: "/images/service-images/Temporary-Dental-Filling.jpg",
    description: "A temporary filling is made of softer material and is used when sufficient time is not available for a permanent restoration, or to evaluate a tooth before final treatment.",
    whoNeedsIt: ["Emergency pain relief", "Between root canal appointments", "While waiting for a lab-made restoration"],
    procedureSteps: [
      { title: "Decay Removal", description: "Removing active decay." },
      { title: "Placement", description: "Placing the soft temporary material." },
      { title: "Shaping", description: "Ensuring bite is comfortable." }
    ],
    benefits: ["Protects the nerve", "Seals out bacteria", "Quick to place", "Easy to remove later"],
    aftercare: ["Avoid chewing on that side", "Sticky foods may pull it out", "Return for permanent filling as scheduled"],
    faqs: DEFAULT_FAQ
  },
  "tooth-filling-permanent": {
    slug: "tooth-filling-permanent",
    title: "Permanent Restoration (Filling)",
    subtitle: "Restore form and function to decayed teeth.",
    category: "General Dentistry",
    heroImage: "https://picsum.photos/id/511/1200/600",
    description: "A permanent filling is used to fill and seal a cavity, preventing further decay. We use composite (white), amalgam (silver), or porcelain materials.",
    whoNeedsIt: ["Cavities/Dental Caries", "Chipped teeth", "Replacing old, worn fillings"],
    procedureSteps: [
      { title: "Preparation", description: "Drilling to remove decayed tooth structure." },
      { title: "Cleaning", description: "Cavity is cleaned and dried." },
      { title: "Filling", description: "Material is layered and cured (hardened) with light." },
      { title: "Polishing", description: "Shaped to fit your bite and polished smooth." }
    ],
    benefits: ["Stops decay progression", "Restores chewing function", "Aesthetically pleasing (composites)", "Long-lasting"],
    aftercare: ["Sensitivity to cold is normal for a few days", "Chew carefully until numbness wears off"],
    faqs: DEFAULT_FAQ,
    beforeAfterImage: {
      before: "https://picsum.photos/id/338/400/300",
      after: "https://picsum.photos/id/342/400/300",
      label: "Composite Filling"
    }
  },
  "dental-inlay": {
    slug: "dental-inlay",
    title: "Dental Inlay",
    subtitle: "Custom-made restoration for larger cavities.",
    category: "General Dentistry",
    heroImage: "https://picsum.photos/id/65/1200/600",
    description: "An inlay is a custom-made indirect restoration used to fill cavities. It fits inside the cusps (bumps) of the tooth and is made in a laboratory for superior strength.",
    whoNeedsIt: ["Teeth with decay too large for a filling but not enough for a crown", "Fractured teeth"],
    procedureSteps: [
      { title: "Preparation", description: "Decay is removed and tooth impression is taken." },
      { title: "Lab Fabrication", description: "Inlay is crafted from porcelain or resin in the lab." },
      { title: "Bonding", description: "Inlay is cemented permanently into the tooth." }
    ],
    benefits: ["Stronger than regular fillings", "Preserves natural tooth structure", "Highly aesthetic"],
    aftercare: ["Standard oral hygiene", "Avoid chewing ice or hard candy"],
    faqs: DEFAULT_FAQ
  },
  "dental-onlay": {
    slug: "dental-onlay",
    title: "Dental Onlay",
    subtitle: "Partial crown for extensive damage.",
    category: "General Dentistry",
    heroImage: "https://picsum.photos/id/9/1200/600",
    description: "An onlay covers the cusps of the tooth, including the biting surface. It is often called a 'partial crown' and is used when the damage is significant but the tooth structure remains intact.",
    whoNeedsIt: ["Broken cusps", "Large decay affecting biting surface"],
    procedureSteps: [
      { title: "Impression", description: "After cleaning the tooth, a mold is taken." },
      { title: "Temporary", description: "A temporary cover is placed while the lab works." },
      { title: "Cementation", description: "The custom onlay is bonded to the tooth." }
    ],
    benefits: ["Conservative alternative to crowns", "Extremely durable", "Natural appearance"],
    aftercare: ["Brush and floss regularly", "Regular checkups"],
    faqs: DEFAULT_FAQ
  },
  "root-canal-treatment": {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    subtitle: "Save your natural tooth from extraction.",
    category: "General Dentistry",
    heroImage: "https://picsum.photos/id/627/1200/600",
    description: "When decay reaches the inner pulp (nerve), it causes infection and pain. Root canal treatment removes the infected tissue, cleans the canals, and seals them, saving the tooth.",
    whoNeedsIt: ["Severe toothache", "Sensitivity to hot/cold", "Swelling or abscess", "Deep decay reaching the nerve"],
    procedureSteps: [
      { title: "Access", description: "Opening made in the tooth to reach the pulp." },
      { title: "Cleaning", description: "Infected tissue removed and canals shaped with files." },
      { title: "Filling", description: "Canals filled with gutta-percha material." },
      { title: "Restoration", description: "Sealed with a filling, often followed by a crown." }
    ],
    benefits: ["Relieves pain immediately", "Saves the natural tooth", "Prevents spread of infection", "Restores biting force"],
    aftercare: ["Avoid chewing on the tooth until crown is placed", "Good oral hygiene"],
    faqs: DEFAULT_FAQ
  },
  "crowns": {
    slug: "crowns",
    title: "Dental Crowns",
    subtitle: "A protective cap for damaged teeth.",
    category: "General Dentistry",
    heroImage: "https://picsum.photos/id/55/1200/600",
    description: "A crown is a custom fitting cap that replaces lost tooth structure. It covers the entire visible portion of the tooth, providing strength and improved appearance.",
    whoNeedsIt: ["After root canal treatment", "Broken or fractured teeth", "Large fillings that are failing", "Cosmetic enhancement"],
    procedureSteps: [
      { title: "Reshaping", description: "Tooth is filed down to make room for the crown." },
      { title: "Impression", description: "Mold taken for the lab." },
      { title: "Fitting", description: "Crown is checked for fit and bite, then cemented." }
    ],
    benefits: ["Protects weak teeth", "Restores broken teeth", "Improves appearance", "Long-term solution"],
    aftercare: ["Treat it like a natural tooth", "Floss carefully around the margin"],
    faqs: DEFAULT_FAQ
  },
  "aesthetic-crowns": {
    slug: "aesthetic-crowns",
    title: "Aesthetic Crowns (Zirconia/E-max)",
    subtitle: "Metal-free, natural-looking restoration.",
    category: "General Dentistry",
    heroImage: "https://picsum.photos/id/65/1200/600",
    description: "Aesthetic crowns are made of high-strength ceramic materials like Zirconia or E-max. They have no metal core, allowing light to pass through like a natural tooth.",
    whoNeedsIt: ["Front teeth restorations", "Patients with metal allergies", "Those desiring the most natural look"],
    procedureSteps: [
      { title: "Preparation", description: "Tooth prepared conservatively." },
      { title: "Shade Matching", description: "Precise color matching to adjacent teeth." },
      { title: "Bonding", description: "Specialized bonding for translucency." }
    ],
    benefits: ["Superior aesthetics", "No dark line at gum level", "Biocompatible", "High strength"],
    aftercare: ["Regular brushing and flossing", "Avoid using teeth as tools"],
    faqs: DEFAULT_FAQ
  },
  "post-and-core": {
    slug: "post-and-core",
    title: "Post and Core",
    subtitle: "Rebuilding the foundation of a tooth.",
    category: "General Dentistry",
    heroImage: "https://picsum.photos/id/98/1200/600",
    description: "When a tooth is severely broken down or has had a root canal, there may not be enough structure to hold a crown. A post is inserted into the root canal to anchor a core build-up.",
    whoNeedsIt: ["Teeth with little structure left after root canal", "Fractured teeth at gum line"],
    procedureSteps: [
      { title: "Post Space", description: "Removing some gutta-percha from root canal." },
      { title: "Insertion", description: "Cementing a fiber or metal post." },
      { title: "Core Build-up", description: "Building composite material around the post to hold a crown." }
    ],
    benefits: ["Allows retention of a crown", "Reinforces the tooth structure", "Saves severely damaged teeth"],
    aftercare: ["Proceed to crown preparation soon after"],
    faqs: DEFAULT_FAQ
  },
  "tooth-extraction": {
    slug: "tooth-extraction",
    title: "Tooth Extraction",
    subtitle: "Safe and gentle removal when necessary.",
    category: "General Dentistry",
    heroImage: "https://picsum.photos/id/21/1200/600",
    description: "While we aim to save teeth, sometimes extraction is necessary due to severe damage, infection, or crowding. We prioritize your comfort during removal.",
    whoNeedsIt: ["Severe decay non-restorable", "Advanced gum disease", "Impacted wisdom teeth", "Orthodontic reasons"],
    procedureSteps: [
      { title: "Anesthesia", description: "Numbing the area completely." },
      { title: "Loosening", description: "Gently rocking the tooth." },
      { title: "Removal", description: "Lifting the tooth out." }
    ],
    benefits: ["Eliminates pain/infection", "Prevents spread of decay", "Prepares for replacement options"],
    aftercare: ["Bite on gauze to stop bleeding", "No straw usage for 24 hours", "Soft diet"],
    faqs: DEFAULT_FAQ
  },
  
  // --- COSMETIC & RESTORATIVE ---
  "tooth-whitening": {
    slug: "tooth-whitening",
    title: "Tooth Whitening",
    subtitle: "Brighten your smile safely and effectively.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/338/1200/600",
    description: "Professional teeth whitening removes internal and external stains to lighten the color of your teeth. We offer safe, effective treatments that minimize sensitivity.",
    whoNeedsIt: ["Yellow or stained teeth", "Before a big event (wedding, etc.)", "Desire for a younger look"],
    procedureSteps: [
      { title: "Protection", description: "Gums are covered with a protective barrier." },
      { title: "Application", description: "Whitening gel applied to teeth." },
      { title: "Activation", description: "Light activation (if used) accelerates the process." }
    ],
    benefits: ["Immediate results", "Boosts confidence", "Safe under professional supervision"],
    aftercare: ["Avoid colored foods (coffee, wine, curry) for 48 hours", "Use sensitivity toothpaste if needed"],
    faqs: DEFAULT_FAQ,
    beforeAfterImage: {
      before: "https://picsum.photos/id/433/400/300",
      after: "https://picsum.photos/id/64/400/300",
      label: "Professional Whitening"
    }
  },
  "veneer-smile-design": {
    slug: "veneer-smile-design",
    title: "Veneers (Smile Design)",
    subtitle: "A complete smile transformation.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/65/1200/600",
    description: "Veneers are thin shells of porcelain bonded to the front of your teeth. They can change the color, shape, size, or length of your teeth for a Hollywood smile.",
    whoNeedsIt: ["Discolored teeth", "Chipped or worn teeth", "Misaligned or uneven teeth", "Gaps between teeth"],
    procedureSteps: [
      { title: "Design", description: "Digital smile design planning." },
      { title: "Prep", description: "Minimal removal of enamel." },
      { title: "Bonding", description: "Permanent placement of custom veneers." }
    ],
    benefits: ["Stain resistant", "Natural appearance", "Corrects multiple issues at once"],
    aftercare: ["Avoid biting hard objects", "Regular checkups"],
    faqs: DEFAULT_FAQ,
    beforeAfterImage: {
      before: "https://picsum.photos/id/338/400/300",
      after: "https://picsum.photos/id/342/400/300",
      label: "Porcelain Veneers"
    }
  },
  "tooth-jewellery": {
    slug: "tooth-jewellery",
    title: "Tooth Jewellery",
    subtitle: "Add a sparkle to your smile.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/342/1200/600",
    description: "A small crystal or gold jewel is bonded to the surface of your tooth. It is a non-invasive procedure that requires no drilling and causes no damage to the tooth.",
    whoNeedsIt: ["Anyone wanting a unique style statement"],
    procedureSteps: [
      { title: "Cleaning", description: "Surface is cleaned and etched." },
      { title: "Bonding", description: "Jewel is bonded with flowable composite." },
      { title: "Curing", description: "Light cured to secure it in place." }
    ],
    benefits: ["Reversible", "No drilling", "Painless", "Stylish"],
    aftercare: ["Maintain normal hygiene", "Can be removed by dentist anytime"],
    faqs: DEFAULT_FAQ
  },
  "closing-midline-diastema": {
    slug: "closing-midline-diastema",
    title: "Closing Midline Diastema",
    subtitle: "Close the gap between your front teeth.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/1011/1200/600",
    description: "A midline diastema is a gap between the two upper front teeth. We can close this space using composite bonding (instant) or veneers/crowns.",
    whoNeedsIt: ["Patients self-conscious about the gap", "Speech issues caused by the gap"],
    procedureSteps: [
      { title: "Selection", description: "Choosing the right shade of composite." },
      { title: "Sculpting", description: "Building up the sides of the teeth to close the space." },
      { title: "Polishing", description: "Smoothing for a natural transition." }
    ],
    benefits: ["Instant result (with bonding)", "Non-invasive", "Improves smile aesthetics"],
    aftercare: ["Floss carefully", "Avoid biting hard items with front teeth"],
    faqs: DEFAULT_FAQ,
    beforeAfterImage: {
      before: "https://picsum.photos/id/1011/400/300",
      after: "https://picsum.photos/id/1025/400/300",
      label: "Diastema Closure"
    }
  },
  "gold-crowns": {
    slug: "gold-crowns",
    title: "Gold Crowns",
    subtitle: "Classic durability and biocompatibility.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/201/1200/600",
    description: "Gold crowns are incredibly durable and require less tooth removal than other types. They are biocompatible and gentle on opposing teeth.",
    whoNeedsIt: ["Back teeth where bite force is heavy", "Patients who grind teeth", "Style preference"],
    procedureSteps: [
      { title: "Prep", description: "Minimal tooth reduction." },
      { title: "Impression", description: "Cast sent to lab." },
      { title: "Cementation", description: "Gold crown fitted and polished." }
    ],
    benefits: ["Longest lasting material", "Does not fracture", "Gentle on other teeth"],
    aftercare: ["Standard hygiene"],
    faqs: DEFAULT_FAQ
  },
  "snap-on-smile": {
    slug: "snap-on-smile",
    title: "Snap-On Smile",
    subtitle: "An instant, reversible smile makeover.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/349/1200/600",
    description: "Snap-On Smile is a patented, easy, and painless way to obtain a beautiful smile. It is removable and fits over your own teeth to give you a natural looking smile.",
    whoNeedsIt: ["Events/Weddings", "Patients not ready for permanent veneers", "Missing teeth (temporary solution)"],
    procedureSteps: [
      { title: "Impression", description: "No drilling, just an impression." },
      { title: "Fitting", description: "Return to snap in your new smile." }
    ],
    benefits: ["Affordable", "Reversible", "No shots or drilling"],
    aftercare: ["Remove to clean", "Can eat and drink with it in"],
    faqs: DEFAULT_FAQ
  },
  "bridges": {
    slug: "bridges",
    title: "Dental Bridges",
    subtitle: "Bridge the gap created by missing teeth.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/1062/1200/600",
    description: "A bridge consists of two crowns on either side of a gap with a false tooth (pontic) in between. It is cemented in place and is not removable.",
    whoNeedsIt: ["One or more missing teeth", "Good bone support not available for implants"],
    procedureSteps: [
      { title: "Preparation", description: "Abutment teeth are prepared for crowns." },
      { title: "Fabrication", description: "Bridge is made in the lab." },
      { title: "Cementation", description: "Bridge is permanently fixed." }
    ],
    benefits: ["Restores smile", "Restores ability to chew", "Prevents remaining teeth from drifting"],
    aftercare: ["Use superfloss or bridge needle to clean underneath", "Regular hygiene"],
    faqs: DEFAULT_FAQ,
    beforeAfterImage: {
      before: "https://picsum.photos/id/1062/400/300",
      after: "https://picsum.photos/id/1025/400/300",
      label: "Ceramic Bridge"
    }
  },
  "removable-partial-denture": {
    slug: "removable-partial-denture",
    title: "Removable Partial Denture",
    subtitle: "Replace missing teeth affordably.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/511/1200/600",
    description: "A removable partial denture replaces a missing tooth without altering neighboring teeth. It usually has clasps that grip onto natural teeth for support.",
    whoNeedsIt: ["Multiple missing teeth", "Budget-friendly option"],
    procedureSteps: [
      { title: "Impression", description: "Mold of jaws taken." },
      { title: "Try-in", description: "Checking fit and appearance." },
      { title: "Delivery", description: "Final adjustments." }
    ],
    benefits: ["Restores function", "Economical", "Non-invasive"],
    aftercare: ["Remove at night", "Clean daily with denture brush"],
    faqs: DEFAULT_FAQ
  },
  "flexible-denture": {
    slug: "flexible-denture",
    title: "Flexible Denture",
    subtitle: "Comfortable and aesthetic replacement.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/883/1200/600",
    description: "Made from a flexible thermoplastic material, these dentures have no metal clasps and adapt to the shape of your gums for better comfort and aesthetics.",
    whoNeedsIt: ["Allergic to acrylic or metal", "Desire for hidden clasps"],
    procedureSteps: [
      { title: "Impression", description: "Precision mold." },
      { title: "Fabrication", description: "Injection molded flexible base." },
      { title: "Insertion", description: "Ease of insertion due to flexibility." }
    ],
    benefits: ["Virtually invisible", "Lightweight", "Unbreakable"],
    aftercare: ["Soak in denture cleaner", "Remove at night"],
    faqs: DEFAULT_FAQ
  },
  "complete-denture": {
    slug: "complete-denture",
    title: "Complete Denture",
    subtitle: "Full replacement for all teeth.",
    category: "Cosmetic & Restorative",
    heroImage: "https://picsum.photos/id/338/1200/600",
    description: "Full dentures consist of upper and/or lower sets to replace all teeth. They rely on suction or adhesive to stay in place on the gums.",
    whoNeedsIt: ["Edentulous patients (no teeth)", "Patients removing all failing teeth"],
    procedureSteps: [
      { title: "Impressions", description: "Multiple molds for accuracy." },
      { title: "Bite Registration", description: "Measuring jaw relationship." },
      { title: "Try-in", description: "Testing teeth set in wax." },
      { title: "Final Delivery", description: "Fitting the finished denture." }
    ],
    benefits: ["Restores facial profile", "Allows eating", "Improves speech"],
    aftercare: ["Clean daily", "Remove while sleeping to rest gums"],
    faqs: DEFAULT_FAQ,
    beforeAfterImage: {
      before: "https://picsum.photos/id/55/400/300",
      after: "https://picsum.photos/id/1011/400/300",
      label: "Full Dentures"
    }
  },

  // --- SPECIALISED & PEDIATRIC ---
  "orthodontist-consultation": {
    slug: "orthodontist-consultation",
    title: "Orthodontic Consultation",
    subtitle: "Planning your path to straight teeth.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/511/1200/600",
    description: "A specialist assessment of your bite and tooth alignment. We discuss options like braces or clear aligners to correct malocclusion.",
    whoNeedsIt: ["Crowded teeth", "Overbite/Underbite", "Spacing", "Jaw pain"],
    procedureSteps: [
      { title: "Records", description: "Photos and X-rays." },
      { title: "Analysis", description: "Measuring space and angles." },
      { title: "Plan", description: "Timeline and cost discussion." }
    ],
    benefits: ["Clear understanding of issues", "Customized plan"],
    aftercare: ["Follow up appointments"],
    faqs: DEFAULT_FAQ
  },
  "braces-orthodontic-review": {
    slug: "braces-orthodontic-review",
    title: "Braces & Orthodontic Review",
    subtitle: "Monitoring your progress.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/349/1200/600",
    description: "Regular adjustments and reviews are crucial during orthodontic treatment to ensure teeth are moving correctly and safely.",
    whoNeedsIt: ["Patients currently in treatment"],
    procedureSteps: [
      { title: "Check", description: "Ensuring hygiene and bracket stability." },
      { title: "Adjust", description: "Changing wires or elastics." }
    ],
    benefits: ["Keeps treatment on track", "Prevents delays"],
    aftercare: ["Wax for poking wires", "Thorough cleaning"],
    faqs: DEFAULT_FAQ
  },
  "retainers-removable": {
    slug: "retainers-removable",
    title: "Removable Retainers",
    subtitle: "Keep your new smile straight.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/1011/1200/600",
    description: "Custom-made clear or wire appliances worn after braces to prevent teeth from shifting back to their original position.",
    whoNeedsIt: ["Post-orthodontic patients"],
    procedureSteps: [
      { title: "Impression", description: "Mold of straight teeth." },
      { title: "Fabrication", description: "Lab creates the retainer." }
    ],
    benefits: ["Maintains results", "Removable for eating/cleaning"],
    aftercare: ["Wear as directed (usually nightly)", "Clean with cool water"],
    faqs: DEFAULT_FAQ
  },
  "retainers-fixed": {
    slug: "retainers-fixed",
    title: "Fixed Retainers",
    subtitle: "Invisible, permanent retention.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/201/1200/600",
    description: "A thin wire bonded to the back of the front teeth. It is invisible and works 24/7 to keep teeth aligned.",
    whoNeedsIt: ["Post-orthodontic patients requiring permanent stability"],
    procedureSteps: [
      { title: "Bonding", description: "Wire adhered to tongue-side of teeth." }
    ],
    benefits: ["Forget it's there", "Cannot be lost", "Constant retention"],
    aftercare: ["Floss threaders needed to clean", "Regular checks"],
    faqs: DEFAULT_FAQ
  },
  "sports-guard": {
    slug: "sports-guard",
    title: "Sports Guard",
    subtitle: "Protect your teeth during play.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/9/1200/600",
    description: "A custom-fitted mouthguard worn during contact sports to prevent broken teeth, lip injuries, and reduce concussion risk.",
    whoNeedsIt: ["Athletes (Football, Boxing, Basketball, etc.)"],
    procedureSteps: [
      { title: "Impression", description: "Mold of upper teeth." },
      { title: "Fabrication", description: "Thick, shock-absorbing material formed." }
    ],
    benefits: ["Superior fit to boil-and-bite", "Better breathing", "Maximum protection"],
    aftercare: ["Rinse after use", "Store in case"],
    faqs: DEFAULT_FAQ
  },
  "night-guard": {
    slug: "night-guard",
    title: "Night Guard",
    subtitle: "Stop grinding and jaw pain.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/65/1200/600",
    description: "An appliance worn while sleeping to protect teeth from clenching and grinding (bruxism).",
    whoNeedsIt: ["Bruxism (Grinding)", "TMJ pain", "Worn down teeth"],
    procedureSteps: [
      { title: "Impression", description: "Custom mold." },
      { title: "Fit", description: "Hard/Soft laminate tailored to bite." }
    ],
    benefits: ["Prevents tooth wear", "Reduces jaw muscle pain", "Protects porcelain crowns"],
    aftercare: ["Clean daily", "Bring to checkups"],
    faqs: DEFAULT_FAQ
  },
  "pediatric-consultation": {
    slug: "pediatric-consultation",
    title: "Pediatric Consultation",
    subtitle: "Friendly care for little smiles.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/1066/1200/600",
    description: "We are family-oriented dentists serving the dental requirements of kids. We ensure a comfortable environment to build a positive relationship with dentistry.",
    whoNeedsIt: ["Children from age 1 onwards"],
    procedureSteps: [
      { title: "Meet & Greet", description: "Making the child comfortable." },
      { title: "Count Teeth", description: "Fun examination." },
      { title: "Education", description: "Teaching brushing to parents/kids." }
    ],
    benefits: ["Early detection", "Anxiety reduction", "Habit breaking (thumb sucking)"],
    aftercare: ["Positive reinforcement"],
    faqs: DEFAULT_FAQ
  },
  "pediatric-dental-prophylaxis": {
    slug: "pediatric-dental-prophylaxis",
    title: "Pediatric Prophylaxis",
    subtitle: "Cleaning for kids.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/1066/1200/600",
    description: "Gentle cleaning to remove plaque and stains from children's teeth, followed by fluoride to strengthen them.",
    whoNeedsIt: ["All children every 6 months"],
    procedureSteps: [
      { title: "Brushing", description: "Professional rotary brush." },
      { title: "Flossing", description: "Cleaning between teeth." }
    ],
    benefits: ["Prevents cavities", "Reinforces hygiene habits"],
    aftercare: ["Continue home brushing"],
    faqs: DEFAULT_FAQ
  },
  "pit-and-fissure-sealant": {
    slug: "pit-and-fissure-sealant",
    title: "Pit and Fissure Sealant",
    subtitle: "A shield against cavities.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/511/1200/600",
    description: "A thin protective coating applied to the chewing surfaces of back teeth (molars) to seal deep grooves where food gets stuck.",
    whoNeedsIt: ["Children with deep grooves in molars", "Newly erupted permanent teeth"],
    procedureSteps: [
      { title: "Clean", description: "Tooth surface cleaned." },
      { title: "Seal", description: "Liquid sealant painted on." },
      { title: "Cure", description: "Hardened with light." }
    ],
    benefits: ["Prevents food trapping", "Reduces decay risk by 80%", "Painless", "No drilling"],
    aftercare: ["Eat normally immediately"],
    faqs: DEFAULT_FAQ
  },
  "pediatric-restoration": {
    slug: "pediatric-restoration",
    title: "Pediatric Restoration",
    subtitle: "Fixing baby teeth.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/201/1200/600",
    description: "Filling cavities in baby teeth is crucial to hold space for adult teeth and prevent pain or infection.",
    whoNeedsIt: ["Cavities in primary teeth"],
    procedureSteps: [
      { title: "Comfort", description: "Gentle numbing if needed." },
      { title: "Remove Decay", description: "Cleaning the cavity." },
      { title: "Fill", description: "Placing white or colored filling." }
    ],
    benefits: ["Stops pain", "Keeps tooth until natural loss"],
    aftercare: ["Watch out for numbness"],
    faqs: DEFAULT_FAQ
  },
  "pediatric-root-canal": {
    slug: "pediatric-root-canal",
    title: "Pediatric Root Canal (Pulpotomy)",
    subtitle: "Saving the baby tooth.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/627/1200/600",
    description: "When decay reaches the nerve of a baby tooth, we remove the infected part of the pulp to save the tooth and avoid extraction.",
    whoNeedsIt: ["Deep decay in baby molars", "Tooth pain in children"],
    procedureSteps: [
      { title: "Removal", description: "Removing infected top nerve." },
      { title: "Medication", description: "Placing soothing medicine." },
      { title: "Cap", description: "Usually covered with a stainless steel crown." }
    ],
    benefits: ["Pain relief", "Maintains space for adult tooth"],
    aftercare: ["Soft diet for a day"],
    faqs: DEFAULT_FAQ
  },
  "stainless-steel-crown": {
    slug: "stainless-steel-crown",
    title: "Stainless Steel Crowns",
    subtitle: "Helmet for a baby tooth.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/98/1200/600",
    description: "Prefabricated metal crowns used to cover extensively decayed or pulpotomized baby molars. They are extremely durable.",
    whoNeedsIt: ["After baby root canal", "Large cavities where fillings fail"],
    procedureSteps: [
      { title: "Prep", description: "Minor trimming of tooth." },
      { title: "Fit", description: "Selecting the right size cap." },
      { title: "Cement", description: "Glued in place." }
    ],
    benefits: ["Protects tooth until it falls out naturally", "Very strong"],
    aftercare: ["Avoid very sticky candy"],
    faqs: DEFAULT_FAQ
  },
  "space-maintainer": {
    slug: "space-maintainer",
    title: "Space Maintainer",
    subtitle: "Saving room for adult teeth.",
    category: "Specialised & Pediatric",
    heroImage: "https://picsum.photos/id/65/1200/600",
    description: "If a baby tooth is lost too early, a space maintainer holds the gap open so the adult tooth can erupt correctly later, preventing crowding.",
    whoNeedsIt: ["Early loss of baby molar due to decay/trauma"],
    procedureSteps: [
      { title: "Band", description: "Ring placed on neighbor tooth." },
      { title: "Loop", description: "Wire loop rests against other tooth to hold space." }
    ],
    benefits: ["Prevents orthodontic problems", "Passive treatment"],
    aftercare: ["Keep clean", "Avoid sticky foods pulling on wire"],
    faqs: DEFAULT_FAQ
  }
};