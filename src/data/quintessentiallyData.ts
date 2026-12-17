import type {
  CapabilityComparisonRow,
  ConciergeRequest,
  DivisionItem,
  EnquiryTeamId,
  GlobalOffice,
  MemberCalendarEvent,
  MembershipTier,
  NotedArticle,
  ServiceCardItem,
  ShowcaseSlide,
} from '../types/quintessentially';

export const HERO_IMAGE = '/src/assets/images/hero_mayfair_salon_1797432330218.jpg';
export const TRAVEL_IMAGE = '/src/assets/images/travel_mediterranean_yacht_1797432328680.jpg';
export const ESTATES_IMAGE = '/src/assets/images/estates_heritage_residence_1797432329888.jpg';
export const EVENTS_IMAGE = '/src/assets/images/events_private_dining_1797432328982.jpg';
export const NOTED_IMAGE = '/src/assets/images/noted_contemporary_gallery_1797432329912.jpg';

export const EDITORIAL_SLIDES: ShowcaseSlide[] = [
  {
    id: 'slide-london-restaurants',
    title: 'New London restaurants',
    excerpt:
      'It’s here: our monthly digest of every new drinking and dining spot to have on your radar.',
    image: EVENTS_IMAGE,
    imageAlt: 'Candlelit private dining table inside a refined European setting.',
    articleSlug: 'new-restaurants-in-london',
  },
  {
    id: 'slide-nyc-nye',
    title: '12 exclusive New Year’s Eve tasting menus in NYC',
    excerpt:
      'Plenty of bubbly, heaps of caviar, towering cakes… These are the NYC restaurants ringing in 2027 in style this NYE.',
    image: HERO_IMAGE,
    imageAlt: 'Intimate lounge and evening hospitality salon.',
    articleSlug: '12-exclusive-new-years-eve-tasting-menus-in-nyc',
  },
  {
    id: 'slide-london-nye',
    title: 'London’s most stylish New Year’s Eve celebrations',
    excerpt:
      'From black-tie bashes to debaucherous dos, these are London’s top spots for celebration this 31st December.',
    image: NOTED_IMAGE,
    imageAlt: 'Contemporary architectural gallery setting prepared for evening reception.',
    articleSlug: 'best-new-years-eve-events-2026-london',
  },
  {
    id: 'slide-winter-terraces',
    title: '12 winter terrace takeovers in London',
    excerpt:
      'On the twelfth day of Christmas, my true love gave to me… twelve festive terraces. Read on to eat, drink and be merry.',
    image: ESTATES_IMAGE,
    imageAlt: 'Architectural residence with tall French doors and warm evening light.',
    articleSlug: 'best-winter-terrace-pop-ups-london',
  },
];

export const MEMBERSHIP_SERVICES_CARDS: ServiceCardItem[] = [
  {
    id: 'travel',
    title: 'Travel',
    description:
      'Our award-winning in-house travel agency comprises a specialist team well-versed in crafting individualised itineraries to meet any and all travel dreams.',
    image: TRAVEL_IMAGE,
    imageAlt: 'Motor yacht anchored in a tranquil Mediterranean bay at golden hour.',
    targetPage: 'services',
    divisionId: 'travel',
  },
  {
    id: 'restaurants',
    title: 'Restaurants & nightlife',
    description:
      'Relationships with the world’s best chefs and restaurants enable exclusive dining opportunities and special new discoveries.',
    image: EVENTS_IMAGE,
    imageAlt: 'Candlelit evening table prepared for private fine dining.',
    targetPage: 'services',
    divisionId: 'restaurants',
  },
  {
    id: 'exclusive-access',
    title: 'Exclusive access',
    description:
      'Make the most of what life has to offer: receive unprecedented access to coveted global happenings, from sport to entertainment to art.',
    image: NOTED_IMAGE,
    imageAlt: 'Private contemporary gallery open for exclusive viewing.',
    targetPage: 'services',
    divisionId: 'exclusive-access',
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle services',
    description:
      'Relieve the stress of the day-to-day with assistance in everything practical and banal to alleviate the pressures of everyday life.',
    image: HERO_IMAGE,
    imageAlt: 'Mayfair salon offering private concierge consultation.',
    targetPage: 'services',
    divisionId: 'lifestyle',
  },
  {
    id: 'estates',
    title: 'Real estate',
    description:
      'Property sales, purchases, home management, renting and leasing are just a few of Quintessentially Estates’ expert services.',
    image: ESTATES_IMAGE,
    imageAlt: 'Sunlit European heritage apartment salon with herringbone oak parquet.',
    targetPage: 'services',
    divisionId: 'estates',
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'Our in-house expert advisory team can assist with each phase of education to maximise every student’s individual potential.',
    image: NOTED_IMAGE,
    imageAlt: 'Architectural interior representing Quintessentially Education advisory.',
    targetPage: 'services',
    divisionId: 'education',
  },
  {
    id: 'art',
    title: 'Art',
    description:
      'In addition to receiving complimentary access to the world’s most prestigious art fairs, such as Frieze, The Armory, and Art Basel, Quintessentially offers a comprehensive advisory service for collectors.',
    image: NOTED_IMAGE,
    imageAlt: 'Contemporary art gallery displaying sculpture under daylight.',
    targetPage: 'services',
    divisionId: 'art',
  },
  {
    id: 'weddings',
    title: 'Weddings',
    description:
      'We are expert at planning all types of weddings, big and small, from intimate local ceremonies to expansive destination-oriented events.',
    image: EVENTS_IMAGE,
    imageAlt: 'Private European stone orangery dressed for a milestone celebration.',
    targetPage: 'services',
    divisionId: 'weddings',
  },
];

