/* =========================================================
   SITE CONTENT (The Little Brass Book) — edit this file to update designers, Journal
   posts and newsletter issues. No coding knowledge needed:
   copy an existing entry, paste it below, and change the text.

   PHOTOS: add  photo: "images/your-file.jpg"  to any designer,
   portfolio item or post. Without a photo, a warm color block
   with initials is shown instead.

   COMPATIBILITY PROFILE (used by the match quiz) for each designer:
     involvement:   "hands-on" | "guided" | "hands-off"
     communication: "frequent" | "milestones" | "detailed"
     decisions:     "decisive" | "explorer"
     vibe:          "calm" | "creative" | "warm" | "efficient"
   WORK MODES: workModes lists "in-person", "virtual" and/or "travel".
   PROFESSIONAL DETAILS for each member:
     profession:   one of NSD.options.professions (see the California note there)
     licenseNo:    state license number (architects, landscape architects; optional for others)
     fees:         how they charge, in plain words
     phases:       the steps they handle, in order
     permitCities: cities where they have recently taken plans through permits
     consultants:  engineers and consultants they coordinate
   PROMPTS: three short get-to-know-me answers ("My ideal client…",
   "You'll know we click if…") shown on the profile, like a dating app.
   PORTFOLIO items also have room, style and beforeAfter (true/false);
   they appear on the Inspiration page. For a real before/after, add
   photo: "images/after.jpg" and before: "images/before.jpg".

   ALL DESIGNERS BELOW ARE PLACEHOLDERS — replace with members.
   ========================================================= */

window.NSD = window.NSD || {};

/* While this is true, every page shows a small "sample content" notice.
   Set it to false once the placeholder designers, quotes and posts
   below are replaced with real members. */
NSD.sampleContent = true;

/* Home page hero photo. Leave empty for the starry night sky, or set to a
   soft, low-light interior photo, e.g. "images/hero.jpg". Text stays readable:
   a dark wash is laid over the left side automatically. */
NSD.heroPhoto = "images/hero.jpg";

/* Filter options. Keep these words identical to the ones used
   in each designer's lists below so filters and the quiz work. */
NSD.options = {
  regions: ["San Francisco", "Peninsula", "South Bay", "East Bay", "Marin", "Wine Country", "Sacramento & Tahoe", "Monterey & Santa Cruz"],
  /* Choice shown in the quiz, directory and project form for projects beyond the
     8 regions. It matches members who work virtually or travel (see workModes). */
  outsideRegion: "Outside Northern California",
  /* How a member works with clients:
     "in-person" = meets on site locally, "virtual" = video calls / e-design,
     "travel" = will fly or drive out for projects beyond their regions. */
  workModes: { "in-person": "In person", "virtual": "Virtual design", "travel": "Travels for projects" },
  styles: ["Modern", "Warm Minimal", "Transitional", "Traditional", "Coastal", "Eclectic", "Mediterranean", "Modern Farmhouse"],
  projects: ["Full Remodel", "New Build", "Addition or ADU", "Plans & Permits", "Kitchen & Bath", "Furnishing & Styling", "Multi-Unit & Development", "Model Homes & Staging"],
  specialties: ["Interior Design", "Kitchen & Bath Design", "Architecture", "Architecture + Interiors", "Building Design & Permits", "Building Design + Interiors", "Landscape Design", "Staging & Styling"],
  /* Services a member offers. "Building Design & Plans" means they draw floor plans,
     elevations and permit sets. It is shown as "Architecture" ONLY when the member's
     profession is "Licensed Architect"; everyone else shows as "Building design & plans".
     A member with BOTH "Building Design & Plans" and "Interior Design" shows as
     "Plans + interiors, one studio". */
  services: ["Interior Design", "Building Design & Plans", "Permits & Plan Check", "Kitchen & Bath Design", "Landscape Design", "Staging & Styling"],
  /* Profession / license. IMPORTANT (California law): only a member licensed by the
     California Architects Board may be listed as "Licensed Architect", or use the words
     architect / architecture / architectural in their title, studio name or services.
     Unlicensed members who draw plans are "Building Designer". Same rule for
     "Landscape Architect" (licensed by the Landscape Architects Technical Committee). */
  professions: ["Licensed Architect", "Building Designer", "Interior Designer", "Kitchen & Bath Designer", "Landscape Architect", "Landscape Designer", "Stager"],
  /* Where the project is in the process (asked in the quiz and project form). */
  stages: [
    { id: "idea", label: "Just an idea", sub: "Exploring what's possible on my property" },
    { id: "need-plans", label: "Ready for plans", sub: "I know roughly what I want and need it designed and drawn" },
    { id: "have-plans", label: "I have plans", sub: "I need permits, revisions or interiors to go with them" },
    { id: "building", label: "Permitted or building", sub: "Construction is starting soon or already underway" }
  ],
  clients: ["Homeowners", "Builders", "Developers"],
  rooms: ["Whole Home", "Kitchen", "Bathroom", "Living Room", "Bedroom", "Office & Library", "Outdoor", "Multifamily"],
  budgets: [
    { id: 1, label: "Under $100k" },
    { id: 2, label: "$100k – $250k" },
    { id: 3, label: "$250k – $500k" },
    { id: 4, label: "$500k+" }
  ]
};

