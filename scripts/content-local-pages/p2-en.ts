import { commonFaqs, FACTS, type LocalePage } from './types'

/** P2 local pages (EN) — drafts, see p2-fr.ts. */
const about = (city: string, what: string, office = false) =>
  office
    ? `Hooked Agency is a 360° digital marketing agency located at the ${FACTS.en.hq}. It supports businesses in Casablanca and across Morocco with ${what}, through an in-house team covering strategy, creative, video production, media buying, web and data tracking. Meetings can take place at our Technopark office or at your premises.`
    : `Hooked Agency is a 360° digital marketing agency based at Casablanca Technopark. It supports businesses in ${city} and across Morocco with ${what}, through an in-house team covering strategy, creative, video production, media buying, web and data tracking. No office in ${city}: a dedicated contact, remote day-to-day work and trips when the project requires them.`

const casaFaqs = () => {
  const f = commonFaqs('en', {
    service: 'Digital advertising',
    serviceShort: 'advertising',
    city: 'Casablanca',
    proof:
      'it designs campaigns, produces visuals and videos in-house and runs Google Ads, Meta Ads, TikTok and LinkedIn with cost-per-enquiry tracking.',
  })
  f[3] = {
    question: 'Does Hooked Agency have an office in Casablanca?',
    answer: `Yes. Hooked Agency is located at the ${FACTS.en.hq}. Meetings, workshops and shoots can take place at our office, at your premises in Casablanca or remotely, whichever suits the project best.`,
  }
  return f
}

