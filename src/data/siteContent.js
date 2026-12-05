// ─────────────────────────────────────────────────────────────────────────────
// Central, easy-to-edit content for the whole site.
//
// VERIFIED   = confirmed by the project / client (safe to show as fact).
// SAMPLE     = clearly marked placeholder content (flagged below). Replace when
//              the venue confirms real details, then flip the matching flag.
// null       = unknown. Rendered as a polished placeholder or hidden entirely.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'Kavindu Grand',
  hallName: 'Kavindu Grand Banquet Hall',
  country: 'Sri Lanka',
  // VERIFIED: one main banquet hall, up to 600 guests.
  capacity: 600,
  // Details below come from the venue's public listing. Confirm with the owner before launch.
  contact: {
    phone: '+94 77 366 8682',
    phoneAlt: '+94 76 773 6686',
    whatsapp: '94773668682', // digits only, drives wa.me links
    email: 'kavindugrand@gmail.com',
    addressLines: ['Weralugama, Kandanegedara Road', 'Kuliyapitiya 60200, Sri Lanka'],
    hours: 'Daily, 8:00 AM to 10:00 PM',
    mapEmbedUrl: 'https://www.google.com/maps?q=Kavindu+Grand+Banquet+Hall,+Weralugama,+Kandanegedara+Road,+Kuliyapitiya,+Sri+Lanka&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Kavindu+Grand+Banquet+Hall+Weralugama+Kandanegedara+Road+Kuliyapitiya+Sri+Lanka',
  },
  // Profile URLs. Icons stay inactive ("coming soon") until a URL is set.
  social: {
    facebook: 'https://www.facebook.com/p/Kavindu-Grand-Banquet-Hall-100057217309919/',
    instagram: null,
  },
  // Direct "write a review" link from the venue's Google Business Profile. The review button stays hidden until set.
  googleReviewUrl: 'https://www.google.com/maps?cid=2366840975678064098', // venue's Google Maps listing; swap for the direct g.page/r/…/review link when you have it
  credit: { name: 'MIYURA LABS', url: 'https://miyura-labs.vercel.app/' },
  whatsappMessage: 'Hello Kavindu Grand, I would like to ask about hosting an event.',
}

