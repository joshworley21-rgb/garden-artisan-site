import { images, type ResponsiveImage } from '@/lib/images';

export interface ServiceContent {
  slug: string;
  navLabel: string;
  h1: string;
  eyebrow: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  image: ResponsiveImage;
  imageAlt: string;
  body: { heading: string; paragraphs: string[] }[];
  includes: string[];
  faqs: { q: string; a: string }[];
  gallery: ResponsiveImage[];
  pricing: ServicePricing;
}

export interface ServicePricing {
  intro: string;
  factors: { label: string; detail: string }[];
  /** Typical prices. Only add ranges Josh has confirmed; the table is hidden while this is empty. */
  ranges: { job: string; price: string }[];
  note?: string;
}

export const services: ServiceContent[] = [
  {
    slug: 'garden-maintenance',
    navLabel: 'Garden Maintenance',
    h1: 'Garden Maintenance in Aylesbury',
    eyebrow: 'Regular and one-off garden care',
      seoTitle: 'Garden Maintenance in Aylesbury | JW Garden Services',
    seoDescription:
      'Garden maintenance in Aylesbury and across Bucks, Beds and Herts. Weekly, fortnightly or a one-off tidy. Lawns, hedges, borders and seasonal work, free quotes.',
    intro:
      'Garden maintenance around Aylesbury, weekly or as a one-off. We keep the lawn cut, the hedges neat and the borders weeded, so you come home to a garden that\'s already done.',
    image: images['jw-work-lupins-lawn'],
    imageAlt: 'Large striped lawn beside a border of lupins and salvias in a garden we maintain',
    body: [
      {
        heading: 'How often we come',
        paragraphs: [
          'Some gardens want us every week. Some every fortnight, some once a month, and some just want the place knocked back into shape and then left alone for a while. All of those are fine.',
          'A weekly round means nothing gets out of hand. The grass is cut before it starts looking long, hedges get trimmed little and often instead of one hard cut a year, and weeds come out while they\'re still small. Most gardens round here want that from March to October, then fortnightly or monthly through the winter.',
          'If fortnightly would do, we\'ll say so. We would rather quote you for what the garden actually needs than sell you a visit you don\'t want.',
        ],
      },
      {
        heading: 'One-off jobs and catching up',
        paragraphs: [
          'Plenty of gardens start as a one-off. Something that has got away from someone over a summer, a tidy before the house goes on the market, or a clear-out after a wet winter. There\'s no obligation to book anything regular afterwards, and if you do want us back we can sort that out once the garden is straight.',
          'Holidays are the other one. If you\'re away, we can keep an eye on things, water the pots and keep the place presentable until you\'re home.',
          'If we spot something worth doing, we\'ll mention it. No pressure either way.',
        ],
      },
      {
        heading: 'We\'re gardeners, not a mow and go',
        paragraphs: [
          'Cutting grass and looking after a garden aren\'t the same job. I trained in horticulture at BCA and did an apprenticeship before starting JW Garden Services in 2017, so shrubs and roses get pruned at the right time of year. That means healthier plants and a lot more flower the next summer.',
          'We\'re members of The Gardeners Guild, and we turn up with our own tools, so there\'s nothing for you to dig out of the shed.',
        ],
      },
    ],
    includes: [
      'Mowing, edging and stripes',
      'Hedges trimmed and kept in shape',
      'Shrubs, roses and small trees pruned',
      'Borders weeded and kept clear',
      'Pots and seasonal flowers planted up',
      'Leaf clearing and winter tidies',
      'Lawn feeds to thicken the grass',
      'Overgrown gardens cleared and brought back',
      'Holiday cover while you\'re away',
    ],
    faqs: [
      {
        q: 'How often should my garden be maintained?',
        a: 'It depends on the garden and on you. Weekly suits most, because the grass never gets long and the weeds don\'t get a chance. March to October is the busy stretch, then fortnightly or monthly through winter, and bigger gardens usually stay weekly all year. If fortnightly would do, we\'ll say so.',
      },
      {
        q: 'Can you do a one-off tidy instead of a regular visit?',
        a: 'Yes. A lot of jobs start that way, whether it\'s a clearance, a tidy before selling, or just getting on top of a garden that has run away with itself. Book nothing else if you don\'t want to.',
      },
      {
        q: 'Do I need to be home for the visit?',
        a: 'No. Most people leave a gate unlocked or a key safe and come home to a finished garden. If anything needs your say so, I\'ll give you a ring.',
      },
      {
        q: 'Which areas do you cover for garden maintenance?',
        a: 'About 25 miles around Bierton and Aylesbury. That takes in Buckingham, Tring, Waddesdon, Stone, Wing, Haddenham, Leighton Buzzard, Chesham, Amersham and Great Missenden.',
      },
    ],
    pricing: {
      intro:
        'Every garden is priced on its own, and you get a fixed price per visit before we start. These are the things that move it up or down.',
      factors: [
        {
          label: 'Size, and how much of it is lawn',
          detail: 'A big lawn on a ride-on is quicker than a small one full of beds and edges. Lots of edging and fiddly borders take the most time.',
        },
        {
          label: 'How often we come',
          detail: 'Weekly visits are shorter because nothing has had time to grow. Fortnightly or monthly visits take a bit longer each time.',
        },
        {
          label: 'The state it\'s in to start with',
          detail: 'If the garden has got away from you, the first visit or two cost more while we get it back. After that it drops to the normal visit price.',
        },
        {
          label: 'Hedges',
          detail: 'Height and length matter most. Anything we can\'t reach from the ground needs a platform, which adds time.',
        },
        {
          label: 'Green waste',
          detail: 'If it can go in your garden waste bin, that\'s cheapest. If there\'s too much, we take it away and that goes on the quote.',
        },
        {
          label: 'Access',
          detail: 'A wide side gate is easy. Steps, a narrow passage or no parking nearby all slow things down a little.',
        },
      ],
      ranges: [],
    },
    gallery: [
      images['jw-work-penstemon-salvia'],
      images['jw-maint-1'],
      images['jw-maint-2'],
      images['jw-maint-3'],
      images['jw-maint-4'],
      images['jw-g1'],
    ],
  },
  {
    slug: 'landscaping-and-patios',
    navLabel: 'Landscaping & Patios',
    h1: 'Landscaping and Patios in Aylesbury',
    eyebrow: 'Hard landscaping',
      seoTitle: 'Landscaping & Patios in Aylesbury | JW Garden Services',
    seoDescription:
      'Hard landscaping in Aylesbury and Buckinghamshire: patios, paths, fencing, decking, sleeper beds and turfing. Built by a trained horticulturist. Free quotes.',
    intro:
      'Patios, paths, fencing, decking and new lawns across Aylesbury and Buckinghamshire. Built properly, so they are still right in ten years.',
    image: images['jw-landscaping'],
    imageAlt: 'New paved patio and planted borders built in a Buckinghamshire garden',
    body: [
      {
        heading: 'It is the bit underneath that matters',
        paragraphs: [
          'A patio is only as good as what sits under it. We dig out to the right depth, put in a properly compacted sub base, then bed and point every slab. That\'s why paving stays flat and weed free for years instead of sinking after a couple of winters.',
          'A new patio, some steps, a path down the garden, a fence line, or the whole thing at once. We do the lot, from the first dig to sweeping up at the end.',
        ],
      },
      {
        heading: 'We think about the planting too',
        paragraphs: [
          'Because we\'re gardeners first, the hard landscaping and the planting get planned together. Borders end up the right size for what is going in them, the drainage is sorted out, and the levels work across the whole garden rather than just the patio.',
          'Bring us your own idea, a drawing from a designer, or we can work the layout out with you stood in the garden.',
        ],
      },
    ],
    includes: [
      'Patios and paving in natural stone or porcelain',
      'Paths, steps and edging',
      'Fencing, gates and trellis',
      'Decking and raised platforms',
      'Sleeper beds and retaining walls',
      'Turfing and new lawns from seed',
      'Borders cleared and reshaped',
      'Drainage and levelling',
    ],
    faqs: [
      {
        q: 'How long does a new patio take?',
        a: 'Usually one to two weeks, depending on the size, the access and how much digging out is needed. You get a realistic timescale with your quote, before anything starts.',
      },
      {
        q: 'Can you replace a patio that has sunk or cracked?',
        a: 'Yes. Nine times out of ten it\'s the sub base or the drainage at fault. We lift the old surface, put right what is underneath and relay it, so it doesn\'t go the same way again.',
      },
      {
        q: 'Do you provide a written quote?',
        a: 'Always. I come and look at the garden, we talk through what you want, then I send a written quote with the costs broken down. No obligation.',
      },
      {
        q: 'Where do you carry out landscaping work?',
        a: 'Aylesbury, Bierton, Buckingham, Tring, Wing, Haddenham, Leighton Buzzard, Chesham, Amersham and the surrounding parts of Bucks, Beds and Herts.',
      },
    ],
    pricing: {
      intro:
        'You get a written quote with the costs broken down, so you can see where the money goes. These are the things that make the biggest difference.',
      factors: [
        {
          label: 'Size of the area',
          detail: 'We price patios and paths by the square metre. Bigger areas cost more in total but usually a bit less per metre.',
        },
        {
          label: 'The paving you pick',
          detail: 'Concrete slabs, Indian sandstone and porcelain all cost quite different amounts. Porcelain also takes longer to cut and lay. We\'ll bring samples.',
        },
        {
          label: 'Digging out and taking it away',
          detail: 'Breaking up an old patio or digging out to depth creates a lot of spoil. Skips or grab lorries are part of the cost.',
        },
        {
          label: 'Access',
          detail: 'If everything has to go through a narrow side passage by barrow, the job takes longer. Room for a mini digger saves you money.',
        },
        {
          label: 'Levels and drainage',
          detail: 'Sloping gardens need steps or retaining walls. Clay soil round Aylesbury often needs extra drainage so water runs away from the house.',
        },
        {
          label: 'Fencing',
          detail: 'Concrete posts last longer than timber and cost a bit more up front. Feather edge, closeboard and slatted panels are all priced differently.',
        },
      ],
      ranges: [],
    },
    gallery: [images['jw-work-new-turf'], images['jw-g7'], images['jw-work-20250529_160433'], images['jw-g4'], images['jw-g5'], images['jw-work-20230526_090054']],
  },
  {
    slug: 'garden-design-and-planting',
    navLabel: 'Garden Design & Planting',
    h1: 'Garden Design and Planting in Aylesbury',
    eyebrow: 'Design & planting',
      seoTitle: 'Garden Design & Planting in Aylesbury | JW Garden Services',
    seoDescription:
      'Garden design and planting in Aylesbury and Buckinghamshire. New borders, colourful planting and full garden makeovers for homeowners, by a trained gardener.',
    intro:
      'New borders, better planting, or a whole new garden. Chosen to suit your soil, how much sun you get, and how much time you want to spend out there.',
    image: images['jw-work-kitchen-garden-border'],
    imageAlt: 'Newly planted and mulched kitchen garden border by JW Garden Services',
    body: [
      {
        heading: 'Right plant, right place',
        paragraphs: [
          'A garden that still looks good in five years comes down to putting the right plant in the right spot. We look at your soil, which bits get sun and which stay shady, how exposed it is, and how much gardening you actually want to do. Then we pick plants that will be happy there.',
          'That might be low maintenance evergreens with a bit of colour through the year, a cottage border that flowers from spring to autumn, or planting to bring in the bees and butterflies. We\'ll talk it through in normal words. No Latin names unless you\'re interested.',
        ],
      },
      {
        heading: 'One border or the whole garden',
        paragraphs: [
          'Plenty of people ring up about one tired border and end up redoing the lot. Either is fine by us. A border can be cleared, the soil improved, replanted and mulched in a day or two. A bigger job can be split over a season to spread the cost.',
          'We do the regular maintenance as well, so we can keep an eye on new planting through its first couple of years. That\'s when it needs the watering and feeding to get properly established.',
        ],
      },
    ],
    includes: [
      'Planting ideas and all the plants sourced for you',
      'Old borders cleared and the soil improved',
      'Shrubs, flowers and hedges planted',
      'Trees and bigger feature plants',
      'Spring bulbs and seasonal colour',
      'Mulching, to cut down the weeding and watering',
      'Full makeovers, in stages if you prefer',
      'Looking after the new planting while it settles in',
    ],
    faqs: [
      {
        q: 'When is the best time to plant a new border?',
        a: 'Autumn or early spring round here. The soil is damp and mild, so plants settle in without much watering from you. Pot grown plants can go in most of the year though, as long as they get watered through their first summer.',
      },
      {
        q: 'Do you supply the plants?',
        a: 'Yes. We buy from good local nurseries rather than the reduced shelf at the garden centre, and we pass on the better price we get. Your money buys healthier plants that last.',
      },
      {
        q: 'Do I need to know what I want before you visit?',
        a: 'No. Most people just know the garden isn\'t working for them. I come and have a look, ask how you use the space, and we go from there. If you already have a plan from a designer, we\'re happy to plant it up.',
      },
      {
        q: 'How much does a garden makeover cost?',
        a: 'It depends on the size of the garden and whether there\'s any paving or fencing involved. I come and look, then send you a written quote. Bigger jobs can be done in stages if that\'s easier on the budget.',
      },
    ],
    pricing: {
      intro:
        'Planting jobs vary a lot, so I come and look first and then send over a written quote. These are the main things that change the price.',
      factors: [
        {
          label: 'Plant sizes',
          detail: 'Small pots cost less but take a couple of years to fill out. Bigger plants give you a finished look straight away and cost more.',
        },
        {
          label: 'How much you\'re planting',
          detail: 'One border or the whole garden. More area means more plants, more compost and more mulch.',
        },
        {
          label: 'Getting the ground ready',
          detail: 'Old shrubs, roots and bindweed have to come out first. Heavy clay usually needs compost dug in so the new plants take.',
        },
        {
          label: 'Hard landscaping',
          detail: 'If the design needs edging, paths, sleepers or a patio, those are priced on top of the planting.',
        },
        {
          label: 'Doing it in stages',
          detail: 'Bigger makeovers can be split over a season. You pay for each stage as it\'s done.',
        },
      ],
      ranges: [],
    },
    gallery: [
      images['jw-work-pleached-border'],
      images['jw-work-winter-trough'],
      images['jw-design-1'],
      images['jw-design-2'],
      images['jw-g2'],
      images['jw-work-20210721_144520'],
    ],
  },
  {
    slug: 'commercial-grounds-maintenance',
    navLabel: 'Commercial Maintenance',
    h1: 'Commercial Grounds Maintenance in Buckinghamshire',
    eyebrow: 'For businesses',
      seoTitle: 'Commercial Grounds Maintenance Buckinghamshire | JW Garden Services',
    seoDescription:
      'Grounds maintenance across Buckinghamshire for offices, schools, care homes and managed sites. Based near Aylesbury. Fixed schedule, monthly invoice, and you deal with me.',
    intro:
      'Grounds maintenance for offices, schools, pubs, care homes and managed properties around Aylesbury and Buckinghamshire, on a plan that fits your budget.',
    image: images['jw-commercial'],
    imageAlt: 'Well-kept commercial grounds and planting outside a business premises',
    body: [
      {
        heading: 'Your grounds are the first thing people see',
        paragraphs: [
          'Clients, staff and visitors have all made their mind up before they get through the door. We keep the place looking sharp all year, on a schedule and a budget that work for you.',
          'Visits go in when they suit you. Early mornings before staff arrive, quiet periods for schools, or outside trading hours for pubs and shops.',
        ],
      },
      {
        heading: 'You deal with me',
        paragraphs: [
          'No call centre. We agree the schedule up front, the invoices are clear, and we carry public liability insurance. If something needs sorting between visits, one call does it.',
          'We can take on one off jobs alongside a contract too. A car park tidy, new planting at the entrance, a fence repaired, or a full landscaping job.',
        ],
      },
    ],
    includes: [
      'Scheduled grounds and lawn maintenance',
      'Hedges, shrubs and trees managed',
      'Weed control on car parks and hard surfaces',
      'Planting at entrances and receptions',
      'Leaf clearance and winter tidies',
      'Litter picked before every cut',
      'One off landscaping and fencing',
      'Flexible contracts, invoiced monthly',
    ],
    faqs: [
      {
        q: 'Do you offer contracts or pay-as-you-go?',
        a: 'Either. Most commercial customers want a fixed schedule and a monthly invoice so they can budget, but we\'re happy to work as needed.',
      },
      {
        q: 'Are you insured for commercial work?',
        a: 'Yes. We carry public liability insurance, and I can send over the details and risk assessments whenever you need them.',
      },
      {
        q: 'Can you work outside business hours?',
        a: 'Yes. Early starts and out of hours visits are normal for sites where working in the day would get in the way.',
      },
      {
        q: 'Which parts of Buckinghamshire do you cover?',
        a: 'Mostly in and around Aylesbury, out to Wendover, Haddenham, Wing, Amersham and Chesham, plus Tring and Leighton Buzzard just over the border. We\'re based in Bierton, so the closer a site is to Aylesbury, the easier it is to fit in early starts.',
      },
      {
        q: 'What size of site do you take on?',
        a: 'Anything from a single office frontage up to multi building grounds. If a site is too big for us to do properly, I\'ll tell you straight rather than take it on.',
      },
    ],
    pricing: {
      intro:
        'Commercial sites get a fixed schedule and a fixed monthly price, so you can budget for the year. These are the things the price is built from.',
      factors: [
        {
          label: 'Size of the site',
          detail: 'How much lawn, how many metres of hedge, and how many beds and planters there are.',
        },
        {
          label: 'Visits per year',
          detail: 'Most sites want weekly or fortnightly cuts in the growing season and fewer visits over winter. The total is spread into equal monthly invoices.',
        },
        {
          label: 'When we work',
          detail: 'Early starts and out of hours visits are normal for us, and we\'ll agree times that suit the site.',
        },
        {
          label: 'Hard surfaces',
          detail: 'Weed control on car parks, paths and gravel adds to the schedule, and so does a litter pick before every cut.',
        },
        {
          label: 'Waste',
          detail: 'Whether there\'s a green waste bin on site or we take everything away.',
        },
      ],
      ranges: [],
      note: 'I can send over our insurance details and risk assessments whenever you need them.',
    },
    gallery: [images['jw-g6'], images['jw-g8'], images['jw-work-20250507_134138']],
  },
];

export const getService = (slug?: string) => services.find((s) => s.slug === slug);