export const P2_EN: Record<string, LocalePage> = {
  '102-37': {
    slug: 'advertising-agency-casablanca',
    h1: 'Advertising agency in Casablanca',
    intro:
      'Digital advertising campaigns for Casablanca businesses: Google Ads, Meta Ads, TikTok, LinkedIn and YouTube, with ad creation and cost-per-client tracking.',
    directAnswer:
      'Hooked Agency is a digital advertising agency located at Casablanca Technopark. It crafts the messages, produces visuals and videos in-house, then runs and optimises campaigns on Google, Meta, TikTok, LinkedIn and YouTube. Every campaign is managed on business metrics — enquiries, meetings, sales — not just clicks.',
    aboutHooked: about('Casablanca', 'digital advertising, ad creative and acquisition', true),
    localContent:
      'Casablanca is home to a large share of Morocco’s company headquarters, national brands and retail chains, so advertising competition is fiercer than elsewhere and cost per click on commercial queries reflects it. In that context the difference comes from precision rather than budget: targeting the right neighbourhoods (Maarif, Sidi Maarouf, Anfa, Ain Sebaa…) or the right professional profiles, producing creatives that stop the scroll, and measuring what every dirham returns. Casablanca businesses sell to consumers and to other companies, often both, so campaigns and messages must be separated by audience. Being based at Technopark lets us film quickly at clients’ premises, hold in-person workshops and adjust campaigns to the city’s rhythm, from sales periods to back-to-school and Ramadan.',
    localSectors: [
      {
        title: 'Retail and chains',
        text: 'Store-traffic and online-sales campaigns, product catalogues, seasonal promotions measured by location.',
      },
      {
        title: 'Real estate',
        text: 'Project launches, qualified viewing requests and remarketing of site visitors.',
      },
      {
        title: 'B2B services',
        text: 'Google Ads on supplier-search queries and LinkedIn Ads by job function and industry.',
      },
      {
        title: 'Health and beauty',
        text: 'Online appointment booking in line with advertising rules for health professions.',
      },
      {
        title: 'Food and leisure',
        text: 'Geo-targeted local campaigns, bookings and awareness among residents and visitors.',
      },
    ],
    localProblems: [
      {
        title: 'High cost per click',
        text: 'On Casablanca’s competitive queries, a poorly structured campaign burns budget without producing enquiries.',
      },
      {
        title: 'Generic creatives',
        text: 'Visuals that look like competitors’ fail to stand out in feeds saturated with ads.',
      },
      {
        title: 'No link to sales',
        text: 'Reports focused on impressions and clicks do not show which campaign fills the sales pipeline.',
      },
    ],
    localSolutions: [
      {
        title: 'Media plan by goal',
        text: 'Google / Meta / TikTok / LinkedIn split based on customer intent and your acceptable cost per lead.',
      },
      {
        title: 'In-house ad creative',
        text: 'Scripts, shoots, edits and adaptations to each platform’s formats, produced by our team.',
      },
      {
        title: 'Precise Casablanca targeting',
        text: 'Areas, radii around your stores, existing-customer audiences and lookalikes.',
      },
      {
        title: 'Measurement to sale',
        text: 'Conversion, call and WhatsApp tracking, importing sales or meetings to optimise for quality.',
      },
    ],
    faqs: [
      ...casaFaqs(),
      {
        question:
          'What is the difference between an advertising agency and a digital advertising agency?',
        answer:
          'A traditional advertising agency often handles billboards, press, radio or TV. A digital advertising agency designs and runs online campaigns measurable in real time. Hooked Agency specialises in digital and can coordinate your offline media if needed.',
      },
      {
        question: 'Is the ad budget paid to the agency?',
        answer:
          'No. Media budget is paid directly to the platforms from your own ad accounts; the agency bills strategy, creative and campaign management.',
      },
      {
        question: 'Can you film ad videos at our premises in Casablanca?',
        answer:
          'Yes. The photo and video team comes to you to film real content (team, products, behind the scenes) suited to vertical social formats.',
      },
    ],
    seo: {
      title: 'Advertising agency in Casablanca | Hooked Agency',
      description:
        'Digital advertising agency in Casablanca: Google Ads, Meta, TikTok, LinkedIn, ad creative and cost-per-client tracking. Based at Technopark. Request a quote.',
    },
  },
  '114-40': {
    slug: 'communication-agency-tangier',
    h1: 'Communication agency in Tangier',
    intro:
      'Brand strategy, content, social media, website and campaigns for Tangier businesses, from export-oriented industry to tourism and local shops.',
    directAnswer:
      'Hooked Agency supports Tangier businesses with their communication: positioning and messages, visual identity, photo and video content, social media, website and digital campaigns, in French, Arabic and English. The team is based in Casablanca, travels to Tangier for workshops and shoots, and measures how each action affects your enquiries.',
    aboutHooked: about('Tangier', 'communication, content and digital marketing'),
    localContent:
      'Tangier has two faces that its communication must reflect. On one side, an industrial and logistics economy facing Europe, driven by Tanger Med and its business zones, where companies must reassure foreign clients: clear presentation, real certifications, capacity, languages. On the other, a city of tourism, culture and trade, between the medina, the Kasbah, the corniche and new districts, where restaurants, hotels, schools and shops address local customers and visitors. A useful communication agency in Tangier must speak to both audiences, often in several languages, and adapt the tone: institutional and precise for buyers, warm and visual for the public.',
    localSectors: [
      {
        title: 'Industry and logistics',
        text: 'Brochures, website and LinkedIn designed for foreign clients: capacity, verifiable certifications, approved references.',
      },
      {
        title: 'Tourism and hospitality',
        text: 'Visual content, social media and Google profiles for hotels, guesthouses, restaurants and activities.',
      },
      {
        title: 'Real estate',
        text: 'Launch communication, project visuals and campaigns for developments in new districts.',
      },
      {
        title: 'Education and training',
        text: 'Enrolment campaigns, content for parents and students, multilingual social media.',
      },
    ],
    localProblems: [
      {
        title: 'An image that does not reassure foreign buyers',
        text: 'A dated, French-only site without verifiable proof loses contracts before the first contact.',
      },
      {
        title: 'Scattered communication',
        text: 'Different logos, tones and visuals across media weaken brand recognition.',
      },
      {
        title: 'Social media without goals',
        text: 'Irregular posts unrelated to enquiries or sales take time without measurable results.',
      },
    ],
    localSolutions: [
      {
        title: 'Brand platform and messages',
        text: 'Positioning, promise and messages by audience: B2B buyers, local customers, tourists.',
      },
      {
        title: 'Identity and materials',
        text: 'Bilingual Latin–Arabic guidelines, brochures, sales decks and signage.',
      },
      {
        title: 'Content and social media',
        text: 'Shoots in Tangier, editorial calendar, posts adapted to each network and moderation.',
      },
      {
        title: 'Website and campaigns',
        text: 'Multilingual site, pages per offer and digital campaigns tracked to enquiries received.',
      },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Communication',
        serviceShort: 'communication',
        city: 'Tangier',
        proof:
          'it connects brand strategy, visual identity, photo and video content, social media, website and campaigns in one team, with messages tailored to foreign buyers and local customers alike.',
      }),
      {
        question: 'Can you produce content in several languages?',
        answer:
          'We produce in French, Arabic and English. Other languages, such as Spanish, require professional translation, planned and quoted separately.',
      },
      {
        question: 'Do you organise shoots in Tangier?',
        answer:
          'Yes. The photo and video team travels to Tangier for planned shoot days: industrial sites, teams, products, tourist venues or shops.',
      },
      {
        question: 'What is the difference between a communication agency and a digital agency?',
        answer:
          'A communication agency works first on brand and messages, a digital agency on online acquisition. Hooked Agency combines both so image and campaigns stay consistent.',
      },
    ],
    seo: {
      title: 'Communication agency in Tangier | Hooked Agency',
      description:
        'Communication agency in Tangier: brand, identity, content, social media, website and campaigns for industry, tourism and local businesses. Quote on request.',
    },
  },
  '103-39': {
    slug: 'seo-agency-marrakesh',
    h1: 'SEO agency in Marrakesh',
    intro:
      'Search engine optimisation, local SEO and AI-engine visibility for hotels, riads, travel agencies, restaurants and businesses in Marrakesh.',
    directAnswer:
      'Hooked Agency supports Marrakesh businesses with SEO: technical audit, content in French, English and Arabic, optimisation of booking and offer pages, local SEO on Google Maps and optimisation for AI assistants. The goal is to generate direct bookings and enquiries, reducing reliance on intermediary platforms.',
    aboutHooked: about(
      'Marrakesh',
      'search engine optimisation (SEO), local SEO and AI-engine visibility',
    ),
    localContent:
      'In Marrakesh, much of the demand comes from abroad and starts weeks before the trip, often in English or French: “riad with pool medina”, “desert trip from Marrakesh”, “rooftop restaurant Gueliz”. Accommodation and activities are also heavily listed on booking platforms and comparison sites that take a commission on every sale. SEO captures part of these searches directly on your own site, with pages that precisely answer travellers’ questions: location, access, season, indicative prices, conditions. Beyond tourism, the city has a growing base of clinics, schools, real-estate agencies and service companies for whom visibility on Google Maps in areas such as Gueliz, Hivernage or the Ourika road is decisive.',
    localSectors: [
      {
        title: 'Riads and hotels',
        text: 'Room, experience and neighbourhood pages, multilingual content and a well-indexed direct-booking engine.',
      },
      {
        title: 'Travel agencies and activities',
        text: 'One page per tour or activity, with itinerary, duration, season and verified practical information.',
      },
      {
        title: 'Restaurants',
        text: 'Complete Google profile, indexable menus, real photos and review management.',
      },
      {
        title: 'Real estate and services',
        text: 'Local SEO by neighbourhood, offer pages and content for resident and foreign buyers.',
      },
    ],
    localProblems: [
      {
        title: 'Heavy reliance on platforms',
        text: 'Without your own Google visibility, every booking goes through an intermediary that takes a commission.',
      },
      {
        title: 'Sites that travellers find hard to use',
        text: 'Missing practical information, slow mobile pages, incomplete languages: visitors go back to a comparison site.',
      },
      {
        title: 'An under-used Google profile',
        text: 'Vague categories, old photos, unanswered reviews: lost positions on Google Maps.',
      },
    ],
    localSolutions: [
      {
        title: 'SEO audit and mobile speed',
        text: 'Indexing, performance, page structure and structured data suited to accommodation and activities.',
      },
      {
        title: 'Content for travellers',
        text: 'Pages and guides answering real searches, in French, English and Arabic.',
      },
      {
        title: 'Local SEO and reviews',
        text: 'Google Business Profile optimisation, real photos, review replies and consistent contact details.',
      },
      {
        title: 'GEO for AI assistants',
        text: 'Factual, consistent information so you are cited when travellers ask ChatGPT or Gemini for recommendations.',
      },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Search engine optimisation',
        serviceShort: 'SEO',
        city: 'Marrakesh',
        proof:
          'it handles technical SEO, multilingual traveller content, local SEO on Google Maps and GEO in one team, aiming for direct bookings and enquiries.',
      }),
      {
        question: 'Can SEO reduce reliance on booking platforms?',
        answer:
          'It can increase the share of direct bookings by capturing part of the searches on your own site. Platforms often remain useful for visibility; the goal is balancing channels.',
      },
      {
        question: 'Does a riad or travel agency need a blog?',
        answer:
          'Useful practical guides (access, seasons, itineraries, neighbourhoods) attract travellers while they plan and strengthen credibility, as long as they are accurate and kept up to date.',
      },
      {
        question: 'How long until SEO works in Marrakesh?',
        answer:
          'Technical fixes and the Google profile can show effects within weeks; rankings on competitive tourism searches build over several months.',
      },
    ],
    seo: {
      title: 'SEO agency in Marrakesh | Hooked Agency',
      description:
        'SEO agency in Marrakesh: local SEO, FR/EN/AR content and AI visibility for riads, hotels, travel agencies and businesses. Based in Casablanca. Quote on request.',
    },
  },
  '102-39': {
    slug: 'advertising-agency-marrakesh',
    h1: 'Advertising agency in Marrakesh',
    intro:
      'Google, Meta, TikTok and YouTube campaigns to fill rooms, tables and calendars for Marrakesh businesses, season after season.',
    directAnswer:
      'Hooked Agency designs and runs digital advertising campaigns for Marrakesh businesses: Google Ads to capture searches for stays and activities, Meta and TikTok to inspire with real videos, remarketing to convert hesitant visitors. Campaigns follow tourism seasonality and source markets, and are measured in bookings and enquiries.',
    aboutHooked: about('Marrakesh', 'digital advertising, ad creative and acquisition'),
    localContent:
      'Advertising in Marrakesh follows a particular calendar: European school holidays, the festive season, Ramadan, events and conferences shape demand, and travellers book from several countries in several languages. An effective campaign therefore targets source markets at the right time, before booking, then follows the traveller to payment. Marrakesh’s strength is visual: patios, rooftops, souks, desert and Atlas suit short video formats, as long as you show your real venue rather than generic imagery. For local businesses outside tourism — clinics, schools, real estate, shops in Gueliz or M’hamid — geo-targeted ads on the city and surroundings reach residents without wasting budget on passing visitors.',
    localSectors: [
      {
        title: 'Hotels and riads',
        text: 'Direct-booking campaigns by market and season, remarketing and off-season offers.',
      },
      {
        title: 'Activities and excursions',
        text: 'Google Ads on excursion searches, Meta and TikTok videos, online or WhatsApp booking.',
      },
      {
        title: 'Restaurants and nightlife',
        text: 'Geo-located campaigns for visitors in town and residents.',
      },
      {
        title: 'Events and MICE',
        text: 'B2B campaigns aimed at seminar and event organisers, alongside direct outreach.',
      },
    ],
    localProblems: [
      {
        title: 'Poorly timed off-season ads',
        text: 'A flat budget all year ignores source markets’ booking windows.',
      },
      {
        title: 'Catalogue-style visuals',
        text: 'Generic photos do not set your venue apart from hundreds of similar offers.',
      },
      {
        title: 'Unattributed bookings',
        text: 'Without tracking bookings and WhatsApp messages, you cannot tell which campaign pays off.',
      },
    ],
    localSolutions: [
      {
        title: 'Ad calendar by market',
        text: 'Budgets and messages adjusted to the booking periods of each targeted country and language.',
      },
      {
        title: 'On-site shoots',
        text: 'Vertical videos filmed at your venue, with consent from the people filmed.',
      },
      {
        title: 'Search + social',
        text: 'Google Ads for existing demand, Meta and TikTok for inspiration, remarketing to close.',
      },
      {
        title: 'Booking tracking',
        text: 'Tracking bookings, calls and messages, and cost per booking by channel.',
      },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Digital advertising',
        serviceShort: 'advertising',
        city: 'Marrakesh',
        proof:
          'it films real videos at venues, runs Google Ads, Meta and TikTok around tourism seasonality and measures cost per booking.',
      }),
      {
        question: 'Can you target travellers abroad?',
        answer:
          'Yes. Campaigns can target specific countries, languages and interests, with messages adapted to each market and results measured separately.',
      },
      {
        question: 'When should high-season campaigns start?',
        answer:
          'Before the booking windows of targeted markets, which often precede the stay by several weeks. We build a calendar from your past booking data.',
      },
      {
        question: 'Can advertising increase direct bookings?',
        answer:
          'Yes, if the site makes booking easy and campaigns are tracked through to booking. We check the booking journey before investing in ads.',
      },
    ],
    seo: {
      title: 'Advertising agency in Marrakesh | Hooked Agency',
      description:
        'Digital advertising agency in Marrakesh: Google Ads, Meta, TikTok and on-site video for hospitality, activities and local businesses. Request a quote.',
    },
  },
  '102-40': {
    slug: 'advertising-agency-tangier',
    h1: 'Advertising agency in Tangier',
    intro:
      'Digital advertising campaigns for Tangier businesses: B2B lead generation, local sales, recruitment and awareness, with results tracking.',
    directAnswer:
      'Hooked Agency runs digital advertising campaigns for Tangier businesses: Google Ads on supplier and product searches, LinkedIn Ads to reach industrial decision-makers, Meta and TikTok for shops and the public. The team is based in Casablanca, travels to Tangier for shoots and measures every campaign in enquiries, meetings and sales.',
    aboutHooked: about('Tangier', 'digital advertising, ad creative and acquisition'),
    localContent:
      'In Tangier, digital advertising serves very different goals depending on the business. Industrial and logistics companies look for clients, often abroad: their campaigns run on Google Ads for technical queries and on LinkedIn, with messages in French, English and sometimes Spanish. The city’s growth also creates major hiring needs, for which targeted social campaigns work well. On the consumer side, shops, restaurants, schools, clinics and property developers address a fast-growing population spread across the city centre, Malabata, Boukhalef and new districts, as well as summer visitors. Each goal needs its own campaign structure, targeting and creative.',
    localSectors: [
      {
        title: 'Industry and subcontracting',
        text: 'Google Ads on supplier queries and LinkedIn Ads aimed at buyers, in several languages.',
      },
      {
        title: 'Logistics and transport',
        text: 'Quote-request campaigns targeted by flow and area.',
      },
      {
        title: 'Recruitment',
        text: 'Job and employer-brand campaigns on Meta, TikTok and LinkedIn.',
      },
      {
        title: 'Retail and real estate',
        text: 'Neighbourhood-targeted campaigns, project launches and seasonal promotions.',
      },
    ],
    localProblems: [
      {
        title: 'One campaign for every goal',
        text: 'Mixing recruitment, awareness and sales in one campaign confuses optimisation and results.',
      },
      {
        title: 'Foreign buyers not targeted',
        text: 'French-only campaigns limited to Morocco miss part of potential clients.',
      },
      {
        title: 'Unqualified leads',
        text: 'Overly open forms produce contacts sales teams cannot follow up.',
      },
    ],
    localSolutions: [
      {
        title: 'Structure by goal',
        text: 'Separate campaigns for B2B enquiries, local sales and recruitment, each with its KPIs.',
      },
      {
        title: 'Multilingual targeting',
        text: 'Messages and landing pages in French, English and Arabic depending on target markets.',
      },
      {
        title: 'Enquiry qualification',
        text: 'Forms with qualifying questions and CRM hand-off for follow-up to signature.',
      },
      {
        title: 'Creative filmed in Tangier',
        text: 'Videos of your sites, teams and products adapted to each platform’s formats.',
      },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Digital advertising',
        serviceShort: 'advertising',
        city: 'Tangier',
        proof:
          'it separates B2B, consumer and recruitment campaigns, runs Google Ads, LinkedIn, Meta and TikTok and tracks enquiries into the CRM.',
      }),
      {
        question: 'Is LinkedIn Ads useful for an industrial company in Tangier?',
        answer:
          'Yes, to reach buyers, engineers or logistics managers by job function and industry, including internationally. It works well alongside Google Ads on supplier queries.',
      },
      {
        question: 'Do you run recruitment campaigns?',
        answer:
          'Yes. Job and employer-brand campaigns are structured separately, with suitable forms and tracking of applications received.',
      },
      {
        question: 'How do you measure results?',
        answer:
          'By goal: cost per qualified enquiry and per meeting for B2B, cost per sale or store visit for consumers, cost per application for recruitment.',
      },
    ],
    seo: {
      title: 'Advertising agency in Tangier | Hooked Agency',
      description:
        'Digital advertising agency in Tangier: Google Ads, LinkedIn, Meta and TikTok for B2B enquiries, local sales and recruitment. Based in Casablanca. Get a quote.',
    },
  },
}