export const BUSINESS_SERVICES_CARDS: ServiceCardItem[] = [
  {
    id: 'corp-membership',
    title: 'Corporate membership',
    description:
      'Bespoke, comprehensive luxury lifestyle management by designated corporate lifestyle managers who grant senior management teams unlimited access to every aspect of our offering.',
    image: ESTATES_IMAGE,
    imageAlt: 'Sunlit architectural salon representing corporate concierge membership.',
    targetPage: 'corporate',
  },
  {
    id: 'brand-experiences',
    title: 'Brand events & experiences',
    description:
      'Quintessentially Experiences builds lasting connections between luxury businesses and high-value audiences by leading the way in events & experience strategy, activations & events, guest management & experiences, and incentives & rewards.',
    image: TRAVEL_IMAGE,
    imageAlt: 'Coastal Mediterranean yacht backdrop for bespoke brand hospitality.',
    targetPage: 'experiences',
  },
  {
    id: 'private-events',
    title: 'Private events',
    description:
      'We provide end-to-end event and party planning for clients seeking a truly bespoke service. With offices worldwide, we create legendary events through unrivalled access to new and unique offerings in the farthest-reaching corners of the world.',
    image: EVENTS_IMAGE,
    imageAlt: 'Evening candlelit hospitality produced by Quintessentially.',
    targetPage: 'services',
    divisionId: 'events',
  },
];

