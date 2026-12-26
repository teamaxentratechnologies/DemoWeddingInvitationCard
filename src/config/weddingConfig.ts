/**
 * Centralized Wedding Invitation Configuration
 * ---------------------------------------------------------------------------
 * Replace any detail below to customize the entire digital invitation for
 * a new couple without editing individual UI components.
 */

export interface WeddingEvent {
  id: string;
  order: string;
  name: string;
  subtitle: string;
  dateLabel: string;
  timeLabel: string;
  startIso: string; // Local IST offset included for accurate calendar exports
  endIso: string;
  venue: string;
  address: string;
  theme: string;
  dressCode: string;
  description: string;
  image: string;
  imageAlt: string;
  mapsQuery: string;
  accentTone: 'marigold' | 'sage' | 'burgundy' | 'gold' | 'blush';
}

export interface StoryMilestone {
  id: string;
  chapter: string;
  date: string;
  title: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Portraits' | 'Ceremonies' | 'Moments';
  image: string;
  imageAlt: string;
  aspectClass: string;
  objectPosition?: string;
}

export interface FamilySide {
  sideLabel: string;
  parents: string[];
  ancestralNote: string;
  grandparents?: string;
}

const IMAGES = {
  heroBackdrop: '/src/assets/images/wedding_hero_backdrop_1798299447829.jpg',
  couplePortrait: '/src/assets/images/couple_royal_portrait_1798299447408.jpg',
  haldi: '/src/assets/images/event_haldi_celebration_1798299450458.jpg',
  mehendi: '/src/assets/images/event_mehendi_garden_1798299451062.jpg',
  sangeet: '/src/assets/images/event_sangeet_palace_1798299450746.jpg',
  mandap: '/src/assets/images/event_wedding_mandap_1798299450807.jpg',
} as const;

