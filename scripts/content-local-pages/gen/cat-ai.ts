import type { Category } from './types'

/** IA et automatisation : intelligence artificielle, automatisation marketing, chatbots IA, intégration CRM. */
export const AI: Category = {
  key: 'ai',
  themes: {
    b2b: {
      fr: {
        sector: 'Dans les services B2B, une grande partie du temps commercial part dans des tâches répétitives : qualification, relances, devis, comptes rendus et mise à jour du CRM.',
        problem: { title: 'Des prospects perdus entre deux outils', text: 'Les demandes arrivent par le site, l’e-mail, LinkedIn et WhatsApp, sans fiche commune : personne ne sait qui a relancé qui.' },
        solution: { title: 'Un pipeline commercial automatisé', text: 'Centralisation des demandes dans le CRM, qualification assistée, relances programmées et tableaux de bord de suivi pour l’équipe commerciale.' },
      },
      en: {
        sector: 'In B2B services, a large part of sales time goes into repetitive tasks: qualification, follow-ups, quotes, meeting notes and CRM updates.',
        problem: { title: 'Prospects lost between tools', text: 'Enquiries arrive via the website, email, LinkedIn and WhatsApp with no shared record: nobody knows who followed up with whom.' },
        solution: { title: 'An automated sales pipeline', text: 'Enquiries centralised in the CRM, assisted qualification, scheduled follow-ups and tracking dashboards for the sales team.' },
      },
      ar: {
        sector: 'في خدمات الشركات، يضيع جزء كبير من وقت البيع في مهام متكررة: التأهيل والتذكير وعروض الأسعار ومحاضر الاجتماعات وتحديث نظام إدارة العملاء.',
        problem: { title: 'عملاء محتملون ضائعون بين الأدوات', text: 'تصل الطلبات عبر الموقع والبريد الإلكتروني ولينكدإن وواتساب دون ملف موحد: لا أحد يعرف من تواصل مع من.' },
        solution: { title: 'مسار تجاري مؤتمت', text: 'تجميع الطلبات في نظام إدارة العملاء، وتأهيل مساعد، وتذكيرات مبرمجة، ولوحات قيادة لتتبع فريق البيع.' },
      },
    },
    retail: {
      fr: {
        sector: 'Pour le commerce et l’e-commerce, les mêmes questions reviennent sans cesse — prix, stock, livraison, retours — souvent sur WhatsApp et en dehors des heures d’ouverture.',
        problem: { title: 'Un service client débordé', text: 'L’équipe passe ses journées à répondre aux mêmes questions et à confirmer les commandes à la main, au détriment des demandes complexes.' },
        solution: { title: 'Réponses et confirmations automatisées', text: 'Assistant qui répond aux questions fréquentes à partir de vos informations validées, confirmation automatique des commandes et transfert vers un humain si nécessaire.' },
      },
      en: {
        sector: 'For retail and e-commerce, the same questions keep coming back — price, stock, delivery, returns — often on WhatsApp and outside opening hours.',
        problem: { title: 'Overwhelmed customer service', text: 'The team spends its days answering the same questions and confirming orders by hand, at the expense of complex requests.' },
        solution: { title: 'Automated answers and confirmations', text: 'An assistant answering frequent questions from your validated information, automatic order confirmation and hand-over to a human when needed.' },
      },
      ar: {
        sector: 'بالنسبة للتجارة والتجارة الإلكترونية، تتكرر الأسئلة نفسها باستمرار — الثمن والمخزون والتوصيل والإرجاع — غالبا عبر واتساب وخارج أوقات العمل.',
        problem: { title: 'خدمة زبناء مثقلة', text: 'يقضي الفريق يومه في الرد على الأسئلة نفسها وتأكيد الطلبات يدويا، على حساب الطلبات المعقدة.' },
        solution: { title: 'أجوبة وتأكيدات مؤتمتة', text: 'مساعد يجيب عن الأسئلة المتكررة انطلاقا من معلوماتكم المصادق عليها، وتأكيد آلي للطلبات، وتحويل إلى موظف عند الحاجة.' },
      },
    },
    realestate: {
      fr: {
        sector: 'En immobilier, la rapidité de réponse est décisive : un prospect qui attend un rappel contacte souvent un autre promoteur dans la journée.',
        problem: { title: 'Des prospects rappelés trop tard', text: 'Les demandes du week-end et du soir sont traitées des jours plus tard, et les informations de budget et de délai se perdent.' },
        solution: { title: 'Qualification et prise de rendez-vous immédiates', text: 'Assistant qui répond sur le programme, recueille budget et délai, propose un créneau de visite et transmet la fiche complète au commercial.' },
      },
      en: {
        sector: 'In real estate, response speed is decisive: a prospect waiting for a call-back often contacts another developer the same day.',
        problem: { title: 'Prospects called back too late', text: 'Weekend and evening enquiries are handled days later, and budget and timing information gets lost.' },
        solution: { title: 'Immediate qualification and booking', text: 'An assistant answering questions on the programme, collecting budget and timing, offering a visit slot and passing the full record to the salesperson.' },
      },
      ar: {
        sector: 'في العقار، سرعة الرد حاسمة: العميل الذي ينتظر الاتصال غالبا ما يتواصل مع منعش آخر في اليوم نفسه.',
        problem: { title: 'عملاء يتصل بهم متأخرا', text: 'تعالج طلبات نهاية الأسبوع والمساء بعد أيام، وتضيع معلومات الميزانية والأجل.' },
        solution: { title: 'تأهيل وحجز موعد فوري', text: 'مساعد يجيب عن المشروع، ويجمع الميزانية والأجل، ويقترح موعد زيارة، وينقل الملف كاملا إلى المندوب.' },
      },
    },
    education: {
      fr: {
        sector: 'Pour une école ou un centre de formation, la période d’inscription concentre des centaines de questions identiques sur les frais, les conditions d’admission et le calendrier.',
        problem: { title: 'Un pic de demandes ingérable', text: 'Pendant les inscriptions, le secrétariat ne peut pas répondre à tout : des familles intéressées restent sans réponse.' },
        solution: { title: 'Un assistant d’admission', text: 'Réponses aux questions fréquentes à partir du règlement validé, pré-inscription guidée, rappels automatiques et suivi des dossiers par l’équipe.' },
      },
      en: {
        sector: 'For a school or training centre, the enrolment period brings hundreds of identical questions about fees, admission requirements and the calendar.',
        problem: { title: 'An unmanageable peak of enquiries', text: 'During enrolment, the office cannot answer everything: interested families go unanswered.' },
        solution: { title: 'An admissions assistant', text: 'Answers to frequent questions from the validated regulations, guided pre-registration, automatic reminders and application tracking by the team.' },
      },
      ar: {
        sector: 'بالنسبة للمدرسة أو مركز التكوين، تجمع فترة التسجيل مئات الأسئلة المتطابقة حول الرسوم وشروط القبول والجدول الزمني.',
        problem: { title: 'ذروة طلبات يصعب تدبيرها', text: 'خلال التسجيلات، لا تستطيع الكتابة الرد على كل شيء: تبقى أسر مهتمة دون جواب.' },
        solution: { title: 'مساعد للقبول', text: 'أجوبة عن الأسئلة المتكررة انطلاقا من النظام المصادق عليه، وتسجيل أولي موجه، وتذكيرات آلية، وتتبع الملفات من طرف الفريق.' },
      },
    },
    health: {
      fr: {
        sector: 'En santé, l’automatisation doit soulager l’accueil sans jamais remplacer l’avis médical, et protéger strictement les données des patients.',
        problem: { title: 'Un accueil saturé et des rendez-vous oubliés', text: 'Le téléphone sonne sans arrêt et les patients oublient leurs rendez-vous, ce qui désorganise les plannings.' },
        solution: { title: 'Rendez-vous et rappels sans donnée médicale', text: 'Prise de rendez-vous et rappels automatiques, réponses aux questions pratiques uniquement, aucun conseil médical, données hébergées et traitées conformément à la loi 09-08.' },
      },
      en: {
        sector: 'In healthcare, automation must relieve the front desk without ever replacing medical advice, and must strictly protect patient data.',
        problem: { title: 'A saturated front desk and missed appointments', text: 'The phone never stops ringing and patients forget their appointments, which disrupts schedules.' },
        solution: { title: 'Bookings and reminders with no medical data', text: 'Automatic booking and reminders, answers to practical questions only, no medical advice, data hosted and processed in line with Moroccan law 09-08.' },
      },
      ar: {
        sector: 'في مجال الصحة، يجب أن تخفف الأتمتة عن الاستقبال دون أن تعوض الرأي الطبي أبدا، وأن تحمي بيانات المرضى بصرامة.',
        problem: { title: 'استقبال مكتظ ومواعيد منسية', text: 'لا يتوقف الهاتف عن الرنين وينسى المرضى مواعيدهم، مما يربك الجداول.' },
        solution: { title: 'مواعيد وتذكيرات دون بيانات طبية', text: 'حجز وتذكير آليان، وأجوبة عن الأسئلة العملية فقط، ولا نصائح طبية، وبيانات مستضافة ومعالجة وفق القانون 09-08.' },
      },
    },
    tourism: {
      fr: {
        sector: 'Pour l’hôtellerie et les activités, les voyageurs écrivent à toute heure et dans plusieurs langues : disponibilités, transferts, activités, horaires.',
        problem: { title: 'Des messages étrangers sans réponse la nuit', text: 'À cause du décalage horaire, beaucoup de demandes arrivent la nuit : le voyageur réserve ailleurs avant le matin.' },
        solution: { title: 'Un assistant multilingue de réservation', text: 'Réponses en plusieurs langues à partir de vos informations validées, orientation vers la réservation directe et transfert à la réception pour les demandes particulières.' },
      },
      en: {
        sector: 'For hotels and activities, travellers write at any hour and in several languages: availability, transfers, activities, schedules.',
        problem: { title: 'Foreign messages unanswered at night', text: 'Because of time differences, many enquiries arrive at night: the traveller books elsewhere before morning.' },
        solution: { title: 'A multilingual booking assistant', text: 'Answers in several languages from your validated information, guidance to direct booking and hand-over to reception for special requests.' },
      },
      ar: {
        sector: 'بالنسبة للفندقة والأنشطة، يكتب المسافرون في أي ساعة وبعدة لغات: التوفر والنقل والأنشطة والمواعيد.',
        problem: { title: 'رسائل أجنبية دون رد ليلا', text: 'بسبب فارق التوقيت، تصل طلبات كثيرة ليلا: فيحجز المسافر في مكان آخر قبل الصباح.' },
        solution: { title: 'مساعد حجز متعدد اللغات', text: 'أجوبة بعدة لغات انطلاقا من معلوماتكم المصادق عليها، وتوجيه نحو الحجز المباشر، وتحويل إلى الاستقبال للطلبات الخاصة.' },
      },
    },
    industry: {
      fr: {
        sector: 'Pour l’industrie et la logistique, l’automatisation sert surtout les échanges commerciaux et documentaires : demandes de devis, suivi des commandes, fiches techniques.',
        problem: { title: 'Des devis lents', text: 'Chaque demande de devis passe par plusieurs personnes et plusieurs fichiers : la réponse arrive après celle du concurrent.' },
        solution: { title: 'Un traitement des demandes structuré', text: 'Formulaire de devis structuré, routage automatique vers le bon interlocuteur, suivi dans le CRM et réponses documentaires assistées.' },
      },
      en: {
        sector: 'For manufacturing and logistics, automation mainly serves commercial and document exchanges: quote requests, order tracking, data sheets.',
        problem: { title: 'Slow quotes', text: 'Each quote request goes through several people and files: the answer arrives after the competitor’s.' },
        solution: { title: 'Structured request handling', text: 'A structured quote form, automatic routing to the right contact, CRM tracking and assisted document replies.' },
      },
      ar: {
        sector: 'بالنسبة للصناعة واللوجستيك، تخدم الأتمتة أساسا المبادلات التجارية والوثائقية: طلبات عروض الأسعار وتتبع الطلبيات والبطاقات التقنية.',
        problem: { title: 'عروض أسعار بطيئة', text: 'يمر كل طلب عرض سعر عبر عدة أشخاص وملفات: يصل الجواب بعد جواب المنافس.' },
        solution: { title: 'معالجة منظمة للطلبات', text: 'استمارة عرض سعر منظمة، وتوجيه آلي نحو المخاطب المناسب، وتتبع في نظام إدارة العملاء، وأجوبة وثائقية مساعدة.' },
      },
    },
    agrifood: {
      fr: {
        sector: 'Pour l’agroalimentaire et la pêche, les échanges avec les acheteurs portent sur les disponibilités, les calibres, les prix du jour et la logistique : des informations qui changent vite.',
        problem: { title: 'Des disponibilités communiquées à la main', text: 'Chaque acheteur reçoit les disponibilités par téléphone ou par message individuel : erreurs, oublis et temps perdu.' },
        solution: { title: 'Diffusion et suivi automatisés', text: 'Mise à jour centralisée des disponibilités, envoi automatique aux acheteurs concernés, suivi des demandes dans le CRM et rapports réguliers.' },
      },
      en: {
        sector: 'For agri-food and fishing, exchanges with buyers cover availability, grades, daily prices and logistics: information that changes fast.',
        problem: { title: 'Availability shared by hand', text: 'Each buyer receives availability by phone or individual message: errors, omissions and wasted time.' },
        solution: { title: 'Automated distribution and tracking', text: 'Centralised availability updates, automatic sending to the relevant buyers, enquiry tracking in the CRM and regular reports.' },
      },
      ar: {
        sector: 'بالنسبة للصناعات الغذائية والصيد، تتعلق المبادلات مع المشترين بالتوفر والأحجام وأسعار اليوم واللوجستيك: معلومات تتغير بسرعة.',
        problem: { title: 'توفر يبلغ يدويا', text: 'يتلقى كل مشتر معلومات التوفر عبر الهاتف أو رسالة فردية: أخطاء ونسيان ووقت ضائع.' },
        solution: { title: 'نشر وتتبع مؤتمتان', text: 'تحديث مركزي للتوفر، وإرسال آلي للمشترين المعنيين، وتتبع الطلبات في نظام إدارة العملاء، وتقارير منتظمة.' },
      },
    },
  },
  market: {
    casablanca: {
      fr: 'À Casablanca, de nombreuses entreprises ont déjà un CRM, des outils marketing et des équipes commerciales structurées, mais ces outils communiquent mal entre eux. L’enjeu n’est pas d’ajouter un outil de plus, mais de connecter l’existant et d’automatiser les tâches à faible valeur.',
      en: 'In Casablanca, many companies already have a CRM, marketing tools and structured sales teams, but these tools do not talk to each other well. The challenge is not adding one more tool but connecting what exists and automating low-value tasks.',
      ar: 'في الدار البيضاء، تملك شركات كثيرة نظاما لإدارة العملاء وأدوات تسويقية وفرق بيع منظمة، لكن هذه الأدوات لا تتواصل جيدا فيما بينها. الرهان ليس إضافة أداة أخرى، بل ربط الموجود وأتمتة المهام ذات القيمة الضعيفة.',
    },
    rabat: {
      fr: 'À Rabat, les organisations — établissements d’enseignement, cliniques, cabinets, associations professionnelles — gèrent beaucoup de demandes d’information et de dossiers. L’automatisation y doit être sobre, traçable et respectueuse des données personnelles.',
      en: 'In Rabat, organisations — education providers, clinics, firms, professional associations — handle many information requests and files. Automation there must be sober, traceable and respectful of personal data.',
      ar: 'في الرباط، تدبر المؤسسات — مؤسسات التعليم والمصحات والمكاتب والجمعيات المهنية — عددا كبيرا من طلبات المعلومات والملفات. يجب أن تكون الأتمتة رصينة وقابلة للتتبع ومحترمة للمعطيات الشخصية.',
    },
    marrakech: {
      fr: 'À Marrakech, les établissements touristiques reçoivent des demandes du monde entier, à toute heure et dans de nombreuses langues. Les assistants multilingues et l’automatisation des réservations y répondent à un besoin concret.',
      en: 'In Marrakech, tourism businesses receive enquiries from all over the world, at any hour and in many languages. Multilingual assistants and booking automation meet a concrete need there.',
      ar: 'في مراكش، تتلقى المؤسسات السياحية طلبات من العالم كله، في كل ساعة وبلغات كثيرة. تستجيب المساعدات متعددة اللغات وأتمتة الحجوزات لحاجة ملموسة.',
    },
    tanger: {
      fr: 'À Tanger, les entreprises tournées vers l’export et la logistique échangent avec des partenaires étrangers dans plusieurs langues et sur des flux documentaires importants. Automatiser ces échanges libère du temps commercial.',
      en: 'In Tangier, export and logistics companies exchange with foreign partners in several languages and handle large document flows. Automating these exchanges frees up sales time.',
      ar: 'في طنجة، تتعامل الشركات المتجهة نحو التصدير واللوجستيك مع شركاء أجانب بعدة لغات وتدبر تدفقات وثائقية كبيرة. أتمتة هذه المبادلات تحرر وقتا للعمل التجاري.',
    },
    agadir: {
      fr: 'À Agadir, l’activité saisonnière crée des pics de demandes que les équipes ne peuvent pas absorber, côté tourisme comme côté export agricole. Les automatisations permettent de tenir ces pics sans recruter à chaque saison.',
      en: 'In Agadir, seasonal activity creates peaks of enquiries that teams cannot absorb, in tourism as in agricultural export. Automation makes it possible to handle these peaks without hiring every season.',
      ar: 'في أكادير، يخلق النشاط الموسمي ذروات من الطلبات لا تستطيع الفرق استيعابها، في السياحة كما في التصدير الفلاحي. تسمح الأتمتة بمواجهة هذه الذروات دون توظيف في كل موسم.',
    },
    dakhla: {
      fr: 'À Dakhla, les équipes sont souvent réduites et les clients éloignés, dans d’autres fuseaux horaires. Un assistant qui répond à toute heure et un CRM qui centralise les demandes compensent la distance sans alourdir l’organisation.',
      en: 'In Dakhla, teams are often small and customers far away, in other time zones. An assistant that answers at any hour and a CRM that centralises enquiries compensate for distance without weighing down the organisation.',
      ar: 'في الداخلة، غالبا ما تكون الفرق صغيرة والزبناء بعيدين في مناطق زمنية أخرى. مساعد يجيب في كل ساعة ونظام لإدارة العملاء يجمع الطلبات يعوضان المسافة دون إثقال التنظيم.',
    },
    mohammedia: {
      fr: 'À Mohammedia, beaucoup d’entreprises sont des PME industrielles, commerciales ou de services qui n’ont pas d’équipe informatique dédiée. Des automatisations simples, bien documentées et maintenues par un prestataire proche leur apportent un gain immédiat.',
      en: 'In Mohammedia, many companies are industrial, retail or service SMEs without a dedicated IT team. Simple, well-documented automations maintained by a nearby provider bring them an immediate gain.',
      ar: 'في المحمدية، كثير من الشركات مقاولات صغرى ومتوسطة صناعية أو تجارية أو خدماتية دون فريق معلوماتي خاص. تمنحها الأتمتة البسيطة والموثقة التي يصونها مزود قريب ربحا فوريا.',
    },
    fes: {
      fr: 'À Fès, l’adoption de l’IA et de l’automatisation par les entreprises locales est encore en devenir. Les premiers projets doivent rester simples et mesurables — répondre plus vite, ne plus perdre de demande — avant d’aller plus loin.',
      en: 'In Fez, local businesses are still in the early stages of adopting AI and automation. First projects should remain simple and measurable — answer faster, stop losing enquiries — before going further.',
      ar: 'في فاس، ما زال اعتماد الشركات المحلية على الذكاء الاصطناعي والأتمتة في بدايته. يجب أن تبقى المشاريع الأولى بسيطة وقابلة للقياس — الرد بسرعة أكبر وعدم إضاعة أي طلب — قبل التقدم أكثر.',
    },
  },
}