export const MEMBER_TESTIMONIALS: string[] = [
  '‘A very hastily written note to say thank you for my delightful bouquet which arrived today - such a lovely surprise. Thank you both and thank you for continuing to introduce into such interesting dining venues and tickets to great events. Our son treated me to the Wimbledon final last week and it was such an occasion! The atmosphere was electric. Thank you again for your kindness.’',
  '‘Quintessentially has become an integral and indispensable part of my life – both professionally and personally.’',
  '‘We wanted to take a moment to express our heartfelt gratitude to you for your tireless efforts in making our trip truly exceptional. Your remarkable skill in planning our itinerary was so impressive, and your care and dedication in putting together our schedule were immensely appreciated. We firmly believe our trip wouldn’t have gone as smoothly as it did without your expertise.’',
  '‘Just a quick message to thank you both for your help with the Paris trip. It was excellent, not least finding a message from you in our room when we arrived. Seriously, everything went like clockwork and we are both very grateful. Next one New York - cannot wait.’',
  '‘Sincerest thanks for all your work in delivering what is definitely the trip of a lifetime (albeit we are not even half way!). Our hotels have been great and transfers seamless. Currently we are in the stunning unique Silky Oaks, a great recommendation and the trip is going great so far.’',
  '‘I don’t know who you called or what you said to them, but we had the most incredible hotel suite I’ve ever checked into in my entire life. I think it’s bigger than my house. Thank you so much!’',
  '‘Having this membership is the best money I spend every year. Thank you for all your help!’',
  '‘Quintessentially arranged the most wonderful trip to Saudi Arabia during which we experienced the magic of the country from the fascinating heritage of Jedda and Al Ula to the bustling energy of Riyadh. Their attention to detail, quality of support on the ground, and special access to sites ensured it couldn’t have been more perfect, and of course not forgetting their superb hotel and restaurant recommendations.’',
  '‘I’m extremely relaxed with my lifestyle manager because I know that anything I need will be looked after. He is on top of all my requests, and I always look forward to planning my trips with him organising everything for me.’',
  '‘Quintessentially is responsible for my sheer existence. I could not do my job or live my life without them.’',
  '‘Joining Quintessentially has been one of the best decisions we have ever made. It has proved to be everything we hoped it would be and so much more.’',
  '‘Really appreciate you and all you have meant for us as a business. The service and care you bring is priceless.’',
];

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'travel',
    index: '01',
    title: 'Travel',
    subtitle: 'Award-Winning In-House Travel Agency',
    summary:
      'Individualised itineraries, preferred global hotel partnerships, private aviation, and Mediterranean yacht charters.',
    description:
      'Our award-winning in-house travel agency comprises a specialist team well-versed in crafting individualised itineraries to meet any and all travel dreams. From last-minute private jet charters to multi-week island passages and complimentary VIP hotel privileges, every arrival is choreographed discreetly.',
    capabilities: [
      'Bespoke round-the-world and multi-destination itineraries',
      'Private jet, helicopter, and superyacht charter coordination',
      'VIP amenities, upgrades, and direct hotel general manager access',
      'Off-market private villas, alpine chalets, and island buyouts',
    ],
    image: TRAVEL_IMAGE,
    imageAlt: 'Motor yacht anchored in a quiet Mediterranean cove at golden hour',
    representativeRequest:
      'Seven-night crewed yacht charter between Positano, Capri, and Ponza with private transfers.',
  },
  {
    id: 'restaurants',
    index: '02',
    title: 'Restaurants & nightlife',
    subtitle: 'Global Dining & Private Members’ Clubs',
    summary:
      'Direct relationships with the world’s best chefs, sommeliers, and late-night rooms for impossible tables.',
    description:
      'Relationships with the world’s best chefs and restaurants enable exclusive dining opportunities and special new discoveries. Whether securing prime-time seatings at Michelin-starred dining rooms or arranging private cellar tastings and reciprocal club introductions, our desk opens closed doors.',
    capabilities: [
      'Priority dining allocations in London, New York, Paris & Tokyo',
      'Private dining rooms, chef’s counters, and full-restaurant buyouts',
      'Rare cellar tastings and bespoke sommelier pairings',
      'Reciprocal introductions to leading private members’ clubs',
    ],
    image: EVENTS_IMAGE,
    imageAlt: 'Candlelit private table prepared for evening dining',
    representativeRequest:
      'Prime-time corner table for four in Mayfair followed by private members’ lounge entry.',
  },
  {
    id: 'exclusive-access',
    index: '03',
    title: 'Exclusive access',
    subtitle: 'Sport, Entertainment, Fashion & Culture',
    summary:
      'Unprecedented entry to sold-out global happenings, red carpets, major sporting finals, and cultural previews.',
    description:
      'Make the most of what life has to offer: receive unprecedented access to coveted global happenings, from sport to entertainment to art. Our specialists hold direct allocations for Wimbledon Centre Court, Monaco Grand Prix paddock hospitality, Paris Fashion Week, and premier gala evenings.',
    capabilities: [
      'Premier sporting hospitality at Wimbledon, Formula 1, and The Masters',
      'Front-row Fashion Week access and private atelier appointments',
      'Film festival premieres, awards ceremonies, and private backstage passes',
      'Curated global member calendar across major cultural moments',
    ],
    image: NOTED_IMAGE,
    imageAlt: 'Quiet contemporary gallery representing exclusive cultural access',
    representativeRequest:
      'Two debenture seats for Wimbledon Men’s Singles Final with private hospitality access.',
  },
  {
    id: 'lifestyle',
    index: '04',
    title: 'Lifestyle services',
    subtitle: '24/7 Everyday Personal Assistance',
    summary:
      'Alleviating the pressures of everyday life—from rare gifting and household staffing to personal shopping and logistics.',
    description:
      'Relieve the stress of the day-to-day with assistance in everything practical and banal to alleviate the pressures of everyday life. Your dedicated Lifestyle Manager acts as a seamless extension of your private office—handling courier logistics, archival timepiece sourcing, wellness appointments, and seasonal household calendars.',
    capabilities: [
      'Discreet sourcing of rare gifts, timepieces, and limited editions',
      'Private wellness, specialist medical, and longevity introductions',
      'Household staffing, chauffeur services, and personal security coordination',
      'Dedicated 24/7/365 support across more than thirty languages',
    ],
    image: HERO_IMAGE,
    imageAlt: 'Mayfair salon representing dedicated one-to-one lifestyle management',
    representativeRequest:
      'Source an archival limited-edition gift wrapped and hand-delivered in Geneva within 24 hours.',
  },
  {
    id: 'estates',
    index: '05',
    title: 'Real estate',
    subtitle: 'Quintessentially Estates & Home Management',
    summary:
      'Off-market residential acquisition, seasonal leasing, international relocation, and turnkey estate stewardship.',
    description:
      'Property sales, purchases, home management, renting and leasing are just a few of Quintessentially Estates’ expert services. Representing discerning private buyers and family offices, we unlock discreet off-market residences and provide year-round property management.',
    capabilities: [
      'Off-market residential search & acquisition mandates globally',
      'Short and long-term seasonal rentals in London, Paris, Monaco, and NYC',
      'Turnkey vacant property management and pre-arrival preparation',
      'International family relocation and architectural project oversight',
    ],
    image: ESTATES_IMAGE,
    imageAlt: 'Sunlit European heritage apartment with tall French windows',
    representativeRequest:
      'Off-market townhouse search in Marylebone or Mayfair with full management handover.',
  },
  {
    id: 'education',
    index: '06',
    title: 'Education',
    subtitle: 'Academic Placement & Family Advisory',
    summary:
      'Independent guidance through every academic phase—from British and Swiss boarding schools to Ivy League admissions.',
    description:
      'Our in-house expert advisory team can assist with each phase of education to maximise every student’s individual potential. Supporting international families through relocation and long-term academic planning, we coordinate school shortlists, private campus visits, specialist tutoring, and university strategy.',
    capabilities: [
      'UK, Swiss, and US independent school & university admissions advice',
      'Bespoke one-to-one academic tutoring and interview preparation',
      'International relocation schooling transitions',
      'Curated summer academic and cultural enrichment programmes',
    ],
    image: NOTED_IMAGE,
    imageAlt: 'Minimalist architectural corridor representing Quintessentially Education',
    representativeRequest:
      'Private campus visits and admissions roadmap for Swiss and UK boarding schools.',
  },
  {
    id: 'art',
    index: '07',
    title: 'Art',
    subtitle: 'Art Advisory & VIP Fair Access',
    summary:
      'Complimentary access to Art Basel, Frieze, and The Armory alongside comprehensive collector advisory.',
    description:
      'In addition to receiving complimentary access to the world’s most prestigious art fairs, such as Frieze, The Armory, and Art Basel, Quintessentially offers a comprehensive advisory service for collectors—covering acquisition strategy, artist studio visits, conservation, and collection logistics.',
    capabilities: [
      'VIP First Choice passes at Art Basel, Frieze, and TEFAF Maastricht',
      'After-hours private museum and collector foundation viewings',
      'Acquisition guidance, valuation, and auction representation',
      'Climate-controlled shipping, framing, and collection curation',
    ],
    image: NOTED_IMAGE,
    imageAlt: 'Contemporary gallery interior with natural limestone light',
    representativeRequest:
      'Private morning tour at Fondation Beyeler during Art Basel week prior to public entry.',
  },
  {
    id: 'weddings',
    index: '08',
    title: 'Weddings',
    subtitle: 'Intimate Ceremonies to Destination Celebrations',
    summary:
      'Full-service creative direction and logistics for landmark weddings in historic estates worldwide.',
    description:
      'We are expert at planning all types of weddings, big and small, from intimate local ceremonies to expansive destination-oriented events. Our dedicated wedding producers oversee venue scouting, floral architecture, Michelin catering, live entertainment, and multi-day guest hospitality.',
    capabilities: [
      'Access to historic palazzos, vineyards, châteaux, and private islands',
      'Full aesthetic direction, architectural staging, and lighting design',
      'Dedicated guest concierge, private transfers, and accommodation buyouts',
      'Discreet security, NDA protocols, and international vendor management',
    ],
    image: EVENTS_IMAGE,
    imageAlt: 'Candlelit stone orangery arranged for an intimate dinner celebration',
    representativeRequest:
      'Three-day destination wedding celebration in Tuscany for 90 international guests.',
  },
  {
    id: 'events',
    index: '09',
    title: 'Private events',
    subtitle: 'End-to-End Global Event Production',
    summary:
      'Concept-to-curtain party planning and milestone celebrations in the farthest-reaching corners of the world.',
    description:
      'We provide end-to-end event and party planning for clients seeking a truly bespoke service. With offices worldwide, we create legendary events through unrivalled access to new and unique offerings in the farthest-reaching corners of the world.',
    capabilities: [
      'Milestone birthday celebrations, private dinners, and seasonal galas',
      'Global talent booking, private concerts, and culinary collaborations',
      'Architectural spatial design and bespoke production',
      'End-to-end VIP guest management and private travel integration',
    ],
    image: EVENTS_IMAGE,
    imageAlt: 'Evening hospitality inside a historic European venue',
    representativeRequest:
      'Private 50th anniversary dinner inside a historic London townhouse with bespoke tasting menu.',
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'private',
    name: 'Private membership',
    audience: 'For Discerning Individuals',
    summary:
      'Bespoke concierge and lifestyle management services for discerning individuals seeking highly personalised, one-to-one attention, access to the inaccessible, and the invaluable gift of time.',
    highlights: [
      'Dedicated Lifestyle Manager backed by our 24/7/365 global team',
      'Priority dining reservations and reciprocal private club access',
      'In-house Quintessentially Travel planning with VIP hotel privileges',
      'Invitations to exclusive member gatherings worldwide',
    ],
    consultationNote: 'Available via private application and annual subscription.',
  },
  {
    id: 'elite',
    name: 'Elite & bespoke',
    audience: 'For Principals & Multi-Residence Households',
    summary:
      'Our flagship personal level featuring a senior Lifestyle Director, proactive annual calendar management, and seamless coordination across residences and aviation.',
    highlights: [
      'Senior Lifestyle Director with ultra-low member-to-manager ratio',
      'Proactive seasonal planning across residences and yachting calendars',
      'Direct access to Estates, Education, Weddings, and Art Advisory',
      'Priority hospitality allocations at global sporting finals and galas',
    ],
    consultationNote: 'Strictly limited capacity; terms structured during private consultation.',
  },
  {
    id: 'corporate',
    name: 'Corporate membership',
    audience: 'For Brands, Banks & Executive Teams',
    summary:
      'Extending our service beyond individuals, we leverage our unique positioning to help brands and businesses better serve and connect with their audiences and staff.',
    highlights: [
      'Designated corporate lifestyle managers for senior leadership teams',
      'White-label and co-branded VIC client loyalty programmes',
      'Turnkey global hospitality and Quintessentially Experiences activations',
      'Dedicated commercial governance and reporting',
    ],
    consultationNote: 'Tailored commercial structuring for executive teams and client portfolios.',
  },
];