export const weddingConfig = {
  couple: {
    groomFirst: 'Aarav',
    groomLast: 'Sharma',
    groomFull: 'Aarav Sharma',
    groomBio:
      'An architect drawn to heritage courtyards, morning coffee, and quiet conversations that linger past dusk.',
    brideFirst: 'Ananya',
    brideLast: 'Deshmukh',
    brideFull: 'Ananya Deshmukh',
    brideBio:
      'A classical violinist and designer who finds beauty in handwritten letters, jasmine gardens, and timeless craft.',
    monogram: 'A & A',
    hashtag: '#AaravAndAnanya',
    openingLine:
      'Together with our families, we invite you to celebrate our wedding.',
    invitationSubline:
      'Three days of warmth, sacred vows, music, and joyous togetherness in the heart of Pune.',
    romanceQuote:
      'Two families, one timeless promise — written in light, laughter, and the quiet certainty of home.',
    portrait: IMAGES.couplePortrait,
    portraitAlt:
      'Aarav Sharma and Ananya Deshmukh standing beneath a carved sandstone palace archway at golden hour',
    heroBackdrop: IMAGES.heroBackdrop,
    heroBackdropAlt:
      'Illuminated heritage Indian palace courtyard at twilight adorned with ivory jasmine, brass diyas, and a calm reflection pool',
  },

  date: {
    weddingDateIso: '2027-02-15T11:00:00+05:30',
    displayDate: '15 February 2027',
    dayOfWeek: 'Monday',
    celebrationSpan: '13 — 15 February 2027',
    city: 'Pune, Maharashtra',
    muhurat: '11:00 AM IST',
  },

  families: {
    invocation: 'With the blessings of the Almighty & our beloved elders',
    groom: {
      sideLabel: "Groom's Family",
      parents: ['Mr. Rajesh Sharma', 'Mrs. Sunita Sharma'],
      grandparents: 'Grandson of Late Shri Govind Sharma & Smt. Kamla Sharma',
      ancestralNote: 'New Delhi & Pune',
    } satisfies FamilySide,
    bride: {
      sideLabel: "Bride's Family",
      parents: ['Mr. Suresh Deshmukh', 'Mrs. Meera Deshmukh'],
      grandparents: 'Granddaughter of Shri Vinayak Deshmukh & Smt. Sharda Deshmukh',
      ancestralNote: 'Pune, Maharashtra',
    } satisfies FamilySide,
  },

  events: [
    {
      id: 'haldi',
      order: '01',
      name: 'Haldi Ceremony',
      subtitle: 'Sun-kissed blessings & turmeric glow',
      dateLabel: '13 February 2027',
      timeLabel: '10:00 AM',
      startIso: '2027-02-13T10:00:00+05:30',
      endIso: '2027-02-13T13:00:00+05:30',
      venue: 'Royal Garden, Pune',
      address: 'Koregaon Park Annexe, Royal Garden Courtyard, Pune 411001',
      theme: 'Yellow and floral',
      dressCode: 'Marigold yellow, ivory linen, and delicate floral accents',
      description:
        'Begin the wedding festivities amidst cascading marigold garlands, hammered brass urlis, folk rhythms, and joyous showers of turmeric and petals under the morning sky.',
      image: IMAGES.haldi,
      imageAlt: 'Sunlit palace courtyard decorated with cascading yellow marigold garlands and brass urli bowls for Haldi',
      mapsQuery: 'Royal Garden Koregaon Park Pune Maharashtra India',
      accentTone: 'marigold',
    },
    {
      id: 'mehendi',
      order: '02',
      name: 'Mehendi Ceremony',
      subtitle: 'Intricate henna, jasmine & afternoon melodies',
      dateLabel: '13 February 2027',
      timeLabel: '05:00 PM',
      startIso: '2027-02-13T17:00:00+05:30',
      endIso: '2027-02-13T20:30:00+05:30',
      venue: 'Royal Garden, Pune',
      address: 'Botanical Heritage Pavilion, Royal Garden, Pune 411001',
      theme: 'Green and traditional',
      dressCode: 'Sage green, emerald silk, and traditional embroidered wear',
      description:
        'As dusk softens over the garden pavilion, gather beneath sage canopies and fragrant mogra strings for artisanal henna, masala chai, and acoustic classical melodies.',
      image: IMAGES.mehendi,
      imageAlt: 'Heritage garden pavilion draped in sage green silk canopies, jasmine strings, and brass lanterns for Mehendi',
      mapsQuery: 'Royal Garden Koregaon Park Pune Maharashtra India',
      accentTone: 'sage',
    },
    {
      id: 'sangeet',
      order: '03',
      name: 'Sangeet Night',
      subtitle: 'Music, dance & candlelit celebration',
      dateLabel: '14 February 2027',
      timeLabel: '07:00 PM',
      startIso: '2027-02-14T19:00:00+05:30',
      endIso: '2027-02-14T23:30:00+05:30',
      venue: 'Grand Celebration Hall, Pune',
      address: 'Mundhwa Heritage Avenue, Grand Celebration Hall, Pune 411036',
      theme: 'Music, dance and celebration',
      dressCode: 'Deep burgundy, champagne gold, and regal evening couture',
      description:
        'Beneath crystal chandeliers and velvet drapery, raise a toast as both families take the floor for an unforgettable evening of choreography, live vocals, and celebration.',
      image: IMAGES.sangeet,
      imageAlt: 'Grand Sangeet ballroom illuminated by crystal chandeliers, deep burgundy velvet drapes, and floral arrangements',
      mapsQuery: 'Grand Celebration Hall Mundhwa Pune Maharashtra India',
      accentTone: 'burgundy',
    },
    {
      id: 'wedding',
      order: '04',
      name: 'Wedding Ceremony',
      subtitle: 'The sacred pheras & royal union',
      dateLabel: '15 February 2027',
      timeLabel: '11:00 AM',
      startIso: '2027-02-15T11:00:00+05:30',
      endIso: '2027-02-15T14:30:00+05:30',
      venue: 'Royal Palace Convention, Pune',
      address: 'Bund Garden Palace Road, Royal Palace Convention, Pune 411001',
      theme: 'Traditional royal wedding',
      dressCode: 'Traditional silk sarees, lehengas, bandhgalas, and royal sherwanis',
      description:
        'Witness the auspicious Baraat, Varmala, and sacred Saat Pheras beneath a brass-and-sandstone mandap crowned with ivory roses, crimson orchids, and temple bells.',
      image: IMAGES.mandap,
      imageAlt: 'Royal Indian wedding mandap overlooking a palace terrace at dusk with ivory roses and temple bells',
      mapsQuery: 'Bund Garden Road Pune Maharashtra India',
      accentTone: 'gold',
    },
    {
      id: 'reception',
      order: '05',
      name: 'Reception',
      subtitle: 'An elegant evening to toast forever',
      dateLabel: '15 February 2027',
      timeLabel: '07:00 PM',
      startIso: '2027-02-15T19:00:00+05:30',
      endIso: '2027-02-15T23:00:00+05:30',
      venue: 'Grand Celebration Hall, Pune',
      address: 'Mundhwa Heritage Avenue, Grand Celebration Hall, Pune 411036',
      theme: 'Elegant evening celebration',
      dressCode: 'Formal cocktail, champagne tones, blush pastels, and classic tuxedos',
      description:
        'Conclude the festivities with candlelit dining, heartfelt speeches, and warm congratulations as Aarav and Ananya step into their new chapter as husband and wife.',
      image: IMAGES.heroBackdrop,
      imageAlt: 'Candlelit palace courtyard reflecting brass diyas and warm evening celebration lights',
      mapsQuery: 'Grand Celebration Hall Mundhwa Pune Maharashtra India',
      accentTone: 'blush',
    },
  ] satisfies WeddingEvent[],

  story: [
    {
      id: 'first-meeting',
      chapter: 'Chapter I',
      date: 'October 2022',
      title: 'First Meeting',
      location: 'Kala Ghoda, Mumbai',
      description:
        'An autumn exhibition of heritage textiles brought two strangers beneath the same arched veranda during an unexpected monsoon shower.',
      image: IMAGES.haldi,
      imageAlt: 'Warm sunlit heritage archway reminding of their first meeting',
      imagePosition: 'center',
    },
    {
      id: 'first-conversation',
      chapter: 'Chapter II',
      date: 'December 2022',
      title: 'First Conversation',
      location: 'Koregaon Park, Pune',
      description:
        'A polite coffee meant for twenty minutes unfolded into four hours of shared travel sketches, classical playlists, and effortless laughter.',
      image: IMAGES.mehendi,
      imageAlt: 'Quiet botanical pavilion evoking their first long afternoon conversation',
      imagePosition: 'center',
    },
    {
      id: 'beginning',
      chapter: 'Chapter III',
      date: 'August 2023',
      title: 'The Beginning of Forever',
      location: 'Lonavala Hills',
      description:
        'Amidst mist-drenched hills and warm brass lanterns, friendship turned quietly into devotion, and both families welcomed the bond with open arms.',
      image: IMAGES.heroBackdrop,
      imageAlt: 'Golden evening lights across a serene courtyard',
      imagePosition: 'right center',
    },
    {
      id: 'proposal',
      chapter: 'Chapter IV',
      date: 'February 2026',
      title: 'The Proposal',
      location: 'Udaipur Terrace',
      description:
        'As dusk painted the lake in champagne gold and temple bells echoed softly across the water, Aarav knelt with an heirloom ring and asked a single question.',
      image: IMAGES.sangeet,
      imageAlt: 'Candlelit ballroom symbolizing the romantic proposal evening',
      imagePosition: 'center',
    },
    {
      id: 'the-wedding',
      chapter: 'Chapter V',
      date: '15 February 2027',
      title: 'The Wedding',
      location: 'Royal Palace Convention, Pune',
      description:
        'Surrounded by everyone we cherish, we begin our lifelong journey — honored by tradition, carried by music, and sealed with your blessings.',
      image: IMAGES.couplePortrait,
      imageAlt: 'Aarav and Ananya in regal wedding attire under a carved archway',
      imagePosition: 'center 22%',
    },
  ] satisfies StoryMilestone[],

  gallery: [
    {
      id: 'g1',
      title: 'Under the Sandstone Arch',
      caption: 'A quiet golden-hour portrait in ivory silk and deep burgundy velvet.',
      category: 'Portraits',
      image: IMAGES.couplePortrait,
      imageAlt: 'Couple portrait under carved sandstone arch',
      aspectClass: 'aspect-[3/4]',
      objectPosition: 'center 20%',
    },
    {
      id: 'g2',
      title: 'Twilight Reflection Courtyard',
      caption: 'Hundreds of brass diyas glowing softly before the evening celebration.',
      category: 'Moments',
      image: IMAGES.heroBackdrop,
      imageAlt: 'Palace courtyard reflecting glowing diyas at twilight',
      aspectClass: 'aspect-[16/10]',
      objectPosition: 'center',
    },
    {
      id: 'g3',
      title: 'Morning Marigolds',
      caption: 'Cascading garlands and hammered urlis awaiting the Haldi blessings.',
      category: 'Ceremonies',
      image: IMAGES.haldi,
      imageAlt: 'Marigold garlands and brass urli bowls at Haldi venue',
      aspectClass: 'aspect-[4/3]',
      objectPosition: 'center',
    },
    {
      id: 'g4',
      title: 'The Sacred Mandap',
      caption: 'Carved brass pillars adorned with garden roses at dusk.',
      category: 'Ceremonies',
      image: IMAGES.mandap,
      imageAlt: 'Royal wedding mandap at sunset',
      aspectClass: 'aspect-[16/10]',
      objectPosition: 'center',
    },
    {
      id: 'g5',
      title: 'Jasmine & Sage Pavilion',
      caption: 'An intimate garden corner framed in mogra strings and lanterns.',
      category: 'Moments',
      image: IMAGES.mehendi,
      imageAlt: 'Green silk Mehendi pavilion with jasmine strings',
      aspectClass: 'aspect-[4/3]',
      objectPosition: 'center',
    },
    {
      id: 'g6',
      title: 'Chandeliers & Velvet',
      caption: 'Setting the stage for our candlelit Sangeet night in Pune.',
      category: 'Ceremonies',
      image: IMAGES.sangeet,
      imageAlt: 'Crystal chandelier Sangeet ballroom',
      aspectClass: 'aspect-[16/10]',
      objectPosition: 'center',
    },
  ] satisfies GalleryItem[],

  venue: {
    name: 'Royal Palace Convention, Pune',
    addressLine1: 'Bund Garden Palace Road, Sangamwadi',
    addressLine2: 'Pune, Maharashtra 411001, India',
    landmark: 'Opposite Heritage Botanical Precinct, 15 minutes from Pune Airport',
    phone: '+91 98200 12345',
    parking: 'Complimentary valet parking available at Gate 1 & Gate 2',
    accommodations: 'Reserved guest suites available at nearby boutique hotels for outstation guests.',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bund+Garden+Road+Pune+Maharashtra+411001',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Bund+Garden+Road,+Pune,+Maharashtra+411001,+India&t=&z=14&ie=UTF8&iwloc=&output=embed',
    primaryImage: IMAGES.mandap,
    secondaryImage: IMAGES.heroBackdrop,
  },

  rsvp: {
    /**
     * Configure your WhatsApp number in international format (digits only, no '+').
     * Example: 919820012345 for +91 98200 12345
     */
    whatsappNumber: '919820012345',
    replyByDate: '15 January 2027',
    contactDisplay: '+91 98200 12345',
  },

  music: {
    /**
     * Optionally supply a royalty-free MP3 URL below.
     * When left empty, the site uses its built-in gentle Web Audio API
     * Indian classical tanpura & soft bansuri-inspired ambient synthesizer.
     */
    audioUrl: '',
    trackTitle: 'Raga Yaman — Ambient Prelude',
  },
} as const;
