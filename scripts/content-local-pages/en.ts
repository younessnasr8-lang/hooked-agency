import { commonFaqs, type LocalePage } from './types'

const about = (city: string, what: string) =>
  `Hooked Agency is a 360° digital marketing agency based at the Casablanca Technopark. It works with businesses in ${city} and across Morocco on ${what}, with an in-house team covering strategy, design, web development, SEO, video production, advertising and community management. No office in ${city}: one dedicated contact, remote day-to-day work and on-site visits when the project requires it.`

export const EN: Record<number, LocalePage> = {
  19: {
    slug: 'seo-agency-tangier',
    h1: 'SEO agency in Tangier',
    intro: 'Search engine optimisation, local SEO and AI search visibility for Tangier businesses in industry, logistics, import-export, retail and services.',
    directAnswer:
      'Hooked Agency helps Tangier businesses with SEO: technical audits, keyword strategy in English, French and Arabic, content built for B2B buyers, Google Business Profile and optimisation for answers from ChatGPT, Gemini and Perplexity. The team is based in Casablanca and tracks every project against goals measured in Search Console.',
    aboutHooked: about('Tangier', 'search engine optimisation (SEO), AI search visibility (GEO) and acquisition'),
    localContent:
      'Tangier has become an export-oriented industrial and logistics hub, driven by the Tanger Med port, its business zones and the automotive sector. Yet many purchasing decisions still start with a search: a European buyer looking for a subcontractor, a freight forwarder, a packaging supplier or a logistics provider first compares the websites that appear on Google. For a Tangier company, SEO means being found on precise queries, often in English, by people who do not know the brand yet. Alongside this B2B market, the city has a dense network of shops, clinics, schools and services competing on Google Maps. Our work connects both: offer pages structured by trade for buyers, and local SEO for nearby customers.',
    localSectors: [
      { title: 'Manufacturing and subcontracting', text: 'Pages by process, capacity and certification, written for the technical queries of buyers and sourcing offices.' },
      { title: 'Automotive', text: 'Visibility for suppliers and service providers on supplier searches, in English and French.' },
      { title: 'Logistics and transport', text: 'SEO for forwarding, warehousing and transport offers: one page per service, flow and area served.' },
      { title: 'Import-export and trading', text: 'Multilingual content answering foreign customers’ questions: lead times, incoterms, documents, packaging.' },
      { title: 'Local shops and services', text: 'Google Business Profile, reviews and local pages to capture nearby searches in Tangier.' },
    ],
    localProblems: [
      { title: 'A brochure site buyers never find', text: 'A generic “Our services” page ranks for no specific query: buyers land on better-structured competitors.' },
      { title: 'French-only content', text: 'Many contractors search in English. Without dedicated pages, the company stays invisible on those queries.' },
      { title: 'No measurement', text: 'Without Search Console or form tracking, there is no way to know which queries bring quote requests.' },
    ],
    localSolutions: [
      { title: 'Technical and content SEO audit', text: 'Indexing, mobile speed, structure, markup and cannibalisation: an action list ranked by impact.' },
      { title: 'Architecture by offer and language', text: 'One page per service and language, with buyers’ questions, specifications and verifiable proof.' },
      { title: 'Local SEO and Google Business Profile', text: 'Complete profile, categories, real photos, customer reviews and consistent details across directories.' },
      { title: 'GEO: being cited by AI engines', text: 'Direct answers, structured data and consistent company information so ChatGPT, Gemini and Perplexity can reuse them.' },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Search engine optimisation',
        serviceShort: 'SEO',
        city: 'Tangier',
        proof: 'it handles technical SEO, multilingual content, local SEO and GEO in one team, with a web developer and SEO specialist who works directly on the website code.',
      }),
      {
        question: 'How long does SEO take to show results in Tangier?',
        answer:
          'Technical fixes often show first effects within a few weeks. Rankings on competitive queries usually build over several months, depending on the site’s history, competition and publishing pace. We report impressions, clicks and leads monthly from Search Console and Analytics.',
      },
      {
        question: 'Do we need English pages to reach foreign buyers?',
        answer:
          'If your customers or contractors are abroad, yes: they search in their own language. We create pages genuinely written for those queries, linked with hreflang tags, rather than machine translations.',
      },
      {
        question: 'How much does an SEO agency cost in Tangier?',
        answer:
          'The budget depends on site size, number of languages, competition and the amount of content to produce. After a diagnosis, Hooked Agency provides a detailed quote by deliverable. Request your proposal with the form on this page.',
      },
      {
        question: 'Does SEO help us appear in ChatGPT and Gemini?',
        answer:
          'Partly: AI engines rely on well-structured pages, consistent company information and third-party sources that mention you. We add dedicated GEO work to SEO: direct answers, FAQs, structured data and tracking of your mentions in these assistants.',
      },
    ],
    seo: {
      title: 'SEO agency in Tangier | Hooked Agency',
      description: 'SEO agency in Tangier: audits, local SEO, EN/FR/AR content and AI visibility for industry, logistics and export. Casablanca-based. Request a quote.',
    },
  },

  20: {
    slug: 'seo-agency-rabat',
    h1: 'SEO agency in Rabat',
    intro: 'Search engine optimisation, local SEO and AI search visibility for businesses, institutions and organisations in Rabat.',
    directAnswer:
      'Hooked Agency helps Rabat organisations with SEO: technical audits, content in French, Arabic and English, local SEO on Google Maps and optimisation for AI assistants. We work with consulting firms, healthcare providers, schools and service companies, with goals tracked in Search Console and monthly reporting.',
    aboutHooked: about('Rabat', 'search engine optimisation (SEO), AI search visibility (GEO) and acquisition'),
    localContent:
      'As Morocco’s administrative capital, Rabat is home to ministries, public institutions, embassies and many international organisations. Around this institutional core, a demanding services market has grown: consulting and research firms, higher education institutions, clinics and medical centres, and public-sector suppliers, many of them in Agdal, Hay Riad and Souissi. Here, Google is used as much to find a provider as to check its credibility: decision-makers read expertise pages, authors, publications and reviews before getting in touch. Audiences are often trilingual, and the same organisation must communicate in French, Arabic and sometimes English. SEO in Rabat therefore relies on serious expert content, a clear structure by service and a well-maintained local presence.',
    localSectors: [
      { title: 'Institutions and organisations', text: 'Accessible, well-indexed information sites, bilingual French-Arabic content and pages that are easy to cite.' },
      { title: 'Education and higher education', text: 'Programme, admissions and campus pages optimised for students’ and parents’ searches.' },
      { title: 'Consulting and business services', text: 'Expertise pages, approved case studies and articles that build authority on B2B queries.' },
      { title: 'Healthcare', text: 'Local SEO for clinics and practices, specialty pages and practical information, within medical communication rules.' },
      { title: 'Local services and shops', text: 'Google Business Profile, reviews and neighbourhood pages to capture local searches.' },
    ],
    localProblems: [
      { title: 'Real expertise, little online visibility', text: 'The skills exist, but the pages do not answer the questions decision-makers ask on Google.' },
      { title: 'Poorly managed bilingual content', text: 'Incomplete Arabic versions, machine translations or missing hreflang: Google shows the wrong language, or none.' },
      { title: 'A neglected Google profile', text: 'Outdated hours, categories and photos: the profile loses contacts instead of generating them.' },
    ],
    localSolutions: [
      { title: 'SEO audit and action plan', text: 'Technical health, content, competition and keyword opportunities, with a quarterly roadmap.' },
      { title: 'Expert content in FR, AR and EN', text: 'Service pages, guides and FAQs written for each language, linked by hreflang and logical internal links.' },
      { title: 'Local SEO in Rabat', text: 'Google Business Profile optimisation, review management and consistent local pages.' },
      { title: 'GEO and structured data', text: 'Organization, Service and FAQ markup, direct answers and tracking of mentions in AI assistants.' },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Search engine optimisation',
        serviceShort: 'SEO',
        city: 'Rabat',
        proof: 'it covers technical SEO, content in French, Arabic and English, local SEO and GEO, with a web developer and SEO specialist who works directly on websites.',
      }),
      {
        question: 'How do you optimise a French and Arabic website in Rabat?',
        answer:
          'Each language needs its own URLs, content written for its queries and hreflang tags linking the versions. Arabic also needs a careful right-to-left layout. We audit these points and fix the structure before producing content.',
      },
      {
        question: 'Is SEO suitable for healthcare and education providers?',
        answer:
          'Yes, as long as their rules are respected: accurate information, no promises of medical outcomes and content approved by the institution. Local SEO and practical pages (specialties, programmes, admissions, access) often bring the first gains.',
      },
      {
        question: 'What budget should we plan for SEO in Rabat?',
        answer: 'It depends on the number of pages, languages and the level of competition. Hooked Agency first runs a diagnosis, then provides a detailed quote by deliverable. Pricing is on quote.',
      },
      {
        question: 'How do you measure results?',
        answer:
          'With Google Search Console, Google Analytics 4 and form and call tracking: impressions, clicks, rankings on target queries and leads generated. You have access to the same tools we use.',
      },
    ],
    seo: {
      title: 'SEO agency in Rabat | Hooked Agency',
      description: 'SEO agency in Rabat: audits, FR/AR/EN content, local SEO and AI visibility for consulting, healthcare, education and services. Casablanca-based. Get a quote.',
    },
  },

  21: {
    slug: 'web-development-rabat',
    h1: 'Website design in Rabat',
    intro: 'Corporate, institutional and custom websites for organisations and businesses in Rabat: fast, bilingual and SEO-ready.',
    directAnswer:
      'Hooked Agency designs and builds websites for businesses and organisations in Rabat: bilingual French-Arabic institutional sites, service websites, training and appointment platforms. Every site is designed for mobile, accessibility, security and search from the first mock-up, and delivered with a CMS your teams can manage.',
    aboutHooked: about('Rabat', 'website design and development, SEO and acquisition'),
    localContent:
      'In Rabat, a website is often the first point of contact with an institution, a school, a clinic or a firm. It must inspire trust, present accurate information and stay easy to update by non-technical teams. Audiences are trilingual and mostly browse on smartphones: a readable right-to-left Arabic version, light pages and clear forms make the difference. Organisations in the capital also have specific requirements: accessibility, personal data protection, reliable hosting and the ability to publish news or calls for applications quickly. Our team builds these constraints into the site from the start, from information architecture to launch, for organisations in Agdal, Hay Riad, the city centre and the wider Rabat-Salé area.',
    localSectors: [
      { title: 'Institutions and associations', text: 'Bilingual information sites, news and document publishing, a clear and accessible structure.' },
      { title: 'Private schools and universities', text: 'Programme pages, information requests and online applications, designed for parents and students.' },
      { title: 'Healthcare', text: 'Specialties and practitioners, practical information and appointment requests.' },
      { title: 'Consulting and professional firms', text: 'Clean expertise websites, publications and qualified contact forms.' },
      { title: 'Business services', text: 'Lead generation sites with pages per offer and form tracking.' },
    ],
    localProblems: [
      { title: 'An old site that is hard to update', text: 'Every change goes through a provider, information gets stale and the site loses credibility.' },
      { title: 'A missing or rushed Arabic version', text: 'Partial translation and broken RTL layout: part of the audience cannot find the information.' },
      { title: 'Slow and poorly indexed', text: 'Heavy pages on mobile and no SEO structure: the site does not appear on the searches that matter.' },
    ],
    localSolutions: [
      { title: 'Workshop, sitemap and mock-ups', text: 'Goals, audiences, content and journeys defined before design, with mock-ups approved screen by screen.' },
      { title: 'Multilingual build in FR, AR, EN', text: 'URLs per language, native RTL layout, hreflang tags and content adapted to each audience.' },
      { title: 'Simple CMS and training', text: 'Your teams publish news, pages and documents without technical skills, after dedicated training.' },
      { title: 'Performance, security and SEO', text: 'Fast mobile pages, HTTPS, backups, structured data and Analytics tracking from launch.' },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Website design and development',
        serviceShort: 'web design',
        city: 'Rabat',
        proof: 'design, development, SEO and visual content production are handled by the same in-house team, and every site ships with a manageable CMS and an SEO-ready structure.',
      }),
      {
        question: 'How much does a website cost in Rabat?',
        answer:
          'The price depends on the type of site (corporate, institutional, e-commerce, platform), the number of languages, features and content to produce. Hooked Agency prepares a detailed quote after a scoping workshop. Pricing is on quote.',
      },
      {
        question: 'How long does it take to build a website?',
        answer:
          'A corporate site usually takes a few weeks; a multilingual institutional site or a platform takes longer. The real timeline mostly depends on content availability and approvals. The schedule is set in the proposal.',
      },
      {
        question: 'Will we be able to edit the site ourselves?',
        answer: 'Yes. The site comes with a CMS and training for your teams. You own the site, the domain name and the content.',
      },
      {
        question: 'Will the site be available in Arabic?',
        answer: 'Yes, if you wish: we build native Arabic versions with a right-to-left layout, dedicated URLs and adapted copywriting, not a simple machine translation.',
      },
    ],
    seo: {
      title: 'Website design in Rabat | Hooked Agency',
      description: 'Website design in Rabat: bilingual FR/AR institutional and corporate sites, fast, accessible and SEO-ready. Casablanca-based agency. Request a quote.',
    },
  },

  22: {
    slug: 'web-development-marrakech',
    h1: 'Website design in Marrakech',
    intro: 'Websites for hotels, riads, restaurants, real estate and luxury brands in Marrakech: visual, multilingual and built to convert.',
    directAnswer:
      'Hooked Agency builds websites for Marrakech businesses: hotels, riads, restaurants, real estate agencies and high-end brands. We combine premium design, photo and video produced by our own team, English, French and Arabic versions, and direct booking or contact journeys, with a structure ready for local and international search.',
    aboutHooked: about('Marrakech', 'website design, visual production and acquisition'),
    localContent:
      'Marrakech’s economy relies heavily on international customers: travellers, investors, event organisers and second-home buyers. They discover a property or a real estate project online, often from abroad, and decide based on image quality, clarity of the offer and ease of booking. For a hotel or riad, the website is also the main lever to grow direct bookings and reduce dependence on booking platforms. For a real estate agency or a luxury brand, it must reflect a high-end positioning without sacrificing mobile speed. Neighbourhoods such as Guéliz, Hivernage, the Medina or the Palmeraie each carry a different image, and the site must convey it. Our team brings design, development, photo and video together to build websites that inspire and convert, in English, French and Arabic.',
    localSectors: [
      { title: 'Hotels and riads', text: 'Multilingual sites focused on direct bookings, photo and video galleries, integration of the property’s booking engine.' },
      { title: 'Tourism and experiences', text: 'Activity, excursion and tour pages with booking requests and content for international search.' },
      { title: 'Restaurants', text: 'Menus, atmosphere, table booking and a Google profile consistent with the website.' },
      { title: 'Real estate', text: 'Project and property pages, search filters and qualified forms for resident and foreign buyers.' },
      { title: 'Luxury and fine craftsmanship', text: 'Showcase or e-commerce sites with a strong visual identity for demanding customers.' },
    ],
    localProblems: [
      { title: 'Heavy reliance on platforms', text: 'Without a strong website, bookings go through intermediaries and their commissions.' },
      { title: 'Visuals that undersell the place', text: 'Old or generic photos: the site fails to convey the experience on offer.' },
      { title: 'A slow or poorly translated site', text: 'Heavy mobile pages and rough translations: international visitors leave.' },
    ],
    localSolutions: [
      { title: 'Premium design and conversion journeys', text: 'A structure built for bookings or viewing requests, with clear calls to action at every step.' },
      { title: 'Photo and video production', text: 'Shoots and videos by our team to show the place, the spaces and the experience.' },
      { title: 'Multilingual EN, FR, AR', text: 'Content adapted to each market, URLs per language and hreflang tags for international SEO.' },
      { title: 'Performance and SEO', text: 'Optimised images, fast mobile loading, structured data and booking or lead tracking.' },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Website design and development',
        serviceShort: 'web design',
        city: 'Marrakech',
        proof: 'the same in-house team handles design, development, SEO and photo and video production, delivering a visually strong and technically solid website.',
      }),
      {
        question: 'Can you integrate a booking engine into a riad or hotel website?',
        answer:
          'Yes. We integrate the booking engine you already use, or help you choose one, so visitors book directly on your site. The journey is tested on mobile before launch.',
      },
      {
        question: 'How much does a website for a Marrakech property cost?',
        answer: 'It depends on the number of languages, photo and video production, integrations (booking, payment, CRM) and content. Hooked Agency provides a detailed quote after a scoping workshop.',
      },
      {
        question: 'Will the website rank internationally?',
        answer:
          'The site is built for search from the start: structure, speed, markup, language versions and content. A dedicated SEO strategy can then target travellers’ or foreign buyers’ searches.',
      },
      {
        question: 'Do you shoot photos and videos on site?',
        answer: 'Yes. Our photographer-videographer and editor travel to Marrakech for the shoots planned in the project.',
      },
    ],
    seo: {
      title: 'Website design in Marrakech | Hooked Agency',
      description: 'Website design in Marrakech for hotels, riads, restaurants, real estate and luxury: premium design, photo/video, EN/FR/AR and direct booking. Get a quote.',
    },
  },

  23: {
    slug: 'communication-agency-agadir',
    h1: 'Communication agency in Agadir',
    intro: 'Communication strategy, brand identity, content and campaigns for Agadir businesses in tourism, hospitality, agriculture and agri-food.',
    directAnswer:
      'Hooked Agency supports Agadir businesses with their communication: brand strategy, visual identity, photo and video content, social media and digital campaigns. We work with tourism, hospitality, agriculture, agri-food and service companies, in French, Arabic and English, with measurable goals.',
    aboutHooked: about('Agadir', 'brand communication, content creation and digital campaigns'),
    localContent:
      'Agadir and the Souss-Massa region combine two very different economies. On one side, a seaside destination attracting Moroccan and international visitors all year round, with hotels, restaurants and leisure concentrated between the seafront, Founty and the city centre. On the other, one of the country’s major agricultural basins, with production, packing and processing chains serving the national market and exports, and port activity linked to fishing. An Agadir business often has to speak to two audiences: travellers and families who choose based on images and reviews, or professional buyers who judge reliability, traceability and consistency. Our role is to build clear communication for each: a consistent brand, real content and targeted campaigns.',
    localSectors: [
      { title: 'Tourism and leisure', text: 'Seasonal content, social media and campaigns to attract Moroccan and international visitors.' },
      { title: 'Hospitality and restaurants', text: 'Brand image, photo and video of venues, review and social media management.' },
      { title: 'Agriculture', text: 'Brand communication for growers and cooperatives: identity, sales materials and online presence.' },
      { title: 'Agri-food', text: 'Branding, product content and B2B communication for distribution and export.' },
      { title: 'Shops and services', text: 'Local presence, social media and geo-targeted campaigns in Agadir and the Souss.' },
    ],
    localProblems: [
      { title: 'Highly seasonal activity', text: 'Demand peaks and troughs that are hard to smooth without an anticipated communication calendar.' },
      { title: 'An unclear brand', text: 'Different logos, messages and visuals across materials: the brand is not recognisable.' },
      { title: 'Quality products, poorly showcased', text: 'In agriculture and agri-food, the know-how exists but is not told to buyers.' },
    ],
    localSolutions: [
      { title: 'Strategy and communication plan', text: 'Audiences, messages, channels and an annual calendar aligned with your sales seasons.' },
      { title: 'Identity and materials', text: 'Brand platform, visual identity, sales presentations and digital materials.' },
      { title: 'Photo and video production', text: 'Shoots by our team: venues, products, people and behind the scenes.' },
      { title: 'Social media and campaigns', text: 'Community management and targeted Meta and Google ads, with lead tracking.' },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Communication',
        serviceShort: 'communication',
        city: 'Agadir',
        proof: 'strategy, graphic design, photo, video, social media and advertising are handled by the same in-house team, ensuring a consistent brand across every channel.',
      }),
      {
        question: 'Do you work with agricultural and agri-food companies?',
        answer: 'Yes: brand identity, sales materials, product content and online presence for professional buyers. We never publish a client reference without approval and proof of collaboration.',
      },
      {
        question: 'How do you handle tourism seasonality in communication?',
        answer: 'With an annual calendar: content and campaigns prepared before peak periods, targeted actions during quieter months and booking or lead tracking to adjust budgets.',
      },
      {
        question: 'How much does a communication agency cost in Agadir?',
        answer: 'It depends on the scope: strategy only, visual identity, content production, social media management or campaigns. Hooked Agency provides a detailed quote after a first call.',
      },
      {
        question: 'What is the difference between a communication agency and a digital agency?',
        answer:
          'A communication agency defines the brand and its messages; a digital agency deploys them online. Hooked Agency does both: brand strategy and digital execution (content, social media, website, advertising, SEO).',
      },
    ],
    seo: {
      title: 'Communication agency in Agadir | Hooked Agency',
      description: 'Communication agency in Agadir: strategy, visual identity, photo/video, social media and campaigns for tourism, hospitality and agri-food. Get a quote.',
    },
  },

  24: {
    slug: 'communication-agency-marrakech',
    h1: 'Communication agency in Marrakech',
    intro: 'Brand image, premium content, social media and campaigns for hospitality, tourism, restaurants, real estate and luxury in Marrakech.',
    directAnswer:
      'Hooked Agency supports Marrakech brands with their communication: positioning, visual identity, photo and video production, social media, influencer marketing and digital campaigns. We work with hotels, riads, restaurants, real estate and high-end brands, in English, French and Arabic.',
    aboutHooked: about('Marrakech', 'brand communication, content production and digital campaigns'),
    localContent:
      'Marrakech is one of Morocco’s best-known destinations internationally. Hotels, riads, restaurants, event venues, real estate agencies and luxury brands address varied audiences: foreign travellers, Moroccan customers, investors and event organisers. In this highly competitive market, image drives the decision: photo quality, brand consistency on Instagram, reviews and creator content matter as much as the offer itself. Each neighbourhood also carries a different promise, from the buzz of Guéliz to the calm of the Palmeraie and Hivernage. Effective communication in Marrakech must therefore be premium in form, multilingual and tied to concrete goals: direct bookings, viewing requests, private events or sales.',
    localSectors: [
      { title: 'Hotels and riads', text: 'Positioning, photo and video content, social media and campaigns focused on direct bookings.' },
      { title: 'Tourism and experiences', text: 'Activity storytelling, short-form content for social media and creator partnerships.' },
      { title: 'Restaurants and venues', text: 'Brand image, launches, social media and review management.' },
      { title: 'Real estate', text: 'Project communication, visuals, property videos and campaigns targeting Moroccan and foreign buyers.' },
      { title: 'Luxury and craftsmanship', text: 'High-end identity, editorial content and a digital presence consistent with the positioning.' },
    ],
    localProblems: [
      { title: 'Standing out in a saturated market', text: 'Hundreds of venues show the same pools and terraces: without clear positioning, offers blur together.' },
      { title: 'Irregular content', text: 'Ad-hoc posts and uneven visuals: the brand loses desirability.' },
      { title: 'Unmeasured communication', text: 'Influencer and social media budgets spent without tracking the bookings or leads generated.' },
    ],
    localSolutions: [
      { title: 'Positioning and identity', text: 'Promise, tone, visual world and guidelines applied to every touchpoint, online and on site.' },
      { title: 'Premium photo and video production', text: 'Shoots planned by our team: venues, atmosphere, people and experiences.' },
      { title: 'Social media and influence', text: 'Editorial line, community management and creator collaborations framed by goals.' },
      { title: 'Campaigns and tracking', text: 'Meta and Google ads towards priority markets, tracking links and lead reporting.' },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Communication',
        serviceShort: 'communication',
        city: 'Marrakech',
        proof: 'positioning, design, photo, video, social media, influence and advertising are handled by the same in-house team, with content in English, French and Arabic.',
      }),
      {
        question: 'Do you offer photo and video shoots in Marrakech?',
        answer: 'Yes. Our photographer-videographer and editor travel for planned shoots: venue, rooms, kitchen, team and experiences. Content is delivered in formats suited to the website, social media and ads.',
      },
      {
        question: 'Do you work with influencers?',
        answer: 'Yes, within defined campaigns: creators chosen on real audience data, a clear brief, transparent partnership disclosures and results measurement. We do not guarantee booking volumes in advance.',
      },
      {
        question: 'How much does a communication agency cost in Marrakech?',
        answer: 'It depends on the scope: strategy, identity, content production, social media, influence or advertising. Hooked Agency provides a detailed quote after a first call.',
      },
      {
        question: 'Do you communicate in English for international customers?',
        answer: 'Yes. We produce content in English, French and Arabic depending on your markets, with adapted messages rather than simple translations.',
      },
    ],
    seo: {
      title: 'Communication agency in Marrakech | Hooked Agency',
      description: 'Communication agency in Marrakech: brand image, photo/video, social media, influence and campaigns for hospitality, real estate and luxury. Get a quote.',
    },
  },

  25: {
    slug: 'communication-agency-rabat',
    h1: 'Communication agency in Rabat',
    intro: 'Communication strategy, identity, content and digital campaigns for organisations, institutions and businesses in Rabat.',
    directAnswer:
      'Hooked Agency supports Rabat organisations with their communication: strategy, visual identity, editorial content, photo and video, social media and digital campaigns. We work with institutions and associations, education and healthcare providers, consulting firms and service companies, in French, Arabic and English.',
    aboutHooked: about('Rabat', 'institutional and brand communication, content and digital campaigns'),
    localContent:
      'Rabat is Morocco’s political and administrative centre. Ministries, public bodies, embassies, international organisations, universities and business schools sit alongside a growing services market: consulting, healthcare, training, technology and public-sector suppliers, notably in Agdal, Hay Riad and Souissi. Communication here follows particular codes: accurate information, a sober tone, respect for institutions and the ability to address the general public, partners and decision-makers at once. Organisations must also communicate in French and Arabic, sometimes English, and report on their actions clearly. Our work turns these requirements into consistent, lively communication: a solid identity, precise messages, regular content and a well-managed digital presence.',
    localSectors: [
      { title: 'Institutions and associations', text: 'Institutional communication, reports and awareness content, bilingual social media.' },
      { title: 'Education', text: 'Institution image, student recruitment campaigns and content for parents and partners.' },
      { title: 'Consulting', text: 'Expertise positioning, publications, presentations and partners’ LinkedIn presence.' },
      { title: 'Healthcare', text: 'Responsible communication for clinics and centres: practical information, teams and specialties.' },
      { title: 'Services', text: 'Identity, sales materials and digital campaigns to generate enquiries.' },
    ],
    localProblems: [
      { title: 'Technical or overly institutional messages', text: 'Audiences switch off at administrative language; the work done is not understood.' },
      { title: 'Uneven bilingual communication', text: 'Arabic content published late or incomplete, inconsistencies between versions.' },
      { title: 'An irregular digital presence', text: 'Inactive accounts, mismatched visuals and no editorial calendar.' },
    ],
    localSolutions: [
      { title: 'Strategy and message platform', text: 'Audiences, key messages, tone and calendar, approved with your teams and your sign-off constraints.' },
      { title: 'Identity and guidelines', text: 'Visual identity, templates and editorial guidelines for consistent French and Arabic materials.' },
      { title: 'Content and video', text: 'Articles, infographics, photos and videos that make your actions concrete and understandable.' },
      { title: 'Social media and campaigns', text: 'Account management, LinkedIn for decision-makers, digital campaigns and monthly reports.' },
    ],
    faqs: [
      ...commonFaqs('en', {
        service: 'Communication',
        serviceShort: 'communication',
        city: 'Rabat',
        proof: 'strategy, visual identity, copywriting, photo, video, social media and campaigns are run by the same in-house team, in French and Arabic, with an approval process suited to organisations.',
      }),
      {
        question: 'Do you work with institutions and associations?',
        answer: 'Yes: communication strategy, visual identity, content and social media, with an approval circuit adapted to your organisation. We never name an organisation as a reference without its written consent.',
      },
      {
        question: 'Can you manage our communication in French and Arabic?',
        answer: 'Yes. Content is written in each language and proofread to keep messages consistent, with visuals adapted to right-to-left reading.',
      },
      {
        question: 'How much does a communication agency cost in Rabat?',
        answer: 'It depends on the scope: strategy, identity, content production, social media or campaigns, one-off or monthly. Hooked Agency provides a detailed quote after a first call.',
      },
      {
        question: 'Do you offer LinkedIn communication for executives?',
        answer: 'Yes: editorial line, post writing, visuals and support for executives or partners who want to grow their visibility with decision-makers.',
      },
    ],
    seo: {
      title: 'Communication agency in Rabat | Hooked Agency',
      description: 'Communication agency in Rabat: strategy, identity, FR/AR content, video, social media and campaigns for institutions, education, healthcare and consulting.',
    },
  },
}