export const COMPARISON_ROWS: CapabilityComparisonRow[] = [
  {
    feature: '24/7/365 Global Concierge Desk',
    privateTier: 'Included across our global offices',
    eliteTier: 'Priority routing & senior director',
    corporateTier: 'Dedicated branded or co-branded desk',
  },
  {
    feature: 'Dedicated Lifestyle Manager',
    privateTier: 'Assigned specialist',
    eliteTier: 'Senior Director + support pod',
    corporateTier: 'Account Director + specialist team',
  },
  {
    feature: 'Travel, Aviation & Yachting',
    privateTier: 'Full itinerary & VIP hotel perks',
    eliteTier: 'Proactive multi-stop & charter planning',
    corporateTier: 'Executive & VIP client travel desk',
  },
  {
    feature: 'Estates, Education & Art Advisory',
    privateTier: 'On-demand specialist access',
    eliteTier: 'Integrated advisory & retainers',
    corporateTier: 'Available for premium client tiers',
  },
  {
    feature: 'Global Event & Hospitality Access',
    privateTier: 'Member invitations & ticketing',
    eliteTier: 'Priority box & private table allocations',
    corporateTier: 'Custom hospitality & VIC programmes',
  },
];

export const NOTED_ARTICLES: NotedArticle[] = [
  {
    id: 'noted-london-restaurants',
    slug: 'new-restaurants-in-london',
    category: 'Gastronomy',
    title: 'New London restaurants',
    deck: 'It’s here: our monthly digest of every new drinking and dining spot to have on your radar.',
    author: 'Quintessentially Editorial',
    city: 'London',
    publishedDate: 'Winter 2026',
    readTime: '4 min read',
    image: EVENTS_IMAGE,
    imageAlt: 'Candlelit dining table inside a refined London dining room',
    figureCaption: 'Evening service across Mayfair, Soho, and Marylebone’s latest openings.',
    pullQuote:
      'From fire-led counter dining in Soho to discreet townhouse dining rooms in Mayfair, London’s winter openings reward intimate gatherings.',
    paragraphs: [
      'Every month, our restaurant specialists and editors curate the standout tables defining London’s evolving culinary landscape—balancing landmark Mayfair debuts with intimate neighbourhood dining rooms.',
      'Across Marylebone and St James’s, chef-patrons are returning to disciplined seasonal tasting menus built around British coastal shellfish, dry-aged game, and low-intervention European cellars.',
      'Members wishing to secure opening-month tables or private dining rooms can contact their Lifestyle Manager for direct priority allocations.',
    ],
    relatedDivision: 'restaurants',
  },
  {
    id: 'noted-nyc-nye',
    slug: '12-exclusive-new-years-eve-tasting-menus-in-nyc',
    category: 'Gastronomy',
    title: '12 exclusive New Year’s Eve tasting menus in NYC',
    deck: 'Plenty of bubbly, heaps of caviar, towering cakes… These are the NYC restaurants ringing in 2027 in style this NYE.',
    author: 'Quintessentially Editorial',
    city: 'New York',
    publishedDate: 'December 2026',
    readTime: '5 min read',
    image: HERO_IMAGE,
    imageAlt: 'Evening hospitality salon representing New York New Year’s Eve celebrations',
    figureCaption: 'Midtown and Tribeca dining rooms hosting black-tie New Year’s Eve seatings.',
    pullQuote:
      'Manhattan’s finest kitchens celebrate December 31st with vintage Champagne pairings, white truffle courses, and candlelit second seatings.',
    paragraphs: [
      'Whether you prefer an early intimate tasting menu in Tribeca before a private penthouse toast or a late-night Champagne supper overlooking Central Park, New York’s premier dining rooms set an unmatched pace on December 31st.',
      'This year’s menus spotlight multi-course grand cru pairings, tableside caviar service, and bespoke dessert trolleys crafted exclusively for the final evening of the year.',
      'Quintessentially’s New York desk holds direct allocations for both first and midnight seatings, paired with chauffeured arrival logistics.',
    ],
    relatedDivision: 'restaurants',
  },
  {
    id: 'noted-london-nye',
    slug: 'best-new-years-eve-events-2026-london',
    category: 'Culture',
    title: 'London’s most stylish New Year’s Eve celebrations',
    deck: 'From black-tie bashes to debaucherous dos, these are London’s top spots for celebration this 31st December.',
    author: 'Quintessentially Editorial',
    city: 'London',
    publishedDate: 'December 2026',
    readTime: '4 min read',
    image: NOTED_IMAGE,
    imageAlt: 'Architectural interior prepared for a black-tie evening reception',
    figureCaption: 'Private members’ clubs and Mayfair salons hosting midnight celebrations.',
    pullQuote:
      'London rings in the New Year behind discreet townhouse doors—where live brass ensembles meet vintage cellar pours.',
    paragraphs: [
      'For those seeking black-tie glamour without crowded tourist thoroughfares, Mayfair’s private members’ clubs, historic hotels, and riverside terraces host London’s sharpest New Year’s Eve gatherings.',
      'Expect private salon buyouts, curated live jazz and late-night DJs, and direct Thames firework viewpoints reserved strictly for invited guests.',
      'Speak with our Private Events and Nightlife specialists to arrange table reservations or bespoke private room celebrations.',
    ],
    relatedDivision: 'exclusive-access',
  },
  {
    id: 'noted-winter-terraces',
    slug: 'best-winter-terrace-pop-ups-london',
    category: 'Travel',
    title: '12 winter terrace takeovers in London',
    deck: 'On the twelfth day of Christmas, my true love gave to me… twelve festive terraces. Read on to eat, drink and be merry.',
    author: 'Quintessentially Editorial',
    city: 'London',
    publishedDate: 'December 2026',
    readTime: '5 min read',
    image: ESTATES_IMAGE,
    imageAlt: 'Heritage European terrace and French doors warmed by winter light',
    figureCaption: 'Heated courtyard terraces and alpine-inspired winter lounges across central London.',
    pullQuote:
      'Woollen throws, open fire pits, and spiced digestifs transform London’s quietest courtyards into alpine sanctuaries.',
    paragraphs: [
      'Each winter, London’s leading hotels and neighbourhood restaurants collaborate with heritage Champagne houses and botanical distillers to dress their rooftops and courtyards for the colder months.',
      'From sheltered Mayfair mews hidden beneath evergreen canopies to heated riverfront terraces overlooking the South Bank, these pop-ups offer cosy respite after gallery visits or festive shopping.',
      'Your Lifestyle Manager can reserve heated fireside tables for afternoon aperitifs or late-evening gatherings.',
    ],
    relatedDivision: 'restaurants',
  },
  {
    id: 'noted-1',
    slug: 'quiet-architecture-of-private-collections',
    category: 'Culture',
    title: 'The Quiet Architecture of Private Collections',
    deck: 'Inside the new wave of collector foundations opening their limestone doors for solitary morning viewings across Basel, Zurich, and Kyoto.',
    author: 'Clara Beaumont',
    city: 'Basel & Zurich',
    publishedDate: 'Autumn 2026',
    readTime: '6 min read',
    image: NOTED_IMAGE,
    imageAlt: 'Private contemporary art gallery with limestone walls and bronze sculpture',
    figureCaption: 'Morning natural skylight inside a private European sculpture foundation.',
    pullQuote:
      'True cultural luxury is no longer measured by the spectacle of an opening night, but by an unhurried hour alone with a work of art.',
    paragraphs: [
      'Across Europe and Japan, a quiet shift has reshaped how serious patrons experience contemporary art. Rather than navigating crowded fair aisles under harsh convention lighting, collectors increasingly seek contemplative, curator-guided access inside residential-scale foundations.',
      'Through our Art Advisory desk, members step behind closed doors at private estates, artist studios, and museum conservation laboratories, turning fleeting travel itineraries into lasting cultural dialogues.',
    ],
    relatedDivision: 'art',
  },
  {
    id: 'noted-2',
    slug: 'slow-passages-across-the-tyrrhenian',
    category: 'Travel',
    title: 'Slow Passages Across the Tyrrhenian',
    deck: 'Trading crowded Riviera marinas for quiet dawn anchorages between Ponza, Palmarola, and the lesser-known coves of Sicily.',
    author: 'Matteo Bellini',
    city: 'Amalfi & Aeolian Islands',
    publishedDate: 'Summer 2026',
    readTime: '5 min read',
    image: TRAVEL_IMAGE,
    imageAlt: 'Classic mahogany motor yacht anchored in a tranquil turquoise cove at golden hour',
    figureCaption: 'Early evening anchorage off limestone cliffs along the Tyrrhenian littoral.',
    pullQuote:
      'The rarest itinerary in the Mediterranean is one dictated entirely by wind direction and the appetite for an unhurried swim.',
    paragraphs: [
      'While summer headlines gravitate toward the same handful of congested ports, seasoned charter guests are turning toward classic displacement hulls and intimate island hops along Italy’s western volcanic arc.',
      'Quintessentially Travel coordinates every element ashore and afloat—from private sea-plane transfers and berth reservations to provisioning local vintages directly from island cellars.',
    ],
    relatedDivision: 'travel',
  },
];