NSD.designers = [
  {
    id: "andie-anderson",
    services: ["Interior Design"],
    involvement: ["guided","hands-on"],
    communication: ["milestones","frequent"],
    decisions: ["decisive"],
    vibe: "calm",
    name: "Andie Anderson",
    studio: "Anderson & Fern Interiors",
    specialty: "Interior Design",
    profession: "Interior Designer",
    fees: "Flat fee by phase, plus purchasing",
    phases: ["Concept & space planning", "Design development", "Selections & procurement", "Installation & styling"],
    featured: true,
    city: "Mill Valley",
    regions: ["Marin", "San Francisco", "Wine Country"],
    workModes: ["in-person", "virtual", "travel"],
    styles: ["Warm Minimal", "Coastal", "Modern"],
    projects: ["Full Remodel", "New Build", "Furnishing & Styling"],
    clients: ["Homeowners", "Builders"],
    minBudget: 2,
    years: 14,
    responds: "Within 24 hours",
    tagline: "Calm, light-filled homes rooted in natural materials.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Wants a home that feels like a deep breath, and trusts me to edit." },
      { q: "You'll know we click if…", a: "You'd rather have one perfect linen sofa than three trendy ones." },
      { q: "A detail I never skip…", a: "Walking the house at golden hour before we choose a single paint color." }
    ],
    bio: "Andie designs serene, livable homes that feel tied to their landscape — limewashed walls, white oak, linen and stone. She partners closely with Marin builders from early framing through final styling, and is known for keeping complex remodels calm and on schedule.",
    website: "https://example.com",
    instagram: "@andersonandfern",
    photo: "images/designers/andie-anderson.jpg",
    ph: "linear-gradient(160deg,#DFD4CA,#AF997D)",
    portfolio: [
      { title: "Tiburon Hillside Remodel", room: "Living Room", style: "Warm Minimal", beforeAfter: true, photo: "images/projects/tiburon-hillside-remodel-after.jpg", before: "images/projects/tiburon-hillside-remodel-before.jpg", ph: "linear-gradient(160deg,#E6DDD6,#B5A187)" },
      { title: "Sausalito Floating Home", room: "Whole Home", style: "Coastal", beforeAfter: true, photo: "images/projects/sausalito-floating-home-after.jpg", before: "images/projects/sausalito-floating-home-before.jpg", ph: "linear-gradient(160deg,#E3E1DF,#A3988F)" },
      { title: "Sonoma Guest Cottage", room: "Bedroom", style: "Warm Minimal", beforeAfter: true, photo: "images/projects/sonoma-guest-cottage-after.jpg", before: "images/projects/sonoma-guest-cottage-before.jpg", ph: "linear-gradient(160deg,#DFD7CC,#A28168)" }
    ],
    quote: { text: "Andie understood our house before we did. It finally feels like us.", by: "Homeowner, Tiburon" }
  },
  {
    id: "jason-bourne",
    services: ["Building Design & Plans", "Interior Design", "Permits & Plan Check"],
    involvement: ["guided","hands-off"],
    communication: ["detailed","milestones"],
    decisions: ["explorer"],
    vibe: "creative",
    name: "Jason Bourne",
    studio: "Bourne Studio",
    specialty: "Architecture + Interiors",
    profession: "Licensed Architect",
    licenseNo: "C-00000 (sample)",
    fees: "Percentage of construction cost",
    phases: ["Feasibility & zoning", "Schematic design", "Design development", "Construction documents", "Permitting & plan check", "Construction administration"],
    permitCities: ["Oakland", "Berkeley", "Piedmont", "San Francisco"],
    consultants: "Coordinates structural, civil and Title 24 energy consultants",
    featured: true,
    city: "Oakland",
    regions: ["East Bay", "San Francisco", "Peninsula"],
    workModes: ["in-person", "virtual"],
    styles: ["Modern", "Eclectic", "Warm Minimal"],
    projects: ["New Build", "Full Remodel", "Addition or ADU", "Multi-Unit & Development"],
    clients: ["Homeowners", "Builders", "Developers"],
    minBudget: 3,
    years: 18,
    responds: "Within 48 hours",
    tagline: "Bold architecture-first interiors for homes and multifamily.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Is a little nervous about going bold, and secretly wants to." },
      { q: "A design rule I love to break…", a: "That a hallway is just a hallway." },
      { q: "You'll know we click if…", a: "You sent me a photo of a museum stair and said, 'this, but home.'" }
    ],
    bio: "Jason brings an architect's eye to interiors — reworking floor plans, ceilings and millwork so the bones carry the design. His studio delivers full construction documents and regularly works with developers on boutique multifamily and ADU projects across the East Bay.",
    website: "https://example.com",
    instagram: "@bournestudio",
    photo: "images/designers/jason-bourne.jpg",
    ph: "linear-gradient(160deg,#D3D1CF,#665A4F)",
    portfolio: [
      { title: "Rockridge Modern Addition", room: "Living Room", style: "Modern", beforeAfter: false, photo: "images/projects/rockridge-modern-addition.jpg", ph: "linear-gradient(160deg,#D9D2CB,#6F6760)" },
      { title: "Temescal 12-Unit Residences", room: "Multifamily", style: "Modern", beforeAfter: false, photo: "images/projects/temescal-12-unit-residences.jpg", ph: "linear-gradient(160deg,#DBD8D6,#786A5D)" },
      { title: "Piedmont Library Wing", room: "Office & Library", style: "Eclectic", beforeAfter: true, photo: "images/projects/piedmont-library-wing-after.jpg", before: "images/projects/piedmont-library-wing-before.jpg", ph: "linear-gradient(160deg,#DAD1C3,#786857)" }
    ],
    quote: { text: "Jason made our 12 units feel custom without blowing the budget.", by: "Developer, Oakland" }
  },
  {
    id: "elle-woods",
    services: ["Interior Design"],
    involvement: ["hands-on","guided"],
    communication: ["frequent"],
    decisions: ["explorer"],
    vibe: "warm",
    name: "Elle Woods",
    studio: "Woods Home Studio",
    specialty: "Interior Design",
    profession: "Interior Designer",
    fees: "Hourly, plus purchasing",
    phases: ["Concept & space planning", "Design development", "Selections & procurement", "Installation & styling"],
    featured: true,
    city: "Los Gatos",
    regions: ["South Bay", "Peninsula", "Monterey & Santa Cruz"],
    workModes: ["in-person", "virtual", "travel"],
    styles: ["Mediterranean", "Transitional", "Traditional", "Warm Minimal"],
    projects: ["Full Remodel", "Kitchen & Bath", "Furnishing & Styling"],
    clients: ["Homeowners"],
    minBudget: 2,
    years: 11,
    responds: "Within 24 hours",
    tagline: "Warm, collected homes with old-world soul.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Has a story behind every heirloom and wants a home that tells it." },
      { q: "The project I'm proudest of…", a: "A 1920s Spanish Revival where we saved every original tile we could." },
      { q: "You'll know we click if…", a: "You'd rather hunt for the right antique than order it tomorrow." }
    ],
    bio: "Elle specializes in Spanish Revival and Mediterranean homes — restoring original character while bringing kitchens, baths and lighting into today. Her rooms are layered with handmade tile, plaster, antiques and textiles she sources from local makers.",
    website: "https://example.com",
    instagram: "@woodshomestudio",
    photo: "images/designers/elle-woods.jpg",
    ph: "linear-gradient(160deg,#DED3C8,#947E6B)",
    portfolio: [
      { title: "Los Gatos Spanish Revival", room: "Whole Home", style: "Mediterranean", beforeAfter: true, photo: "images/projects/los-gatos-spanish-revival-after.jpg", before: "images/projects/los-gatos-spanish-revival-before.jpg", ph: "linear-gradient(160deg,#E0D6CD,#9F7F63)" },
      { title: "Carmel Cottage Kitchen", room: "Kitchen", style: "Traditional", beforeAfter: true, photo: "images/projects/carmel-cottage-kitchen-after.jpg", before: "images/projects/carmel-cottage-kitchen-before.jpg", ph: "linear-gradient(160deg,#E3DAD2,#937E6B)" },
      { title: "Saratoga Family Home", room: "Living Room", style: "Transitional", beforeAfter: false, photo: "images/projects/saratoga-family-home.jpg", ph: "linear-gradient(160deg,#E2D9CF,#9F8063)" }
    ],
    quote: { text: "Every tile, every lamp had a story. Elle is a true artist.", by: "Homeowner, Los Gatos" }
  },
  {
    id: "gracie-hart",
    services: ["Kitchen & Bath Design"],
    involvement: ["guided"],
    communication: ["detailed"],
    decisions: ["decisive"],
    vibe: "efficient",
    name: "Gracie Hart",
    studio: "Hart Kitchen + Bath",
    specialty: "Kitchen & Bath Design",
    profession: "Kitchen & Bath Designer",
    fees: "Flat fee",
    phases: ["Measure & layout", "Cabinetry & finish design", "Construction drawings", "Site visits during install"],
    featured: false,
    city: "San Mateo",
    regions: ["Peninsula", "San Francisco", "South Bay"],
    workModes: ["in-person", "virtual"],
    styles: ["Modern", "Transitional", "Warm Minimal"],
    projects: ["Kitchen & Bath", "Full Remodel"],
    clients: ["Homeowners", "Builders"],
    minBudget: 1,
    years: 16,
    responds: "Within 24 hours",
    tagline: "Hard-working kitchens and spa-like baths, beautifully detailed.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Cooks every night and knows exactly where the trash pull-out should go." },
      { q: "My non-negotiable…", a: "Drawings so clear your contractor never has to guess." },
      { q: "You'll know we click if…", a: "You like a decision list with dates on it." }
    ],
    bio: "A certified kitchen and bath designer, Gracie plans the rooms that work hardest — cabinetry layouts, appliance specs, tile and lighting. Builders love her clean drawings and decisive selections that keep jobs moving.",
    website: "https://example.com",
    instagram: "@hartkitchenbath",
    photo: "images/designers/gracie-hart.jpg",
    ph: "linear-gradient(160deg,#E6E4E3,#A09993)",
    portfolio: [
      { title: "Burlingame Chef's Kitchen", room: "Kitchen", style: "Transitional", beforeAfter: true, photo: "images/projects/burlingame-chef-s-kitchen-after.jpg", before: "images/projects/burlingame-chef-s-kitchen-before.jpg", ph: "linear-gradient(160deg,#E7E3DF,#9A948E)" },
      { title: "Palo Alto Primary Bath", room: "Bathroom", style: "Modern", beforeAfter: true, photo: "images/projects/palo-alto-primary-bath-after.jpg", before: "images/projects/palo-alto-primary-bath-before.jpg", ph: "linear-gradient(160deg,#E6E3E1,#A39588)" },
      { title: "Noe Valley Galley Refresh", room: "Kitchen", style: "Warm Minimal", beforeAfter: true, photo: "images/projects/noe-valley-galley-refresh-after.jpg", before: "images/projects/noe-valley-galley-refresh-before.jpg", ph: "linear-gradient(160deg,#E5DED4,#A58E6C)" }
    ],
    quote: { text: "Gracie's plans were so clear our crew finished two weeks early.", by: "General Contractor, San Mateo" }
  },
  {
    id: "miranda-priestly",
    services: ["Interior Design"],
    involvement: ["hands-off","guided"],
    communication: ["detailed"],
    decisions: ["decisive"],
    vibe: "efficient",
    name: "Miranda Priestly",
    studio: "Priestly Design Group",
    specialty: "Interior Design",
    profession: "Interior Designer",
    fees: "Flat fee per unit or package",
    phases: ["Concept & space planning", "Design development", "Selections & procurement", "Installation & styling"],
    featured: false,
    city: "San Francisco",
    regions: ["San Francisco", "Peninsula", "East Bay"],
    workModes: ["in-person", "travel"],
    styles: ["Modern", "Eclectic", "Transitional", "Warm Minimal"],
    projects: ["Multi-Unit & Development", "Model Homes & Staging", "Full Remodel"],
    clients: ["Builders", "Developers"],
    minBudget: 3,
    years: 20,
    responds: "Within 48 hours",
    tagline: "Market-smart interiors for developers and spec builders.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Has a pro forma, a schedule and a buyer profile, and wants design that serves all three." },
      { q: "What I bring to the table…", a: "Finish packages priced, ordered and installed on time." },
      { q: "You'll know we click if…", a: "You want straight answers and a punch list that actually gets shorter." }
    ],
    bio: "Miranda has designed amenity spaces, model units and finish packages for more than 40 Bay Area developments. She thinks in pro formas as much as palettes — specifying finishes that photograph beautifully, lease quickly and hold up to real life.",
    website: "https://example.com",
    instagram: "@priestlydesigngroup",
    photo: "images/designers/miranda-priestly.jpg",
    ph: "linear-gradient(160deg,#D8D3CC,#5C5148)",
    portfolio: [
      { title: "Dogpatch Lofts Amenity Floor", room: "Multifamily", style: "Eclectic", beforeAfter: true, photo: "images/projects/dogpatch-lofts-amenity-floor-after.jpg", before: "images/projects/dogpatch-lofts-amenity-floor-before.jpg", ph: "linear-gradient(160deg,#D9CFC6,#6B5D4F)" },
      { title: "Mission Bay Model Units", room: "Multifamily", style: "Modern", beforeAfter: true, photo: "images/projects/mission-bay-model-units-after.jpg", before: "images/projects/mission-bay-model-units-before.jpg", ph: "linear-gradient(160deg,#E0DEDC,#85817D)" },
      { title: "Russian Hill Spec Home", room: "Whole Home", style: "Transitional", beforeAfter: true, photo: "images/projects/russian-hill-spec-home-after.jpg", before: "images/projects/russian-hill-spec-home-before.jpg", ph: "linear-gradient(160deg,#DFD6CB,#8B7965)" }
    ],
    quote: { text: "Our model units leased 30% faster after Miranda redesigned them.", by: "Developer, San Francisco" }
  },
  {
    id: "ron-burgundy",
    services: ["Interior Design"],
    involvement: ["hands-off","guided"],
    communication: ["milestones"],
    decisions: ["decisive"],
    vibe: "warm",
    name: "Ron Burgundy",
    studio: "Burgundy & Harvest",
    specialty: "Interior Design",
    profession: "Interior Designer",
    fees: "Hourly, plus purchasing",
    phases: ["Concept & space planning", "Design development", "Selections & procurement", "Installation & styling"],
    featured: false,
    city: "Healdsburg",
    regions: ["Wine Country", "Marin", "Sacramento & Tahoe"],
    workModes: ["in-person", "virtual", "travel"],
    styles: ["Modern Farmhouse", "Warm Minimal", "Traditional"],
    projects: ["New Build", "Full Remodel", "Furnishing & Styling"],
    clients: ["Homeowners", "Builders"],
    minBudget: 3,
    years: 12,
    responds: "Within 48 hours",
    tagline: "Relaxed wine-country and mountain homes made for gathering.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Hosts the long Sunday dinners and wants a table big enough for everyone." },
      { q: "My happy place…", a: "A barn conversion with the old beams still showing." },
      { q: "You'll know we click if…", a: "You care more about how a room feels at 9 p.m. than how it photographs." }
    ],
    bio: "Ron designs second homes and ranch properties from Sonoma to Tahoe — big tables, deep sofas, reclaimed wood and indoor-outdoor living. He manages furnishing installs for clients who live out of town, down to stocked linen closets.",
    website: "https://example.com",
    instagram: "@burgundyandharvest",
    photo: "images/designers/ron-burgundy.jpg",
    ph: "linear-gradient(160deg,#E0D6CD,#816E5E)",
    portfolio: [
      { title: "Healdsburg Vineyard Ranch", room: "Whole Home", style: "Modern Farmhouse", beforeAfter: true, photo: "images/projects/healdsburg-vineyard-ranch-after.jpg", before: "images/projects/healdsburg-vineyard-ranch-before.jpg", ph: "linear-gradient(160deg,#E0D5CC,#816E5E)" },
      { title: "Truckee Mountain Retreat", room: "Living Room", style: "Modern Farmhouse", beforeAfter: false, photo: "images/projects/truckee-mountain-retreat.jpg", ph: "linear-gradient(160deg,#DCD9D6,#6B645E)" },
      { title: "Napa Barn Conversion", room: "Whole Home", style: "Modern Farmhouse", beforeAfter: true, photo: "images/projects/napa-barn-conversion-after.jpg", before: "images/projects/napa-barn-conversion-before.jpg", ph: "linear-gradient(160deg,#DFD5CA,#886F62)" }
    ],
    quote: { text: "We handed Ron the keys and came back to a finished home.", by: "Homeowner, Truckee" }
  },
  {
    id: "gretchen-wieners",
    services: ["Staging & Styling"],
    involvement: ["hands-off"],
    communication: ["frequent"],
    decisions: ["decisive"],
    vibe: "efficient",
    name: "Gretchen Wieners",
    studio: "Wieners Staging & Styling",
    specialty: "Staging & Styling",
    profession: "Stager",
    fees: "Staging fee per month",
    phases: ["Walkthrough & plan", "Install", "De-stage"],
    featured: false,
    city: "San Jose",
    regions: ["South Bay", "Peninsula", "East Bay"],
    workModes: ["in-person"],
    styles: ["Transitional", "Modern", "Coastal", "Warm Minimal"],
    projects: ["Model Homes & Staging", "Furnishing & Styling"],
    clients: ["Homeowners", "Builders", "Developers"],
    minBudget: 1,
    years: 9,
    responds: "Same day",
    tagline: "Fast-turn staging and model homes that sell.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Needs a listing photo-ready next week, not next season." },
      { q: "What I bring to the table…", a: "A warehouse of furniture and a crew that installs in a day." },
      { q: "You'll know we click if…", a: "You measure success in days on market." }
    ],
    bio: "Gretchen's team stages listings, model homes and new-construction communities across the South Bay, with an in-house furniture inventory that lets her install in days, not weeks. She also offers furnishing packages for move-in-ready buyers.",
    website: "https://example.com",
    instagram: "@wienersstaging",
    photo: "images/designers/gretchen-wieners.jpg",
    ph: "linear-gradient(160deg,#E7E1D9,#AF967D)",
    portfolio: [
      { title: "Willow Glen Listing", room: "Living Room", style: "Transitional", beforeAfter: true, photo: "images/projects/willow-glen-listing-after.jpg", before: "images/projects/willow-glen-listing-before.jpg", ph: "linear-gradient(160deg,#E9E2DC,#B5A087)" },
      { title: "Milpitas Model Home Series", room: "Multifamily", style: "Transitional", beforeAfter: true, photo: "images/projects/milpitas-model-home-series-after.jpg", before: "images/projects/milpitas-model-home-series-before.jpg", ph: "linear-gradient(160deg,#E3E0DD,#938F8B)" },
      { title: "Campbell Townhomes", room: "Bedroom", style: "Coastal", beforeAfter: true, photo: "images/projects/campbell-townhomes-after.jpg", before: "images/projects/campbell-townhomes-before.jpg", ph: "linear-gradient(160deg,#E3DBD1,#A58A6C)" }
    ],
    quote: { text: "Gretchen staged three model homes in a week. Unreal.", by: "Builder, San Jose" }
  },
  {
    id: "billy-costigan",
    services: ["Landscape Design"],
    involvement: ["guided","hands-on"],
    communication: ["milestones"],
    decisions: ["explorer"],
    vibe: "calm",
    name: "Billy Costigan",
    studio: "Costigan Landscape Studio",
    specialty: "Landscape Design",
    profession: "Landscape Designer",
    fees: "Flat fee by phase",
    phases: ["Site analysis", "Concept plan", "Planting & construction plans", "Install oversight"],
    featured: false,
    city: "Berkeley",
    regions: ["East Bay", "Marin", "Wine Country", "Monterey & Santa Cruz"],
    workModes: ["in-person"],
    styles: ["Coastal", "Modern", "Mediterranean"],
    projects: ["New Build", "Full Remodel", "Multi-Unit & Development"],
    clients: ["Homeowners", "Builders", "Developers"],
    minBudget: 2,
    years: 15,
    responds: "Within 48 hours",
    tagline: "Drought-wise gardens that extend the home outdoors.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Wants to spend more time outside and less time watering." },
      { q: "My non-negotiable…", a: "Planting that still looks good in August." },
      { q: "You'll know we click if…", a: "You think of the garden as another room of the house." }
    ],
    bio: "Billy designs native, water-wise landscapes and outdoor rooms — terraces, fire features, kitchen gardens — that read as one with the architecture. He coordinates with interior designers on every project so inside and out feel continuous.",
    website: "https://example.com",
    instagram: "@costiganlandscape",
    photo: "images/designers/billy-costigan.jpg",
    ph: "linear-gradient(160deg,#E2DAD3,#7D6B5C)",
    portfolio: [
      { title: "Berkeley Hills Terraces", room: "Outdoor", style: "Modern", beforeAfter: true, photo: "images/projects/berkeley-hills-terraces-after.jpg", before: "images/projects/berkeley-hills-terraces-before.jpg", ph: "linear-gradient(160deg,#E4DBD4,#857363)" },
      { title: "Big Sur Coastal Garden", room: "Outdoor", style: "Coastal", beforeAfter: true, photo: "images/projects/big-sur-coastal-garden-after.jpg", before: "images/projects/big-sur-coastal-garden-before.jpg", ph: "linear-gradient(160deg,#E3E0DD,#86786C)" },
      { title: "Glen Ellen Courtyard", room: "Outdoor", style: "Mediterranean", beforeAfter: true, photo: "images/projects/glen-ellen-courtyard-after.jpg", before: "images/projects/glen-ellen-courtyard-before.jpg", ph: "linear-gradient(160deg,#E2D8D0,#8C7866)" }
    ],
    quote: { text: "Our garden is now the best room in the house.", by: "Homeowner, Berkeley" }
  },
  {
    id: "hermione-granger",
    services: ["Building Design & Plans", "Permits & Plan Check"],
    involvement: ["guided", "hands-off"],
    communication: ["detailed"],
    decisions: ["decisive"],
    vibe: "efficient",
    name: "Hermione Granger",
    studio: "Granger Building Design",
    specialty: "Building Design & Permits",
    profession: "Building Designer",
    fees: "Per square foot",
    phases: ["Feasibility & zoning", "Schematic design", "Construction documents", "Permitting & plan check"],
    permitCities: ["Sacramento", "Elk Grove", "Roseville", "Folsom", "Truckee"],
    consultants: "Coordinates structural engineer, Title 24 energy and site survey",
    featured: false,
    city: "Sacramento",
    regions: ["Sacramento & Tahoe", "East Bay", "Wine Country"],
    workModes: ["in-person", "virtual"],
    styles: ["Modern Farmhouse", "Modern", "Transitional"],
    projects: ["Plans & Permits", "New Build", "Addition or ADU", "Full Remodel", "Multi-Unit & Development"],
    clients: ["Homeowners", "Builders", "Developers"],
    minBudget: 2,
    years: 17,
    responds: "Within 24 hours",
    tagline: "Clear blueprints and permit sets, from first sketch to approval.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Has a builder lined up and needs drawings that get through plan check." },
      { q: "What I bring to the table…", a: "Seventeen years of knowing what the city reviewer will ask for." },
      { q: "You'll know we click if…", a: "You want fewer meetings and more progress." }
    ],
    bio: "Hermione's studio draws floor plans, elevations and full permit sets for new homes, additions, ADUs and small multifamily projects. She works directly with homeowners and builders, coordinates engineers, and shepherds plans through city permitting so construction can start on time.",
    website: "https://example.com",
    instagram: "@grangerbuildingdesign",
    photo: "images/designers/hermione-granger.jpg",
    ph: "linear-gradient(160deg,#E3DAD2,#6F655A)",
    portfolio: [
      { title: "Granite Bay New Build Plans", room: "Whole Home", style: "Modern Farmhouse", beforeAfter: true, photo: "images/projects/granite-bay-new-build-plans-after.jpg", before: "images/projects/granite-bay-new-build-plans-before.jpg", ph: "linear-gradient(160deg,#E6DDD6,#7C7062)" },
      { title: "Davis Backyard ADU", room: "Whole Home", style: "Modern", beforeAfter: true, photo: "images/projects/davis-backyard-adu-after.jpg", before: "images/projects/davis-backyard-adu-before.jpg", ph: "linear-gradient(160deg,#DED6CF,#5F574E)" },
      { title: "Truckee Second-Story Addition", room: "Whole Home", style: "Transitional", beforeAfter: true, photo: "images/projects/truckee-second-story-addition-after.jpg", before: "images/projects/truckee-second-story-addition-before.jpg", ph: "linear-gradient(160deg,#E2D8CF,#8B7D6B)" }
    ],
    quote: { text: "Hermione's permit set sailed through the city on the first round.", by: "Builder, Sacramento" }
  },
  {
    id: "bridget-jones",
    services: ["Building Design & Plans", "Interior Design", "Permits & Plan Check"],
    involvement: ["hands-on", "guided"],
    communication: ["milestones", "detailed"],
    decisions: ["explorer"],
    vibe: "warm",
    name: "Bridget Jones",
    studio: "Jones Architecture + Interiors",
    specialty: "Architecture + Interiors",
    profession: "Licensed Architect",
    licenseNo: "C-00000 (sample)",
    fees: "Percentage of construction cost",
    phases: ["Feasibility & zoning", "Schematic design", "Design development", "Construction documents", "Permitting & plan check", "Construction administration", "Interiors & furnishing"],
    permitCities: ["Palo Alto", "Los Altos", "Los Altos Hills", "Menlo Park", "Saratoga"],
    consultants: "Coordinates structural, civil and Title 24 energy consultants",
    featured: false,
    city: "Palo Alto",
    regions: ["Peninsula", "South Bay", "San Francisco"],
    workModes: ["in-person", "virtual", "travel"],
    styles: ["Warm Minimal", "Transitional", "Modern", "Traditional"],
    projects: ["New Build", "Full Remodel", "Addition or ADU", "Plans & Permits", "Kitchen & Bath"],
    clients: ["Homeowners", "Builders"],
    minBudget: 3,
    years: 21,
    responds: "Within 48 hours",
    tagline: "One team from blueprints to the last throw pillow.",
    /* Get-to-know-me prompts shown on the profile (pick any 3 questions you like) */
    prompts: [
      { q: "My ideal client…", a: "Doesn't want to manage an architect and a designer who never talk to each other." },
      { q: "The moment I love most…", a: "Showing a client the floor plan and the finishes together for the first time." },
      { q: "You'll know we click if…", a: "You want one person who knows your whole house, inside and out." }
    ],
    bio: "Bridget's studio offers architecture and interior design under one roof, so the floor plan, the light, the millwork and the furniture are designed together from day one. Clients get one point of contact and one cohesive vision, from schematic plans through permits, construction and final styling.",
    website: "https://example.com",
    instagram: "@jonesarchitecture",
    photo: "images/designers/bridget-jones.jpg",
    ph: "linear-gradient(160deg,#E7DED7,#A38A69)",
    portfolio: [
      { title: "Los Altos Hills Residence", room: "Whole Home", style: "Warm Minimal", beforeAfter: true, photo: "images/projects/los-altos-hills-residence-after.jpg", before: "images/projects/los-altos-hills-residence-before.jpg", ph: "linear-gradient(160deg,#E7DFD8,#A48C6B)" },
      { title: "Menlo Park Kitchen Addition", room: "Kitchen", style: "Transitional", beforeAfter: false, photo: "images/projects/menlo-park-kitchen-addition.jpg", ph: "linear-gradient(160deg,#E7DFD8,#8F8170)" },
      { title: "Palo Alto Eichler Renewal", room: "Living Room", style: "Modern", beforeAfter: true, photo: "images/projects/palo-alto-eichler-renewal-after.jpg", before: "images/projects/palo-alto-eichler-renewal-before.jpg", ph: "linear-gradient(160deg,#E2D9D2,#6B6157)" }
    ],
    quote: { text: "Having architecture and interiors in one studio saved us months.", by: "Homeowner, Los Altos Hills" }
  }
];