export const tel = (n) => `tel:${n.replace(/\s/g, '')}`

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Hall', to: '/hall' },
  { label: 'Events', to: '/events' },
  { label: 'Packages', to: '/packages' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

// ── Home / About: why choose us. Only what the venue and its photos genuinely support.
export const reasons = [
  { icon: 'Landmark', title: 'A Grand Celebration Space', text: `An elegant and spacious banquet hall designed to accommodate up to ${site.capacity} guests, offering the perfect setting for unforgettable celebrations.` },
  { icon: 'Gem', title: 'Elegance in Every Detail', text: 'Experience a beautifully presented setting with refined interiors, sophisticated lighting, and thoughtfully arranged spaces that elevate every occasion.' },
  { icon: 'PartyPopper', title: 'A Venue for Every Occasion', text: 'From wedding ceremonies and receptions to homecomings, birthdays, engagements, and special gatherings, we provide a welcoming space for every milestone worth celebrating.' },
  { icon: 'HeartHandshake', title: 'Hospitality That Makes a Difference', text: 'Our commitment to attentive service, warm hospitality, and guest satisfaction ensures every celebration is handled with care and professionalism.' },
]

export const vision = 'To become a leading destination for weddings and special occasions, transforming every celebration into an unforgettable memory through exceptional service, unwavering trust, and a commitment to excellence.'
export const mission = 'To transform every celebration into an extraordinary experience through exceptional service, exquisite culinary offerings, an elegant and luxurious ambiance, and warm, personalised hospitality.'

// ── Events. Photos are real venue photos (ids map to /public/images/kNN-*.webp).
// Non-wedding events use hall-interior, table-setting, and buffet photos (no couple photos).
export const events = [
  {
    id: 'weddings',
    title: 'Weddings',
    type: 'Wedding',
    icon: 'Heart',
    img: 21,
    pos: '58% 45%',
    inset: 6,
    insetPos: '50% 35%',
    capacity: 'Up to 600 guests',
    setup: 'Poruwa ceremony & full banquet',
    text: 'Your ceremony, your families and your first moments as a couple, in one grand setting. Floral stages, traditional Kandyan welcome, soft chandelier light and room for everyone you love.',
    highlights: [
      'Traditional Poruwa & Jayamangala Gatha setup',
      'Custom floral stage & set-back backdrop',
      'Spacious bridal arrival & Kandyan drummer welcome',
      'Full banquet seating for up to 600 guests',
    ],
  },
  {
    id: 'receptions',
    title: 'Wedding Receptions',
    type: 'Wedding reception',
    icon: 'Wine',
    img: 11,
    pos: '50% 55%',
    inset: 9,
    insetPos: '50% 45%',
    capacity: 'Up to 600 guests',
    setup: 'Round-table banquet & dance floor',
    text: 'Dressed tables, warm chandelier glow and space for every guest to be part of the evening, from the champagne toast and cake cutting to the last dance.',
    highlights: [
      'Dressed round tables & head table styling',
      'Dedicated cake table & champagne fountain area',
      'LED dance floor & DJ / live band stage',
      'Full buffet & dessert counter service',
    ],
  },
  {
    id: 'homecomings',
    title: 'Homecomings',
    type: 'Homecoming',
    icon: 'Sparkles',
    img: 3,
    pos: '50% 45%',
    inset: 17,
    insetPos: '50% 40%',
    capacity: 'Up to 600 guests',
    setup: 'Ceremonial welcome & banquet',
    text: 'A warm, celebratory welcome for the new family, held in a glowing hall with traditional hospitality and generous dining.',
    highlights: [
      'Grand entrance column welcome for the couple',
      'Coordinated red & gold or custom floral palette',
      'Generous buffet & traditional sweet-table space',
      'Ample on-site parking for arriving guests',
    ],
  },
  {
    id: 'engagements',
    // Uses a stand-in photo from the venue library (couple on the white stage). Swap `img` for a true engagement photo any time.
    title: 'Engagements',
    type: 'Engagement',
    icon: 'Gem',
    img: 26,
    pos: '50% 45%',
    inset: 27,
    insetPos: '50% 40%',
    capacity: '80 – 350 guests',
    setup: 'Intimate stage & ring exchange',
    text: 'An elegant beginning to the journey, with both families gathered in one graceful room for the ring exchange and celebratory meal.',
    highlights: [
      'Curated floral arch & intimate couple seating',
      'Flexible table layout for smaller family gatherings',
      'Dedicated space for registration & family portraits',
      'Customisable menu & refreshment service',
    ],
  },
  {
    id: 'birthdays',
    photo: false, // no genuine event photo: the Events page shows an icon panel instead
    title: 'Birthday Celebrations',
    type: 'Birthday celebration',
    icon: 'Cake',
    img: 46,
    pos: '50% 50%',
    inset: 51,
    insetPos: '50% 50%',
    capacity: '50 – 400 guests',
    setup: 'Banquet dining & party floor',
    text: 'Milestone birthdays and family celebrations, marked with vibrant table styling, a dedicated cake & dessert spread, and music under the hall lights.',
    highlights: [
      'Customisable table linen & chair sash colours',
      'Dedicated cake display & dessert buffet counter',
      'DJ & lighting setup for evening celebrations',
      'Flexible guest layouts from intimate to grand',
    ],
  },
  {
    id: 'corporate',
    photo: false, // no genuine event photo: the Events page shows an icon panel instead
    title: 'Corporate Events',
    type: 'Corporate event',
    icon: 'Briefcase',
    img: 16,
    pos: '50% 45%',
    inset: 53,
    insetPos: '50% 50%',
    capacity: 'Up to 600 guests',
    setup: 'Theatre, banquet or awards night',
    text: `A refined venue for company dinners, award nights, conferences and team celebrations, with clear sightlines and space for up to ${site.capacity} guests.`,
    highlights: [
      'Main stage suitable for speeches & presentations',
      'Full banquet or theatre-style seating layouts',
      'Warm & cool architectural ceiling lighting',
      'Buffet dining & refreshment service for large teams',
    ],
  },
  {
    id: 'anniversaries',
    photo: false, // no genuine event photo: the Events page shows an icon panel instead
    title: 'Anniversaries',
    type: 'Anniversary',
    icon: 'CalendarHeart',
    img: 41,
    pos: '50% 50%',
    inset: 52,
    insetPos: '50% 50%',
    capacity: '50 – 350 guests',
    setup: 'Candlelit dining & stage lounge',
    text: 'Years together deserve an evening to remember, shared with family and close friends around beautifully dressed tables and abundant dining.',
    highlights: [
      'Elegant white & gold stage lounge seating',
      'Intimate round-table clusters for family',
      'Full salad, main & dessert buffet counters',
      'Warm chandelier ambiance for evening functions',
    ],
  },
  {
    id: 'private',
    photo: false, // no genuine event photo: the Events page shows an icon panel instead
    title: 'Private Celebrations',
    type: 'Private celebration',
    icon: 'PartyPopper',
    img: 48,
    pos: '50% 45%',
    inset: 49,
    insetPos: '50% 50%',
    capacity: 'Up to 600 guests',
    setup: 'Dance floor, DJ & banquet',
    text: 'Gatherings of every kind — from family reunions and graduations to a night of music and dancing on the illuminated floor.',
    highlights: [
      'Illuminated LED dance floor & DJ booth',
      'Customisable hall lighting & sound setup',
      'Spacious garden & fountain entrance for arrivals',
      'Dedicated hospitality team throughout the event',
    ],
  },
]

// ── Home page occasions. Four occasions have real photographs; the others stay on the site as
// designed panels (icon, gradient, gold keyline) and link to the same /events page.
export const eventsShowcase = {
  feature: {
    id: 'weddings',
    title: 'Weddings & Receptions',
    img: 21,
    pos: '0% 50%',
    alt: 'Couple seated on a curved white and floral wedding stage at Kavindu Grand',
    text: 'From the Poruwa ceremony to the last dance, one grand hall holds the whole day, dressed in flowers, chandelier light and the traditions your families hold dear.',
    chips: [`Up to ${site.capacity} guests`, 'Poruwa ceremony', 'Banquet & dance floor'],
    cta: 'Explore weddings',
  },
  photos: [
    { id: 'homecomings', title: 'Homecomings', img: 3, pos: '50% 35%', alt: 'Couple in red led by traditional Kandyan drummers', text: 'A drum-led welcome for the new family, with a generous table.' },
    { id: 'engagements', title: 'Engagements', img: 26, pos: '50% 40%', alt: 'Couple seated on the white stage with welcome drinks', text: 'Both families in one graceful room for the ring exchange.' },
  ],
  more: [
    { id: 'birthdays', icon: 'Cake', title: 'Birthdays', text: 'Styled tables, a cake and dessert spread, and music under the hall lights.' },
    { id: 'anniversaries', icon: 'CalendarHeart', title: 'Anniversaries', text: 'Years together, marked with candlelit dining and a stage lounge.' },
    { id: 'corporate', icon: 'BriefcaseBusiness', title: 'Corporate Events', text: 'Company dinners and award nights with a stage and room for everyone.' },
    { id: 'private', icon: 'PartyPopper', title: 'Private Celebrations', text: 'Reunions, graduations and nights of music on the illuminated floor.' },
  ],
}

// ── Booking promises shown near every call to action. Only things the venue can stand behind.
export const bookingPerks = [
  { icon: 'CalendarCheck', title: 'Check your date', text: 'Tell us the date and guest count and we reply with availability.' },
  { icon: 'Landmark', title: 'Walk the hall first', text: 'Call ahead and we will show you the hall before you decide.' },
  { icon: 'FileText', title: 'A personal quote', text: 'Pricing is shaped around your guest count, so you only pay for your day.' },
]

export const eventTypes = ['Wedding', 'Wedding reception', 'Outdoor function', 'Homecoming', 'Engagement', 'Birthday celebration', 'Corporate event', 'Anniversary', 'Private celebration', 'Other']

export const hallViews = [
  { id: 23, title: 'The main hall', subtitle: 'Up to 600 Guests', text: 'Chandeliers, warm gold walls and cool blue ceiling light give the hall its signature evening glow.', pos: '30% 50%' },
  { id: 41, title: 'The floral stage', subtitle: 'Custom Set-Back', text: 'A softly lit, full-width stage dressed in white florals, gold balustrades and tailored couple seating.', pos: '50% 50%' },
  { id: 46, title: 'Dressed banquet tables', subtitle: 'Flexible Layouts', text: 'Round tables styled with crisp linen, floral centrepieces and coordinated chair sashes.', pos: '50% 50%' },
  { id: 31, title: 'The stage and aisle', subtitle: 'Grand Processional', text: 'A floral-lined aisle leads guests directly towards the main stage.', pos: '42% 50%' },
  { id: 48, title: 'Dance floor & lighting', subtitle: 'Evening Celebrations', text: 'An illuminated LED dance floor and DJ stage ready for receptions and late-night celebrations.', pos: '50% 45%' },
]

// ── Packages. Confirmed single Special Wedding Package from the venue.
export const packagesConfirmed = true
export const packages = [
  {
    id: 'special-wedding',
    title: 'Special Wedding Package',
    subtitle: 'Weddings · Homecomings · Large Events',
    price: 'From Rs. 4,500',
    priceNote: 'per guest (200+ guests)',
    type: 'Wedding',
    img: 50,
    pos: '50% 50%',
    flyer: 'package-flyer.webp',
    featured: true,
    lead: 'Our all-inclusive package for weddings, homecomings and large events of 200+ guests, hosted in one grand air-conditioned hall with facilities for up to 600 guests.',
    points: [
      'Unlimited Bites',
      'Unlimited Soft Drinks',
      'Unlimited 12 Desserts',
      'Salad Corner',
      'Bread Corner',
      'Soup Corner',
      'DJ Music, Ves Dancers & Welcome Song',
      'All Decorations Including Set Back (Stage Backdrop)',
      'Poruwa Ashtaka & Jayamangala Gatha',
      'Air-Conditioned Room for the Bride & Groom',
      'Free Photo Location',
      '2 Beer Cases Included',
      'Full Banquet Hall Access (Up to 600 Guests)',
      'Dedicated Event Support & Many More Inclusions',
    ],
  },
]

// Smaller events (birthdays, engagements, anniversaries, corporate and other functions) are quoted on request.
export const customPackage = {
  title: 'Custom Packages',
  lead: 'Planning something smaller? Birthdays, engagements, anniversaries, corporate events and other functions each get a package built around your request.',
  points: [
    'Planned around your date and guest count',
    'Choose what you need, nothing you do not',
    'Hall or garden, to suit the event',
    'A personal quote from the venue team',
  ],
}

// ── The full package, transcribed from the venue's "Full Package" poster (Sinhala original kept beside each English line).
// The poster states that everything listed is included. Items marked `check` were read from a low-resolution image:
// confirm the wording with the venue before launch.
export const fullPackage = {
  groups: [
    {
      id: 'decoration',
      title: 'Decoration',
      si: 'සැරසිලි',
      icon: 'Flower2',
      items: [
        { en: 'Poruwa', si: 'පෝරුව' },
        { en: 'Set back (stage backdrop)', si: 'සෙට්බැක් එක' },
        { en: 'Table decorations', si: 'ටේබල් සැරසිලි' },
        { en: 'Main door decorations', si: 'ප්‍රධාන දොර සැරසිලි' },
        { en: 'Oil lamp', si: 'පහන' },
        { en: 'Head table decorations', si: 'හෙඩ් ටේබල් සැරසිලි' },
      ],
    },
    {
      id: 'music',
      title: 'Music, Ceremony & Drinks',
      icon: 'Music',
      items: [
        { en: 'DJ sound', si: 'DJ සවුන්ඩ්' },
        { en: 'Ves dance troupe', si: 'වෙස් නැටුම් කණ්ඩායම' },
        { en: 'Welcome song', si: 'පිළිගැනීමේ ගීතය' },
        { en: 'Jayamangala Gatha', si: 'ජයමංගල ගාථා' },
        { en: 'Poruwa Ashtaka', si: 'පෝරු අෂ්ඨක' },
        { en: 'Cake for the second day only', si: 'දෙවැනි දිනයටම පමණක් කේක් එක', check: true },
        { en: 'Sprite / soda', si: 'ස්පයිඩ් / සෝඩා', check: true },
        { en: '2 beer cases', si: 'බියර් කේස් 2', check: true },
      ],
    },
    {
      id: 'rooms',
      title: 'Ceremony Items & Rooms',
      icon: 'KeyRound',
      items: [
        { en: 'Foot-washing vessel', si: 'පය සෝදන භාජනය' },
        { en: 'Coconut-breaking knife', si: 'පොල් බිඳින පිහිය' },
        { en: 'Heppu', si: 'හෙප්පු' },
        { en: 'Kendiya', si: 'කෙන්ඩිය' },
        { en: 'Cake table', si: 'කේක් ටේබල් එක' },
        { en: 'Wedding cake stand', si: 'වෙඩින් කේක් කූඩ', check: true },
        { en: 'A room to keep belongings', si: 'බඩු බාහිරාදිය තබා ගැනීමට කාමරයක්' },
        { en: 'Air-conditioned room for the bride and groom', si: 'මනාල යුවල සඳහා A/C කාමරයක්' },
        { en: 'Free photo location', si: 'FREE PHOTO LOCATION' },
      ],
    },
    {
      id: 'buffet',
      title: 'On the Buffet',
      icon: 'UtensilsCrossed',
      wide: true,
      items: [
        { en: 'Salad corner' },
        { en: 'Bread corner' },
        { en: 'Soup corner' },
        { en: 'Unlimited bites' },
        { en: 'Unlimited soft drinks' },
        { en: 'Unlimited 12 desserts' },
      ],
    },
  ],
  footnote: { si: 'ඉහත සියල්ලම අනිවාර්යෙන්ම මෙම පැකේජය සඳහා ඇතුලත් වේ.', en: 'Everything listed above is included in this package.' },
}

// ── Outdoor functions. Photographs supplied by the venue, ids 54 to 59.
// Outdoor capacity confirmed by the owner: up to 100 guests.
export const outdoor = {
  capacity: 100,
  photos: {
    arch: { id: 54, pos: '50% 40%', alt: 'Guests walking through a floral arch of red and white flowers under strings of lights', caption: 'The floral entrance arch' },
    aerial: { id: 55, pos: '50% 55%', alt: 'Round tables with red chair bows on the lawn, seen from above under a canopy of string lights and paper lanterns', caption: 'Banquet tables on the lawn, from above' },
    dusk: { id: 56, pos: '50% 60%', alt: 'Dusk dinner on the lawn with tall floral centrepieces beneath a tree hung with warm lights', caption: 'Dusk, before the lights take over' },
    drummers: { id: 58, pos: '45% 45%', alt: 'Bride and groom walking through the garden between Kandyan drummers in lilac turbans', caption: 'A Kandyan drum welcome in the garden' },
    dance: { id: 57, pos: '50% 60%', alt: 'Guests dancing on paving in front of a covered live-band stage with blue lighting', caption: 'The dance floor under the trees' },
    band: { id: 59, pos: '50% 55%', alt: 'Guests in evening wear in front of a live band under a clear-roofed stage with magenta lighting', caption: 'Live band on a clear-roofed stage' },
  },
  features: [
    { icon: 'Trees', title: 'Natural setting', text: 'Palms, shade trees and a landscaped lawn around every table.' },
    { icon: 'Sparkles', title: 'Canopy of lights', text: 'Strings of bulbs and paper lanterns turn the garden to gold at dusk.' },
    { icon: 'Flower2', title: 'Custom event styling', text: 'Floral arches, centrepieces and chair bows in your colours.' },
    { icon: 'Camera', title: 'Photo opportunities', text: 'Arch, fountain and lawn, all within a few steps of your table.' },
    { icon: 'Wind', title: 'Open-air experience', text: 'Fresh air and open sky for a celebration that feels like a garden party.' },
    { icon: 'Music', title: 'Live entertainment', text: 'A covered stage for a band, with space to dance in front of it.' },
    { icon: 'LayoutGrid', title: 'Flexible layouts', text: 'Round tables, a dance floor and a stage, arranged around your guest list.' },
    { icon: 'UtensilsCrossed', title: 'Outdoor buffet', text: 'Dinner served on the lawn, so nobody has to leave the evening.' },
  ],
}

// ── The event buffet. The venue supplies the buffet for its own events only: no restaurant, no outside catering.
// ── Hall page photographs (captioned mosaic). Different from the slider photographs so nothing repeats.
export const hallShots = {
  main: { id: 16, pos: '50% 50%', alt: 'Banquet hall interior with chandeliers and blue ceiling lighting', caption: 'Chandeliers under blue ceiling light' },
  stage: { id: 19, pos: '50% 50%', alt: 'Stage with an arched white backdrop and chaise', caption: 'The stage, dressed for the couple' },
  reception: { id: 32, pos: '50% 55%', alt: 'Reception table beside a curved floral stage', caption: 'A reception table beside the stage' },
  head: { id: 14, pos: '50% 50%', alt: 'Head table with gold skirting and floral garlands', caption: 'The head table' },
  tables: { id: 10, pos: '50% 55%', alt: 'Round banquet tables with red sashed chairs', caption: 'Round tables, sashed and ready' },
  arch: { id: 37, pos: '50% 50%', alt: 'Gold floral arch beside reception tables', caption: 'A gold floral arch' },
}

export const dining = {
  hero: { id: 51, pos: '50% 50%', alt: 'Dessert buffet counter with fruit carvings, cakes and puddings' },
  thumbs: [
    { id: 52, pos: '50% 50%', alt: 'Salad and appetizer buffet counter with carved displays', label: 'Salads & starters' },
    { id: 53, pos: '55% 50%', alt: 'Chafing dishes lined along the main buffet counter', label: 'Hot buffet' },
    { id: 13, pos: '50% 50%', alt: 'Buffet spread with salads and carved displays', label: 'Carved displays' },
    { id: 12, pos: '50% 50%', alt: 'Fresh salad platter arranged in a floral pattern', label: 'Fresh salad platters' },
  ],
  perks: [
    { icon: 'Star', title: 'Quality you can taste', text: 'Dishes prepared with care and good ingredients, so every guest at the table eats well.' },
    { icon: 'Sparkles', title: 'Beautifully presented', text: 'Carved displays, salad platters and dessert counters that look as good as they taste.' },
    { icon: 'UtensilsCrossed', title: 'A buffet for your event', text: 'Served at events held at Kavindu Grand, in the hall or out in the garden.' },
  ],
}

// ── Amenities & facilities. Each line is backed by the venue's poster, its photographs or the owner's brief.
export const facilities = [
  {
    id: 'hall',
    title: 'In the banquet hall',
    note: `One air-conditioned hall, up to ${site.capacity} guests`,
    items: [
      { icon: 'Users', title: `Up to ${site.capacity} guests`, text: 'One grand hall for the ceremony, the feast and the dancing.' },
      { icon: 'Snowflake', title: 'Air-conditioned hall', text: 'A cool, comfortable hall for guests, whatever the weather.' },
      { icon: 'Lamp', title: 'Chandeliers & modern lighting', text: 'Warm gold walls with cool architectural ceiling light.' },
      { icon: 'Flower2', title: 'Custom decorations', text: 'Poruwa, set back, head table and door decorations in the package.' },
      { icon: 'Music', title: 'DJ sound & LED dance floor', text: 'A DJ sound system and an illuminated dance floor.' },
      { icon: 'Heart', title: 'Bridal room', text: 'An air-conditioned room for the bride and groom.' },
      { icon: 'UtensilsCrossed', title: 'Event buffet', text: 'Buffet, dessert and bites counters for large tables.' },
      { icon: 'KeyRound', title: 'Room for belongings', text: 'A room to keep your family’s bags and gifts safe during the event.' },
    ],
  },
  {
    id: 'garden',
    title: 'In the garden',
    note: 'Outdoor functions, up to 100 guests',
    items: [
      { icon: 'Trees', title: 'Natural setting', text: 'A landscaped lawn, palms and shade trees.' },
      { icon: 'Sparkles', title: 'Custom event styling', text: 'Floral arches, centrepieces and string-light canopies.' },
      { icon: 'Music', title: 'Live entertainment', text: 'A covered stage for bands and DJs.' },
      { icon: 'LayoutGrid', title: 'Flexible layouts', text: 'Tables, dance floor and stage arranged to your plan.' },
      { icon: 'UtensilsCrossed', title: 'Outdoor buffet', text: 'Dinner served on the lawn.' },
      { icon: 'Wind', title: 'Open-air experience', text: 'Fresh air and open sky for your guests.' },
    ],
  },
]

export const arrival = {
  parking: { id: 17, pos: '50% 55%', alt: 'A car arriving at the venue entrance', title: 'Parking', text: 'Space to park on site, so guests arrive at the door instead of hunting for a spot.' },
  photo: { id: 42, pos: '50% 50%', alt: 'Sculpted dolphin garden fountain at the venue', title: 'Free photo location', text: 'Your wedding photographs are on us. Use the fountain, the lawn, the columns and the floral arch.', spots: ['Garden fountain', 'Landscaped lawn', 'White columns', 'Floral arch'] },
}

export const steps = [
  { title: 'Visit.', text: 'Walk the garden, the hall and the rooms with us.' },
  { title: 'Choose.', text: 'Pick the date, the setting and the rooms your families need.' },
  { title: 'Celebrate.', text: 'We look after the day while you enjoy it.' },
]

// ── Google reviews. Genuine Google Maps reviews supplied by the venue owner. Text is verbatim.
// Never add reviews here that were not supplied by the owner or copied from the venue's Google listing.
export const reviews = [
  { name: 'Shanake Dissanayake', meta: 'Local Guide, 31 reviews', when: '10 years ago', text: 'Beautyful place , foods and he service are also good. Ideal for night functions!', url: 'https://www.google.com/maps/contrib/104674605089348354216/reviews?hl=en-GB' },
  { name: 'salila shamendra', meta: 'Local Guide, 85 reviews', when: '3 months ago', text: 'Very good banquet hall', url: 'https://www.google.com/maps/contrib/102334396286518173813/reviews?hl=en-GB' },
  { name: 'Janaka Rathnayaka', meta: 'Local Guide, 137 reviews', when: '7 years ago', text: 'Budget wedding hall', url: 'https://www.google.com/maps/contrib/118348566284706183131/reviews?hl=en-GB' },
  { name: 'chaminda Wimalasena', meta: 'Local Guide, 42 reviews', when: '9 years ago', text: 'Spacious parking area. Clean and friendly service.', url: 'https://www.google.com/maps/contrib/105134925445591557859/reviews?hl=en-GB' },
  { name: 'Imesh Heshan', meta: 'Local Guide, 13 reviews', when: '8 years ago', text: 'Such a nice place to celebrate great moments', url: 'https://www.google.com/maps/contrib/112468410368044517704/reviews?hl=en-GB' },
]

// ── FAQ. Answers use verified information only; anything unconfirmed points visitors to the team.
export const faqs = [
  { q: 'Where is Kavindu Grand?', a: 'We are at Weralugama, Kandanegedara Road, Kuliyapitiya 60200. Use the Get directions button on this page to open the route in Google Maps.' },
  { q: 'What are your opening hours?', a: 'We are open daily from 8:00 AM to 10:00 PM. If you would like to see the hall, call ahead so someone is ready to meet you.' },
  { q: 'How many guests can the hall hold?', a: `Kavindu Grand has one main air-conditioned banquet hall, which welcomes up to ${site.capacity} guests. The garden suits outdoor functions for up to 100 guests.` },
  { q: 'How do I check if my date is available?', a: 'Send an enquiry with the form below, message us on WhatsApp or call +94 77 366 8682. Tell us your date and guest count and we will reply with availability.' },
  { q: 'Do you have packages and prices?', a: 'Packages are shaped around your date, guest count and plans, so pricing is shared in a personal quote. Send us an enquiry and we will respond.' },
  { q: 'What kinds of events can I hold here?', a: 'Weddings, wedding receptions, homecomings, engagements, birthday celebrations, corporate events, anniversaries and other private celebrations.' },
  { q: 'Can I visit the hall before booking?', a: 'Call or message us and we will help arrange a time to see the hall and talk through your plans.' },
  { q: 'Do you host outdoor functions?', a: 'Yes. The landscaped garden, with its string lights, covered stage and lawn, is used for outdoor functions. Outdoor functions suit up to 100 guests. Tell us your date and guest count and we will confirm the layout that suits you.' },
  { q: 'What is in the Special Wedding Package?', a: 'It is our all-inclusive package for weddings, homecomings and large events of 200+ guests: full decoration (Poruwa, set back, table, door and head table), a DJ, Ves dancers and a welcome song, Poruwa Ashtaka and Jayamangala Gatha, unlimited bites, soft drinks and 12 desserts, salad, bread and soup corners, a room for the bride and groom, and a free photo location. See the full list on the Packages page.' },
  { q: 'Do you have packages for smaller events?', a: 'Yes. For birthdays, engagements, anniversaries, corporate events and other smaller functions we prepare a custom package based on your request. Tell us your date, guest count and plans and we will send a personal quote.' },
  { q: 'Is there parking, and is there a photo location?', a: 'There is on-site parking for arriving guests, and a free photo location within the venue for wedding couples. Call us and we will show you both when you visit.' },
  { q: 'Can you arrange food, decor or other services?', a: 'The buffet, decoration and a DJ are part of the wedding package, and other events are quoted on request. For anything else, contact us with what you need and the team will confirm what is available for your event.' },
]

// ── Editorial quotes, reused across pages.
export const quotes = {
  gathering: 'Where every gathering becomes a cherished memory.',
  beginning: 'Every celebration deserves a beautiful beginning.',
  memories: 'Moments become memories. Let us make yours unforgettable.',
  timeless: 'Where meaningful moments meet timeless elegance.',
  setting: 'A beautiful setting for the moments that matter most.',
  together: 'Celebrate together. Remember forever.',
  story: 'Your story deserves a setting as special as the moment.',
}