export const GLOBAL_OFFICES: GlobalOffice[] = [
  {
    id: 'london',
    city: 'London',
    country: 'United Kingdom',
    region: 'Europe & UK',
    address: '29 Portland Place, Marylebone, London W1B 1QB',
    timezone: 'GMT / BST',
    specialty: 'Global Headquarters · Private Membership · Estates',
    deskEmail: 'london.desk@quintessentially.com',
  },
  {
    id: 'paris',
    city: 'Paris',
    country: 'France',
    region: 'Europe & UK',
    address: 'Rue du Faubourg Saint-Honoré, 75008 Paris',
    timezone: 'CET',
    specialty: 'Haute Couture · Gastronomy · Côte d’Azur Yachting',
    deskEmail: 'paris.desk@quintessentially.com',
  },
  {
    id: 'geneva',
    city: 'Geneva',
    country: 'Switzerland',
    region: 'Europe & UK',
    address: 'Rue du Rhône, 1204 Genève',
    timezone: 'CET',
    specialty: 'Family Office Advisory · Haute Horlogerie · Alpine Chalets',
    deskEmail: 'geneva.desk@quintessentially.com',
  },
  {
    id: 'new-york',
    city: 'New York',
    country: 'United States',
    region: 'North America',
    address: 'Madison Avenue, Midtown Manhattan, NY 10022',
    timezone: 'EST',
    specialty: 'Americas Hub · Corporate Membership · Art & Broadway Access',
    deskEmail: 'newyork.desk@quintessentially.com',
  },
  {
    id: 'los-angeles',
    city: 'Los Angeles',
    country: 'United States',
    region: 'North America',
    address: 'Beverly Hills, CA 90210',
    timezone: 'PST',
    specialty: 'Entertainment & Awards · Private Aviation · Malibu Villas',
    deskEmail: 'losangeles.desk@quintessentially.com',
  },
  {
    id: 'dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    address: 'DIFC Gate Village, Dubai',
    timezone: 'GST',
    specialty: 'MENA Regional Hub · Aviation · Corporate Loyalty',
    deskEmail: 'dubai.desk@quintessentially.com',
  },
  {
    id: 'riyadh',
    city: 'Riyadh',
    country: 'Saudi Arabia',
    region: 'Middle East',
    address: 'King Abdullah Financial District, Riyadh',
    timezone: 'AST',
    specialty: 'Corporate VIP Programmes · Cultural Events · Bespoke Travel',
    deskEmail: 'riyadh.desk@quintessentially.com',
  },
  {
    id: 'hong-kong',
    city: 'Hong Kong',
    country: 'China SAR',
    region: 'Asia-Pacific',
    address: 'Central, Hong Kong',
    timezone: 'HKT',
    specialty: 'APAC Headquarters · Private Banking Loyalty · Fine Wine',
    deskEmail: 'hongkong.desk@quintessentially.com',
  },
  {
    id: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    region: 'Asia-Pacific',
    address: 'Marina Bay Financial Centre, Singapore',
    timezone: 'SGT',
    specialty: 'Southeast Asia Travel · Formula 1 · Family Advisory',
    deskEmail: 'singapore.desk@quintessentially.com',
  },
];