/* ---------- The Journal (posts written by member designers) ---------- */
NSD.posts = [
  {
    id: "remodel-costs-marin",
    title: "What a Remodel Really Costs in Marin",
    category: "Budgets & Planning",
    author: "andie-anderson",
    date: "November 24, 2026",
    readTime: "6 min read",
    excerpt: "A frank breakdown of where the money goes on a Marin remodel — and the three line items people always underestimate.",
    ph: "linear-gradient(160deg,#E6DDD6,#A88E70)",
    photo: "images/journal/remodel-costs-marin.jpg",
    body: [
      "Every first meeting starts with the same question: what will this cost? The honest answer depends on scope, finishes and the house itself, but there are patterns worth knowing before you call anyone.",
      { h: "Where the money goes" },
      "On a typical whole-home Marin remodel, construction is about 65–75% of the total. Design fees, permits and engineering are another 10–15%. Furnishings, lighting and window treatments make up the rest — and that's the part most budgets leave out.",
      { h: "The three items people underestimate" },
      { list: ["Hillside access and structural work — Marin lots are steep, and staging and foundations add up.", "Windows and doors — they're often a quarter of the construction budget on a modern remodel.", "Permitting timelines — plan on months, not weeks, in most Marin towns."] },
      { h: "How to protect your budget" },
      "Bring a designer in before the builder bids. Clear drawings and selections mean fewer change orders — which is where most budgets truly break."
    ]
  },
  {
    id: "builders-and-designers",
    title: "How Builders Can Get More From an Interior Designer",
    category: "For Builders",
    author: "jason-bourne",
    date: "November 17, 2026",
    readTime: "5 min read",
    excerpt: "Bring the designer in at framing, not at finishes. Here's what changes when you do.",
    ph: "linear-gradient(160deg,#D9D2CB,#6B655F)",
    photo: "images/journal/builders-and-designers.jpg",
    body: [
      "Too often the designer arrives after the drywall is up. By then, every great idea costs a change order.",
      { h: "Start at framing" },
      "Blocking for wall-mounted vanities, niches, ceiling details and lighting locations are nearly free at framing — and expensive afterwards.",
      { h: "Agree on a selections schedule" },
      "A shared schedule of who selects what, and by when, keeps long-lead items like tile, plumbing and appliances from holding up the job.",
      { h: "Use the designer as your client whisperer" },
      "A good designer translates between homeowner wishes and site reality, so you spend less time in meetings and more time building."
    ]
  },
  {
    id: "spanish-revival-kitchens",
    title: "Updating a Spanish Revival Kitchen Without Losing Its Soul",
    category: "Style & Inspiration",
    author: "elle-woods",
    date: "November 10, 2026",
    readTime: "4 min read",
    excerpt: "Handmade tile, plaster hoods and arched openings: how to modernize while keeping the character.",
    ph: "linear-gradient(160deg,#E0D6CD,#917C69)",
    photo: "images/journal/spanish-revival-kitchens.jpg",
    body: [
      "The Bay Area is full of 1920s Spanish Revival homes, and their kitchens are usually the least original room in the house.",
      { h: "Keep the geometry" },
      "Arches, thick walls and deep window sills are the style's DNA. Echo them in a plaster range hood or an arched pantry door.",
      { h: "Choose handmade surfaces" },
      "Zellige or hand-painted tile, unlacquered brass and honed stone age gracefully and feel right in these homes."
    ]
  },
  {
    id: "model-units-that-lease",
    title: "Five Finishes That Help Model Units Lease Faster",
    category: "For Developers",
    author: "miranda-priestly",
    date: "November 3, 2026",
    readTime: "5 min read",
    excerpt: "What renters notice in the first 30 seconds — and what they never do.",
    ph: "linear-gradient(160deg,#E0DEDC,#6E6862)",
    photo: "images/journal/model-units-that-lease.jpg",
    body: [
      "Prospective renters decide in the first half-minute. Spend where they look.",
      { h: "The short list" },
      { list: ["Warm, layered lighting instead of a single ceiling fixture.", "A statement kitchen backsplash.", "Generous, well-lit entry storage.", "Durable wood-look flooring throughout.", "One standout bathroom detail, such as a fluted vanity or a niche."] }
    ]
  },
  {
    id: "water-wise-gardens",
    title: "Water-Wise Gardens That Still Feel Lush",
    category: "Outdoor Living",
    author: "billy-costigan",
    date: "October 27, 2026",
    readTime: "4 min read",
    excerpt: "Native plants, layered textures and smart irrigation for Northern California summers.",
    ph: "linear-gradient(160deg,#E4DBD4,#7A6859)",
    photo: "images/journal/water-wise-gardens.jpg",
    body: [
      "A drought-tolerant garden doesn't have to look like gravel and cactus.",
      { h: "Layer like a forest" },
      "Combine native oaks, manzanita, grasses and groundcovers at different heights for depth that looks abundant year-round."
    ]
  },
  {
    id: "staging-before-listing",
    title: "Should You Stage Before You List?",
    category: "Ask a Designer",
    author: "gretchen-wieners",
    date: "October 20, 2026",
    readTime: "3 min read",
    excerpt: "A reader asks whether staging is worth it in today's market. Short answer: almost always.",
    ph: "linear-gradient(160deg,#E9E2DC,#AF987C)",
    photo: "images/journal/staging-before-listing.jpg",
    body: [
      "Reader question: “We're listing our San Jose home in the spring. Is staging really worth it?”",
      "In most Bay Area neighborhoods, yes. Staged homes photograph better, and the online listing is now the first showing."
    ]
  }
];

/* ---------- Weekly newsletter archive ---------- */
NSD.newsletters = [
  { no: 48, date: "November 26, 2026", title: "Holiday Tables & a Healdsburg Ranch Tour", summary: "Ron Burgundy sets a wine-country table, plus three gift ideas from local makers." },
  { no: 47, date: "November 19, 2026", title: "The Real Cost of a Marin Remodel", summary: "Andie Anderson breaks down budgets, plus this month's design events around the Bay." },
  { no: 46, date: "November 12, 2026", title: "Builders: Bring Your Designer in at Framing", summary: "Jason Bourne on saving change orders, and a new member spotlight." },
  { no: 45, date: "November 5, 2026", title: "Spanish Revival, Updated", summary: "Elle Woods shares a Los Gatos kitchen transformation." },
  { no: 44, date: "October 29, 2026", title: "Model Units That Lease", summary: "Miranda Priestly's five-finish checklist for developers." },
  { no: 43, date: "October 22, 2026", title: "Gardens for a Dry Summer", summary: "Billy Costigan on native plants that still feel lush." }
];