export const ENQUIRY_TEAMS: { id: EnquiryTeamId; label: string; subtitle: string }[] = [
  {
    id: 'individual',
    label: 'Individual membership',
    subtitle:
      'Submit the form below to start your application. A member of our team will be in touch soon to discuss membership with you.',
  },
  {
    id: 'corporate',
    label: 'Corporate membership - concierge services for businesses',
    subtitle:
      'Discover how Quintessentially elevates executive teams and high-value client loyalty programmes globally.',
  },
  {
    id: 'experiences',
    label: 'Brand experiences',
    subtitle:
      'Connect with Quintessentially Experiences regarding brand activations, strategy, guest management, and rewards.',
  },
  {
    id: 'partnerships',
    label: 'Partnerships',
    subtitle: 'Propose commercial, luxury brand, or hospitality partnerships across our global network.',
  },
  {
    id: 'press',
    label: 'PR & press',
    subtitle: 'Media, editorial interview, and press office enquiries for Quintessentially Group.',
  },
  {
    id: 'travel',
    label: 'Travel',
    subtitle: 'Speak directly with our award-winning in-house travel agency specialists.',
  },
  {
    id: 'estates',
    label: 'Estates',
    subtitle: 'Residential acquisitions, rentals, leasing, and private home management.',
  },
  {
    id: 'education',
    label: 'Education',
    subtitle: 'Independent school, university placement, and private tuition advisory.',
  },
  {
    id: 'weddings',
    label: 'Weddings',
    subtitle: 'Intimate ceremonies to expansive destination weddings worldwide.',
  },
  {
    id: 'private-events',
    label: 'Private Events',
    subtitle: 'End-to-end milestone party planning and private cultural celebrations.',
  },
];

export const COUNTRY_OPTIONS: string[] = [
  'United Kingdom',
  'United States',
  'France',
  'Switzerland',
  'United Arab Emirates',
  'Saudi Arabia',
  'Singapore',
  'Hong Kong SAR',
  'Cameroon',
  'Canada',
  'Germany',
  'Italy',
  'Spain',
  'Monaco',
  'Australia',
  'Japan',
  'Netherlands',
  'Belgium',
  'Portugal',
  'Qatar',
  'South Africa',
  'Brazil',
  'India',
];

export const COUNTRY_CODES: { code: string; label: string }[] = [
  { code: '44', label: '(+44) UK' },
  { code: '1', label: '(+1) USA / Canada' },
  { code: '33', label: '(+33) France' },
  { code: '41', label: '(+41) Switzerland' },
  { code: '971', label: '(+971) United Arab Emirates' },
  { code: '966', label: '(+966) Saudi Arabia' },
  { code: '852', label: '(+852) Hong Kong' },
  { code: '65', label: '(+65) Singapore' },
  { code: '237', label: '(+237) Cameroon' },
  { code: '49', label: '(+49) Germany' },
  { code: '39', label: '(+39) Italy' },
  { code: '34', label: '(+34) Spain' },
  { code: '377', label: '(+377) Monaco' },
  { code: '61', label: '(+61) Australia' },
  { code: '81', label: '(+81) Japan' },
  { code: '974', label: '(+974) Qatar' },
];

export const FAQS_LIST: { question: string; answer: string }[] = [
  {
    question: 'What is Quintessentially’s concierge and lifestyle management service?',
    answer:
      'For 25 years, Quintessentially has connected discerning individuals and businesses with dedicated Lifestyle Managers available 24/7/365. From daily errands and rare gifting to multi-week bespoke itineraries, private dining, real estate, and sold-out cultural access, we handle every detail personally.',
  },
  {
    question: 'How does the Private Membership application process work?',
    answer:
      'Prospective members begin by submitting an enquiry form on our website or requesting a call. A membership advisor in your nearest regional office arranges a confidential consultation to match your household or travel needs with the most suitable tier.',
  },
  {
    question: 'What is the difference between Private membership and Corporate membership?',
    answer:
      'Private membership serves individuals and families with one-to-one Lifestyle Management. Corporate membership equips businesses, private banks, and luxury brands with dedicated executive concierge teams, client retention programmes, and Quintessentially Experiences activations.',
  },
  {
    question: 'Do I have access to Quintessentially services while travelling internationally?',
    answer:
      'Yes. Your primary Lifestyle Manager coordinates seamlessly with our global network of regional offices and specialists across Europe, North America, the Middle East, and Asia-Pacific, ensuring continuous local expertise across every time zone.',
  },
];

export const INITIAL_PORTAL_REQUESTS: ConciergeRequest[] = [
  {
    id: 'REQ-4082',
    title: 'Private Amalfi Coast Yacht Charter & Tender Transfers',
    division: 'travel',
    city: 'Positano & Capri',
    targetDate: '14 Jul 2027',
    partySize: 6,
    status: 'Confirmed',
    managerName: 'Sophie Ashworth',
    managerNote: 'Berth secured at Marina Piccola; private chef aboard confirmed.',
    createdAt: '2026-12-12',
  },
  {
    id: 'REQ-4091',
    title: 'Chef’s Counter Reservation — Ginza Omakase',
    division: 'restaurants',
    city: 'Tokyo',
    targetDate: '04 Feb 2027',
    partySize: 2,
    status: 'In Progress',
    managerName: 'Kenji Takahashi',
    managerNote: 'Tokyo desk coordinating directly with head itamae for 19:30 seating.',
    createdAt: '2026-12-14',
  },
  {
    id: 'REQ-4095',
    title: 'Private Morning Viewing — Fondation Beyeler',
    division: 'art',
    city: 'Basel',
    targetDate: '16 Jun 2027',
    partySize: 4,
    status: 'Awaiting Member',
    managerName: 'Clara Beaumont',
    managerNote: '08:30 or 09:00 slot available prior to public entry; please confirm preference.',
    createdAt: '2026-12-15',
  },
];

export const INITIAL_CALENDAR_EVENTS: MemberCalendarEvent[] = [
  {
    id: 'evt-basel',
    title: 'Art Basel VIP First Choice Preview & Private Dinner',
    city: 'Basel, Switzerland',
    dateLabel: '16 – 18 June 2027',
    category: 'Art & Culture',
    description:
      'Collector pass accreditation paired with an intimate candlelit dinner curated with a guest museum director.',
    capacityNote: 'Limited to 16 members',
    rsvped: false,
  },
  {
    id: 'evt-monaco',
    title: 'Monaco Grand Prix — Private Terrace & Yacht Hospitality',
    city: 'Monte Carlo, Monaco',
    dateLabel: '22 – 24 May 2027',
    category: 'Sport & Hospitality',
    description:
      'Trackside Port Hercule superyacht viewing, helicopter transfers from Nice, and post-qualifying supper.',
    capacityNote: 'Suite & berth allocations open',
    rsvped: true,
  },
  {
    id: 'evt-mayfair',
    title: 'Portland Place Salon: Rare Burgundy Tasting',
    city: 'London, United Kingdom',
    dateLabel: '28 January 2027',
    category: 'Gastronomy',
    description:
      'Vertical cellar tasting of Côte de Nuits vintages hosted by our Master Sommelier in Marylebone.',
    capacityNote: '12 seats remaining',
    rsvped: false,
  },
  {
    id: 'evt-kyoto',
    title: 'Kyoto Autumn Temple Access & Kaiseki Residency',
    city: 'Kyoto, Japan',
    dateLabel: '12 – 15 November 2027',
    category: 'Travel & Heritage',
    description:
      'After-hours garden walk at a private sub-temple followed by seasonal kaiseki with a twelfth-generation host.',
    capacityNote: 'Private invitations',
    rsvped: false,
  },
];
