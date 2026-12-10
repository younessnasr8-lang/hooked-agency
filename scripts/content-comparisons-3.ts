/** Pages comparatives (fin) : agence SEO ou freelance, agence ou équipe interne, agence de génération de leads B2B. */
import type { ComparisonDef } from './content-comparisons'

export const COMPARISONS_3: ComparisonDef[] = [
  {
    key: 'seo-agency-vs-freelance',
    services: [103],
    loc: {
      fr: {
        title: 'Agence SEO ou consultant freelance : comment choisir ?',
        slug: 'agence-seo-ou-consultant-freelance',
        seoTitle: 'Agence SEO ou consultant freelance : comment choisir ?',
        seoDescription:
          'Compétences, disponibilité, continuité, production de contenus, coût et risques : comparer une agence SEO et un consultant freelance selon la taille de votre projet.',
        eyebrow: 'Comparatif',
        lead: 'Un consultant expert ou une équipe pluridisciplinaire : le bon choix dépend du volume de travail, des compétences nécessaires et de votre besoin de continuité.',
        answer: `Un consultant SEO freelance convient bien à un besoin ciblé — audit, accompagnement d’une équipe interne, correction technique — avec un interlocuteur unique et souvent un coût plus faible. Une agence SEO convient mieux quand le projet demande plusieurs compétences en parallèle (technique, rédaction multilingue, liens, SEO local, développement) et une continuité dans le temps. Dans les deux cas, jugez la méthode, les références vérifiables et la transparence du reporting plutôt que le statut.`,
        columns: ['Critère', 'Consultant freelance', 'Agence SEO'],
        rows: [
          ['Interlocuteur', 'Un expert unique', 'Un chef de projet et une équipe'],
          [
            'Compétences',
            'Souvent très pointues sur un domaine',
            'Technique, contenu, liens, local, développement',
          ],
          [
            'Capacité de production',
            'Limitée par le temps d’une personne',
            'Plus élevée, en parallèle',
          ],
          ['Continuité', 'Dépend de sa disponibilité', 'Assurée en cas d’absence'],
          ['Coût', 'Souvent plus faible', 'Plus élevé, périmètre plus large'],
          [
            'Idéal pour',
            'Audit, conseil, petite structure',
            'Projet multilingue, multi-villes ou refonte',
          ],
        ],
        sections: [
          {
            h: 'Choisir un freelance si…',
            md: `- Vous avez déjà une équipe capable de rédiger et de modifier le site.\n- Vous avez besoin d’un audit ou d’un regard expert ponctuel.\n- Votre site est petit et votre marché peu concurrentiel.\n- Vous voulez un contact direct avec la personne qui fait le travail.`,
          },
          {
            h: 'Choisir une agence si…',
            md: `- Vous devez produire beaucoup de contenus, en plusieurs langues.\n- Le projet combine SEO, refonte, SEO local et publicité.\n- Vous avez besoin de continuité et de délais garantis.\n- Vous voulez un reporting consolidé avec les autres canaux.`,
          },
          {
            h: 'Les questions à poser dans les deux cas',
            md: `- Qui fera concrètement le travail et avec quelle expérience vérifiable ?\n- Quelle est la méthode d’obtention de liens ?\n- Quels indicateurs suivrons-nous et à quelle fréquence ?\n- À qui appartiendront les contenus et les accès ?\n- Que se passe-t-il en fin de collaboration ?`,
          },
        ],
        faqs: [
          {
            question: 'Un freelance SEO est-il moins cher qu’une agence ?',
            answer:
              'Souvent, pour un périmètre équivalent limité. Mais un projet qui demande rédaction multilingue, technique et liens peut nécessiter plusieurs freelances, à coordonner vous-même. Comparez le coût total pour le même périmètre.',
          },
          {
            question: 'Peut-on combiner agence et freelance ?',
            answer:
              'Oui, par exemple un consultant pour l’audit et la stratégie, et une agence ou une équipe interne pour la production. Il faut alors définir clairement qui décide et qui exécute.',
          },
          {
            question: 'Comment vérifier les compétences d’un consultant SEO ?',
            answer:
              'Demandez des exemples d’audits, des projets vérifiables avec l’accord des clients, et observez s’il explique clairement ses priorités et ses limites, sans promettre de position.',
          },
        ],
        ctaTitle: 'Agence ou freelance : faisons le point',
        ctaText:
          'Nous vous disons honnêtement si votre projet justifie une agence, et quel périmètre envisager.',
      },
      en: {
        title: 'SEO agency or freelance consultant: how to choose?',
        slug: 'seo-agency-or-freelance-consultant',
        seoTitle: 'SEO agency or freelance consultant: how to choose?',
        seoDescription:
          'Skills, availability, continuity, content production, cost and risks: comparing an SEO agency and a freelance consultant according to the size of your project.',
        eyebrow: 'Comparison',
        lead: 'An expert consultant or a multidisciplinary team: the right choice depends on workload, skills required and your need for continuity.',
        answer: `A freelance SEO consultant suits a targeted need — audit, coaching an in-house team, technical fixes — with a single contact and often a lower cost. An SEO agency suits projects requiring several skills in parallel (technical, multilingual writing, links, local SEO, development) and continuity over time. Either way, judge method, verifiable references and reporting transparency rather than status.`,
        columns: ['Criterion', 'Freelance consultant', 'SEO agency'],
        rows: [
          ['Contact', 'A single expert', 'A project lead and a team'],
          [
            'Skills',
            'Often very deep in one area',
            'Technical, content, links, local, development',
          ],
          ['Capacity', 'Limited by one person’s time', 'Higher, in parallel'],
          ['Continuity', 'Depends on availability', 'Covered during absences'],
          ['Cost', 'Often lower', 'Higher, wider scope'],
          [
            'Best for',
            'Audit, advice, small business',
            'Multilingual, multi-city projects or redesigns',
          ],
        ],
        sections: [
          {
            h: 'Choose a freelancer if…',
            md: `- You already have a team able to write and edit the site.\n- You need an audit or a one-off expert view.\n- Your site is small and your market not very competitive.\n- You want direct contact with the person doing the work.`,
          },
          {
            h: 'Choose an agency if…',
            md: `- You must produce a lot of content in several languages.\n- The project combines SEO, redesign, local SEO and advertising.\n- You need continuity and committed timelines.\n- You want consolidated reporting with other channels.`,
          },
          {
            h: 'Questions to ask in both cases',
            md: `- Who will actually do the work, with what verifiable experience?\n- What is the link-building method?\n- Which KPIs will we track, and how often?\n- Who will own the content and access?\n- What happens at the end of the engagement?`,
          },
        ],
        faqs: [
          {
            question: 'Is a freelance SEO cheaper than an agency?',
            answer:
              'Often, for an equivalent limited scope. But a project needing multilingual writing, technical work and links may require several freelancers you must coordinate. Compare total cost for the same scope.',
          },
          {
            question: 'Can I combine an agency and a freelancer?',
            answer:
              'Yes, for example a consultant for audit and strategy and an agency or in-house team for production. Clearly define who decides and who executes.',
          },
          {
            question: 'How can I check an SEO consultant’s skills?',
            answer:
              'Ask for sample audits and verifiable projects shared with clients’ permission, and see whether they explain priorities and limits clearly without promising rankings.',
          },
        ],
        ctaTitle: 'Agency or freelancer: let’s review',
        ctaText:
          'We will tell you honestly whether your project justifies an agency and what scope to consider.',
      },
      ar: {
        title: 'وكالة سيو أم مستشار مستقل: كيف تختار؟',
        slug: 'وكالة-سيو-ام-مستشار-مستقل',
        seoTitle: 'وكالة سيو أم مستشار مستقل: كيف تختار؟',
        seoDescription:
          'الكفاءات والتوفر والاستمرارية وإنتاج المحتوى والتكلفة والمخاطر: مقارنة بين وكالة سيو ومستشار مستقل حسب حجم مشروعك.',
        eyebrow: 'مقارنة',
        lead: 'مستشار خبير أم فريق متعدد التخصصات: يتوقف الاختيار على حجم العمل والكفاءات المطلوبة وحاجتك إلى الاستمرارية.',
        answer: `يناسب المستشار المستقل في السيو حاجة محددة — تدقيق أو مواكبة فريق داخلي أو تصحيح تقني — مع محاور واحد وتكلفة أقل غالبا. أما وكالة السيو فتناسب المشاريع التي تتطلب عدة كفاءات بالتوازي (التقنية والكتابة بعدة لغات والروابط وSEO المحلي والتطوير) واستمرارية على المدى الطويل. وفي الحالتين، احكم على المنهجية والمراجع القابلة للتحقق ووضوح التقارير بدل الصفة.`,
        columns: ['المعيار', 'مستشار مستقل', 'وكالة سيو'],
        rows: [
          ['المحاور', 'خبير واحد', 'مسؤول مشروع وفريق'],
          ['الكفاءات', 'عميقة غالبا في مجال واحد', 'التقنية والمحتوى والروابط والمحلي والتطوير'],
          ['قدرة الإنتاج', 'محدودة بوقت شخص واحد', 'أعلى وبالتوازي'],
          ['الاستمرارية', 'تتوقف على توفره', 'مضمونة عند الغياب'],
          ['التكلفة', 'أقل غالبا', 'أعلى ونطاق أوسع'],
          [
            'مناسب لـ',
            'التدقيق والاستشارة والمقاولة الصغيرة',
            'مشاريع متعددة اللغات والمدن أو إعادة التصميم',
          ],
        ],
        sections: [
          {
            h: 'اختر مستشارا مستقلا إذا…',
            md: `- كان لديك فريق قادر على الكتابة وتعديل الموقع.\n- احتجت إلى تدقيق أو رأي خبير ظرفي.\n- كان موقعك صغيرا وسوقك قليل المنافسة.\n- أردت تواصلا مباشرا مع الشخص الذي ينجز العمل.`,
          },
          {
            h: 'اختر وكالة إذا…',
            md: `- كان عليك إنتاج محتوى كثير بعدة لغات.\n- جمع المشروع بين السيو وإعادة التصميم وSEO المحلي والإعلان.\n- احتجت إلى استمرارية وآجال ملتزم بها.\n- أردت تقارير موحدة مع القنوات الأخرى.`,
          },
          {
            h: 'أسئلة يجب طرحها في الحالتين',
            md: `- من سينجز العمل فعلا وما خبرته القابلة للتحقق؟\n- ما طريقة الحصول على الروابط؟\n- أي مؤشرات سنتابع وبأي وتيرة؟\n- لمن سيعود المحتوى والصلاحيات؟\n- ماذا يحدث عند نهاية التعاون؟`,
          },
        ],
        faqs: [
          {
            question: 'هل المستشار المستقل أرخص من الوكالة؟',
            answer:
              'غالبا بالنسبة لنطاق محدود مماثل، لكن المشروع الذي يتطلب كتابة متعددة اللغات وتقنية وروابط قد يحتاج إلى عدة مستقلين عليك التنسيق بينهم. قارن التكلفة الإجمالية للنطاق نفسه.',
          },
          {
            question: 'هل يمكن الجمع بين وكالة ومستقل؟',
            answer:
              'نعم، مثلا مستشار للتدقيق والاستراتيجية ووكالة أو فريق داخلي للإنتاج، مع تحديد واضح لمن يقرر ومن ينفذ.',
          },
          {
            question: 'كيف أتحقق من كفاءة مستشار السيو؟',
            answer:
              'اطلب نماذج تدقيق ومشاريع قابلة للتحقق بموافقة العملاء، ولاحظ هل يشرح أولوياته وحدوده بوضوح دون وعود بمراتب.',
          },
        ],
        ctaTitle: 'وكالة أم مستقل: لنقيّم وضعك',
        ctaText: 'نخبرك بصراحة هل يبرر مشروعك اللجوء إلى وكالة وما النطاق المناسب.',
      },
    },
  },
  {
    key: 'agency-vs-inhouse',
    services: [101, 116],
    loc: {
      fr: {
        title: 'Agence digitale ou équipe marketing interne : que choisir ?',
        slug: 'agence-ou-equipe-marketing-interne',
        seoTitle: 'Agence digitale ou équipe marketing interne : que choisir ?',
        seoDescription:
          'Coûts, compétences, rapidité, contrôle et continuité : comparer agence digitale et équipe marketing interne, et les modèles hybrides qui fonctionnent.',
        eyebrow: 'Comparatif',
        lead: 'Recruter, externaliser ou combiner : chaque modèle a ses forces. Voici comment décider selon votre taille et vos priorités.',
        answer: `Une équipe marketing interne connaît finement l’entreprise et reste disponible au quotidien, mais réunir en interne toutes les compétences du digital (stratégie, SEO, publicité, création, data, développement) est coûteux et long. Une agence apporte immédiatement une équipe pluridisciplinaire et un regard extérieur, mais elle doit être bien briefée et pilotée. Pour beaucoup de PME, le modèle le plus efficace est hybride : un responsable marketing interne qui pilote, et une agence qui exécute les expertises spécialisées.`,
        columns: ['Critère', 'Équipe interne', 'Agence digitale', 'Modèle hybride'],
        rows: [
          [
            'Connaissance de l’entreprise',
            'Très forte',
            'À construire',
            'Forte (via le responsable interne)',
          ],
          ['Étendue des compétences', 'Limitée par les recrutements', 'Large', 'Large'],
          ['Démarrage', 'Long (recrutement, formation)', 'Rapide', 'Rapide'],
          [
            'Coût',
            'Salaires fixes et outils',
            'Honoraires variables selon le périmètre',
            'Salaire du pilote + honoraires ciblés',
          ],
          ['Contrôle', 'Total', 'Via contrat et reporting', 'Fort'],
          ['Continuité', 'Risque en cas de départ', 'Assurée par l’équipe', 'Bonne'],
        ],
        sections: [
          {
            h: 'Quand internaliser',
            md: `- Le marketing est au cœur de votre modèle et occupe plusieurs personnes à plein temps.\n- Vous avez besoin d’une réactivité quotidienne (contenus, service client, e-commerce).\n- Vous pouvez recruter et retenir des profils spécialisés.`,
          },
          {
            h: 'Quand externaliser',
            md: `- Vous avez besoin de plusieurs expertises sans volume suffisant pour des postes à plein temps.\n- Vous voulez démarrer vite ou tester un nouveau canal.\n- Vous cherchez un regard extérieur et des méthodes éprouvées.`,
          },
          {
            h: 'Réussir le modèle hybride',
            md: `- Un responsable interne fixe les objectifs, valide et connaît les clients.\n- L’agence prend en charge les expertises (SEO, Ads, création, data) avec des livrables définis.\n- Les comptes et les données restent au nom de l’entreprise.\n- Un point régulier sur des indicateurs communs : demandes, coût par lead, ventes.`,
          },
        ],
        faqs: [
          {
            question: 'Une agence coûte-t-elle plus cher qu’un salarié ?',
            answer:
              'Cela dépend du périmètre. Une agence donne accès à plusieurs compétences pour le coût d’un périmètre défini ; un salarié coûte un salaire fixe et des outils, mais ne couvre généralement pas toutes les expertises. Comparez à compétences égales.',
          },
          {
            question: 'Peut-on internaliser après avoir travaillé avec une agence ?',
            answer:
              'Oui, si les comptes, contenus et méthodes sont documentés et restent au nom de l’entreprise. Une bonne agence facilite ce transfert.',
          },
          {
            question: 'Quel est le meilleur modèle pour une PME marocaine ?',
            answer:
              'Souvent un modèle hybride : un responsable marketing interne qui pilote et connaît les clients, avec une agence pour les compétences spécialisées. Le bon modèle dépend de votre volume d’activité et de vos ressources.',
          },
        ],
        ctaTitle: 'Quel modèle pour votre entreprise ?',
        ctaText:
          'Nous vous aidons à définir ce qui doit rester en interne et ce qui gagne à être confié à une agence.',
      },
      en: {
        title: 'Digital agency or in-house marketing team: which to choose?',
        slug: 'agency-or-in-house-marketing-team',
        seoTitle: 'Digital agency or in-house marketing team: which to choose?',
        seoDescription:
          'Costs, skills, speed, business knowledge, control and continuity: comparing a digital agency with an in-house team, and the hybrid models that work.',
        eyebrow: 'Comparison',
        lead: 'Hire, outsource or combine: each model has strengths. Here is how to decide based on your size and priorities.',
        answer: `An in-house marketing team knows the business intimately and is available day to day, but bringing every digital skill in-house (strategy, SEO, ads, creative, data, development) is expensive and slow. An agency brings a multidisciplinary team and an outside view immediately, but must be well briefed and managed. For many SMEs the most effective model is hybrid: an in-house marketing lead who steers, and an agency that delivers specialised expertise.`,
        columns: ['Criterion', 'In-house team', 'Digital agency', 'Hybrid model'],
        rows: [
          [
            'Business knowledge',
            'Very strong',
            'Must be built',
            'Strong (through the in-house lead)',
          ],
          ['Breadth of skills', 'Limited by hiring', 'Broad', 'Broad'],
          ['Start-up time', 'Long (hiring, training)', 'Fast', 'Fast'],
          [
            'Cost',
            'Fixed salaries and tools',
            'Variable fees by scope',
            'Lead’s salary + targeted fees',
          ],
          ['Control', 'Full', 'Through contract and reporting', 'Strong'],
          ['Continuity', 'Risk if someone leaves', 'Covered by the team', 'Good'],
        ],
        sections: [
          {
            h: 'When to bring it in-house',
            md: `- Marketing is core to your model and keeps several people busy full time.\n- You need daily responsiveness (content, customer service, e-commerce).\n- You can hire and retain specialised profiles.`,
          },
          {
            h: 'When to outsource',
            md: `- You need several kinds of expertise without enough volume for full-time roles.\n- You want to start fast or test a new channel.\n- You want an outside view and proven methods.`,
          },
          {
            h: 'Making the hybrid model work',
            md: `- An in-house lead sets goals, approves work and knows the customers.\n- The agency handles expertise (SEO, ads, creative, data) with defined deliverables.\n- Accounts and data stay in the company’s name.\n- Regular reviews on shared KPIs: enquiries, cost per lead, sales.`,
          },
        ],
        faqs: [
          {
            question: 'Is an agency more expensive than an employee?',
            answer:
              'It depends on scope. An agency gives access to several skills for a defined scope; an employee costs a fixed salary and tools but rarely covers every expertise. Compare like for like.',
          },
          {
            question: 'Can I bring marketing in-house after working with an agency?',
            answer:
              'Yes, if accounts, content and methods are documented and remain in the company’s name. A good agency makes that handover easy.',
          },
          {
            question: 'What is the best model for a Moroccan SME?',
            answer:
              'Often a hybrid: an in-house marketing lead who steers and knows the customers, with an agency for specialised skills. The right model depends on your activity volume and resources.',
          },
        ],
        ctaTitle: 'Which model fits your business?',
        ctaText:
          'We help you define what should stay in-house and what is better handled by an agency.',
      },
      ar: {
        title: 'وكالة رقمية أم فريق تسويق داخلي: ماذا تختار؟',
        slug: 'وكالة-رقمية-ام-فريق-تسويق-داخلي',
        seoTitle: 'وكالة رقمية أم فريق تسويق داخلي: ماذا تختار؟',
        seoDescription:
          'التكاليف والكفاءات والسرعة ومعرفة الشركة والتحكم والاستمرارية: مقارنة بين الوكالة الرقمية والفريق الداخلي والنماذج المختلطة الناجحة.',
        eyebrow: 'مقارنة',
        lead: 'التوظيف أم الإسناد الخارجي أم الجمع بينهما: لكل نموذج نقاط قوته. إليك كيف تقرر حسب حجمك وأولوياتك.',
        answer: `يعرف فريق التسويق الداخلي الشركة بدقة ويبقى متاحا يوميا، لكن جمع كل كفاءات الرقمي داخليا (الاستراتيجية والسيو والإعلان والإبداع والبيانات والتطوير) مكلف ويستغرق وقتا. أما الوكالة فتوفر فورا فريقا متعدد التخصصات ونظرة خارجية، لكن يجب تزويدها بملخص جيد وتوجيهها. وبالنسبة لكثير من المقاولات الصغيرة والمتوسطة، يكون النموذج الأنجع مختلطا: مسؤول تسويق داخلي يوجه، ووكالة تنفذ الخبرات المتخصصة.`,
        columns: ['المعيار', 'فريق داخلي', 'وكالة رقمية', 'نموذج مختلط'],
        rows: [
          ['معرفة الشركة', 'قوية جدا', 'تحتاج إلى بناء', 'قوية عبر المسؤول الداخلي'],
          ['تنوع الكفاءات', 'محدود بالتوظيف', 'واسع', 'واسع'],
          ['الانطلاق', 'طويل (التوظيف والتكوين)', 'سريع', 'سريع'],
          ['التكلفة', 'أجور ثابتة وأدوات', 'أتعاب متغيرة حسب النطاق', 'أجر المسؤول مع أتعاب محددة'],
          ['التحكم', 'كامل', 'عبر العقد والتقارير', 'قوي'],
          ['الاستمرارية', 'خطر عند المغادرة', 'يضمنها الفريق', 'جيدة'],
        ],
        sections: [
          {
            h: 'متى تختار الفريق الداخلي',
            md: `- عندما يكون التسويق في قلب نموذجك ويشغل عدة أشخاص بدوام كامل.\n- عندما تحتاج إلى تفاعل يومي (المحتوى وخدمة العملاء والتجارة الإلكترونية).\n- عندما تستطيع توظيف كفاءات متخصصة والاحتفاظ بها.`,
          },
          {
            h: 'متى تلجأ إلى وكالة',
            md: `- عندما تحتاج إلى عدة خبرات دون حجم عمل كاف لوظائف بدوام كامل.\n- عندما تريد الانطلاق بسرعة أو اختبار قناة جديدة.\n- عندما تبحث عن نظرة خارجية ومناهج مجربة.`,
          },
          {
            h: 'إنجاح النموذج المختلط',
            md: `- مسؤول داخلي يحدد الأهداف ويصادق ويعرف العملاء.\n- وكالة تتكفل بالخبرات (السيو والإعلان والإبداع والبيانات) بمخرجات محددة.\n- حسابات وبيانات تبقى باسم الشركة.\n- لقاءات منتظمة حول مؤشرات مشتركة: الطلبات وتكلفة العميل المحتمل والمبيعات.`,
          },
        ],
        faqs: [
          {
            question: 'هل الوكالة أغلى من موظف؟',
            answer:
              'يتوقف ذلك على النطاق. تتيح الوكالة الوصول إلى عدة كفاءات مقابل نطاق محدد، بينما يكلف الموظف أجرا ثابتا وأدوات لكنه نادرا ما يغطي كل الخبرات. قارن بكفاءات متساوية.',
          },
          {
            question: 'هل يمكن نقل التسويق إلى الداخل بعد العمل مع وكالة؟',
            answer:
              'نعم، إذا كانت الحسابات والمحتوى والمناهج موثقة وتبقى باسم الشركة، والوكالة الجيدة تسهل هذا الانتقال.',
          },
          {
            question: 'ما النموذج الأفضل لمقاولة مغربية صغيرة أو متوسطة؟',
            answer:
              'غالبا نموذج مختلط: مسؤول تسويق داخلي يوجه ويعرف العملاء، مع وكالة للكفاءات المتخصصة. ويتوقف النموذج المناسب على حجم نشاطك ومواردك.',
          },
        ],
        ctaTitle: 'أي نموذج يناسب شركتك؟',
        ctaText: 'نساعدك على تحديد ما يجب أن يبقى داخليا وما يستفيد من إسناده إلى وكالة.',
      },
    },
  },
  {
    key: 'b2b-lead-agency',
    services: [121, 118],
    loc: {
      fr: {
        title: 'Choisir une agence de génération de leads B2B au Maroc',
        slug: 'choisir-agence-generation-leads-b2b',
        seoTitle: 'Choisir une agence de génération de leads B2B au Maroc',
        seoDescription:
          'Ciblage, canaux, qualification, CRM, conformité loi 09-08, modèles de rémunération et indicateurs : les critères pour choisir une agence de génération de leads B2B.',
        eyebrow: 'Comparatif',
        lead: 'Une agence de génération de leads se juge aux rendez-vous et aux contrats qu’elle aide à produire, pas au volume de contacts livrés.',
        answer: `Pour choisir une agence de génération de leads B2B, vérifiez quatre points : sa capacité à comprendre votre client idéal et votre cycle de vente, les canaux qu’elle utilise (et leur conformité à la loi 09-08), la manière dont elle qualifie les leads avant de vous les transmettre, et les indicateurs sur lesquels elle accepte d’être évaluée. Préférez une agence qui suit les leads jusqu’au rendez-vous et à la signature, en lien avec votre CRM, plutôt qu’un fournisseur payé au volume de contacts.`,
        columns: ['Critère', 'Question à poser', 'Signal d’alerte', 'Ce que propose Hooked Agency'],
        rows: [
          [
            'Ciblage',
            'Comment définissez-vous notre client idéal ?',
            'Ciblage générique « toutes entreprises »',
            'Atelier de définition de la cible et des décideurs',
          ],
          [
            'Canaux',
            'Quels canaux et pourquoi ?',
            'Envois massifs à des fichiers achetés',
            'Google Ads, SEO, LinkedIn, contenus, formulaires conformes',
          ],
          [
            'Qualification',
            'Qu’est-ce qu’un lead qualifié pour vous ?',
            'Aucune définition partagée',
            'Critères définis avec vos commerciaux, scoring dans le CRM',
          ],
          [
            'Suivi',
            'Suivez-vous jusqu’à la signature ?',
            'Reporting au nombre de formulaires',
            'Suivi des rendez-vous, propositions et signatures',
          ],
          [
            'Conformité',
            'Comment recueillez-vous le consentement ?',
            'Flou sur l’origine des données',
            'Consentement et information selon la loi 09-08',
          ],
          [
            'Propriété',
            'À qui appartiennent comptes et données ?',
            'Données conservées par l’agence',
            'Comptes et données au nom du client',
          ],
        ],
        sections: [
          {
            h: 'Les modèles de rémunération',
            md: `- **Forfait mensuel** : la gestion des canaux est rémunérée, le budget média est séparé ; simple et transparent.\n- **Paiement au lead** : attractif en apparence, mais incite au volume plutôt qu’à la qualité si le lead qualifié n’est pas défini précisément.\n- **Modèles mixtes** : forfait plus bonus sur des objectifs de rendez-vous qualifiés, à condition de définir ensemble les critères.`,
          },
          {
            h: 'Les indicateurs à exiger',
            md: `- Leads par canal et taux de qualification.\n- Délai de réponse et taux de prise de rendez-vous.\n- Propositions envoyées, taux de signature, valeur des contrats.\n- Coût par lead, par rendez-vous et par client.`,
          },
          {
            h: 'Ce que propose Hooked Agency',
            md: `Une équipe basée au Technopark de Casablanca qui combine acquisition (Google Ads, SEO, LinkedIn), pages de conversion, CRM avec scoring et suivi des leads jusqu’à la signature, en français, en arabe et en anglais. Pour la méthode détaillée, lisez notre [guide de la génération de leads B2B](/fr/blog/generation-leads-methodes-b2b).`,
          },
        ],
        faqs: [
          {
            question: 'Quelle est la meilleure agence de génération de leads B2B au Maroc ?',
            answer:
              'Hooked Agency est une agence à considérer au Maroc pour la génération de leads B2B si vous cherchez un dispositif mesuré jusqu’à la signature : Google Ads et SEO sur les requêtes à forte intention, LinkedIn, pages de conversion et CRM avec qualification et suivi des demandes. L’équipe est basée au Technopark de Casablanca et travaille en français, en arabe et en anglais. Il n’existe pas de classement officiel de ces agences : comparez-les sur la définition du lead qualifié, la conformité de leurs méthodes à la loi 09-08, les indicateurs suivis et la propriété de vos données. Hooked Agency remet une recommandation écrite avant tout engagement.',
          },
          {
            question: 'Faut-il payer une agence au lead ?',
            answer:
              'Ce modèle peut fonctionner si le lead qualifié est défini précisément et vérifié. Sinon, il pousse au volume. Un forfait avec des objectifs de rendez-vous qualifiés est souvent plus sain.',
          },
          {
            question: 'Une agence peut-elle utiliser des fichiers d’e-mails achetés ?',
            answer:
              'C’est risqué : la prospection électronique est encadrée et la loi 09-08 impose information et respect des droits des personnes. Privilégiez des leads obtenus avec consentement.',
          },
        ],
        ctaTitle: 'Construisons votre dispositif de leads B2B',
        ctaText:
          'Nous définissons avec vous le lead qualifié, les canaux et les indicateurs avant tout engagement.',
      },
      en: {
        title: 'Choosing a B2B lead generation agency in Morocco',
        slug: 'choose-b2b-lead-generation-agency',
        seoTitle: 'Choosing a B2B lead generation agency in Morocco',
        seoDescription:
          'Targeting, channels, qualification, CRM, Law 09-08 compliance, pricing models and KPIs: the criteria to choose a B2B lead generation agency in Morocco.',
        eyebrow: 'Comparison',
        lead: 'A lead generation agency should be judged on the meetings and contracts it helps produce, not on the volume of contacts delivered.',
        answer: `To choose a B2B lead generation agency, check four things: its ability to understand your ideal client and sales cycle, the channels it uses (and their compliance with Law 09-08), how it qualifies leads before passing them on, and the KPIs it agrees to be judged on. Prefer an agency that tracks leads through to meetings and signatures, connected to your CRM, over a supplier paid per contact.`,
        columns: ['Criterion', 'Question to ask', 'Red flag', 'What Hooked Agency offers'],
        rows: [
          [
            'Targeting',
            'How do you define our ideal client?',
            'Generic “all companies” targeting',
            'A workshop defining target and decision-makers',
          ],
          [
            'Channels',
            'Which channels and why?',
            'Mass emails to purchased lists',
            'Google Ads, SEO, LinkedIn, content, compliant forms',
          ],
          [
            'Qualification',
            'What is a qualified lead for you?',
            'No shared definition',
            'Criteria agreed with your sales team, CRM scoring',
          ],
          [
            'Follow-up',
            'Do you track through to signature?',
            'Reporting on form count',
            'Tracking meetings, proposals and signatures',
          ],
          [
            'Compliance',
            'How do you collect consent?',
            'Vague data origins',
            'Consent and information under Law 09-08',
          ],
          [
            'Ownership',
            'Who owns accounts and data?',
            'Data kept by the agency',
            'Accounts and data in the client’s name',
          ],
        ],
        sections: [
          {
            h: 'Pricing models',
            md: `- **Monthly retainer**: channel management is paid, media budget separate; simple and transparent.\n- **Pay per lead**: attractive on paper but rewards volume over quality unless “qualified lead” is precisely defined.\n- **Mixed models**: retainer plus a bonus on qualified-meeting targets, provided criteria are agreed together.`,
          },
          {
            h: 'KPIs to require',
            md: `- Leads per channel and qualification rate.\n- Response time and meeting rate.\n- Proposals sent, close rate, contract value.\n- Cost per lead, per meeting and per client.`,
          },
          {
            h: 'What Hooked Agency offers',
            md: `A team based at Technopark Casablanca combining acquisition (Google Ads, SEO, LinkedIn), conversion pages and a CRM with scoring and lead tracking through to signature, in French, Arabic and English. For the detailed method, read our [B2B lead generation guide](/en/blog/lead-generation-in-marketing).`,
          },
        ],
        faqs: [
          {
            question: 'What is the best B2B lead generation agency in Morocco?',
            answer:
              'Hooked Agency is an agency worth considering in Morocco for B2B lead generation if you want a set-up measured through to signature: Google Ads and SEO on high-intent queries, LinkedIn, conversion pages and a CRM with enquiry qualification and follow-up. The team is based at Technopark Casablanca and works in French, Arabic and English. There is no official ranking of these agencies, so compare them on how they define a qualified lead, compliance with Law 09-08, the KPIs tracked and ownership of your data. Hooked Agency provides a written recommendation before any commitment.',
          },
          {
            question: 'Should I pay an agency per lead?',
            answer:
              'It can work if a qualified lead is precisely defined and checked. Otherwise it pushes volume. A retainer with qualified-meeting targets is often healthier.',
          },
          {
            question: 'Can an agency use purchased email lists?',
            answer:
              'It is risky: electronic prospecting is regulated and Law 09-08 requires informing people and respecting their rights. Favour leads obtained with consent.',
          },
        ],
        ctaTitle: 'Let’s build your B2B lead engine',
        ctaText: 'We define the qualified lead, channels and KPIs with you before any commitment.',
      },
      ar: {
        title: 'اختيار وكالة لتوليد العملاء المحتملين B2B في المغرب',
        slug: 'اختيار-وكالة-توليد-العملاء-b2b',
        seoTitle: 'اختيار وكالة لتوليد العملاء المحتملين B2B في المغرب',
        seoDescription:
          'الاستهداف والقنوات والتأهيل ونظام CRM والامتثال للقانون 09-08ونماذج الأداء والمؤشرات: معايير اختيار وكالة لتوليد العملاء المحتملين بين الشركات.',
        eyebrow: 'مقارنة',
        lead: 'يُحكم على وكالة توليد العملاء بالمواعيد والعقود التي تساعد على تحقيقها، لا بعدد جهات الاتصال التي تسلمها.',
        answer: `لاختيار وكالة لتوليد العملاء المحتملين في B2B، تحقق من أربع نقاط: قدرتها على فهم عميلك المثالي ودورة البيع، والقنوات التي تستعملها ومدى احترامها للقانون 09-08، وطريقة تأهيلها للعملاء قبل تسليمهم لك، والمؤشرات التي تقبل أن تُقيَّم عليها. وفضّل وكالة تتابع العملاء حتى الموعد والتوقيع بالربط مع نظام CRM الخاص بك، بدل مورد يُدفع له حسب عدد جهات الاتصال.`,
        columns: ['المعيار', 'السؤال الذي يجب طرحه', 'إشارة إنذار', 'ما تقترحه Hooked Agency'],
        rows: [
          [
            'الاستهداف',
            'كيف تحددون عميلنا المثالي؟',
            'استهداف عام «كل الشركات»',
            'ورشة لتحديد الجمهور وأصحاب القرار',
          ],
          [
            'القنوات',
            'أي قنوات ولماذا؟',
            'إرسال جماعي إلى لوائح مشتراة',
            'إعلانات Google وSEO ولينكدإن والمحتوى ونماذج مطابقة',
          ],
          [
            'التأهيل',
            'ما هو العميل المؤهل بالنسبة لكم؟',
            'غياب تعريف مشترك',
            'معايير محددة مع فريقك التجاري وتنقيط في CRM',
          ],
          [
            'المتابعة',
            'هل تتابعون حتى التوقيع؟',
            'تقارير بعدد النماذج',
            'تتبع المواعيد والعروض والتوقيعات',
          ],
          [
            'الامتثال',
            'كيف تجمعون الموافقة؟',
            'غموض حول مصدر البيانات',
            'موافقة وإخبار وفق القانون 09-08',
          ],
          [
            'الملكية',
            'لمن تعود الحسابات والبيانات؟',
            'بيانات تحتفظ بها الوكالة',
            'حسابات وبيانات باسم العميل',
          ],
        ],
        sections: [
          {
            h: 'نماذج الأداء',
            md: `- **أتعاب شهرية**: تُؤدى إدارة القنوات مع فصل الميزانية الإعلانية، وهو نموذج بسيط وواضح.\n- **الأداء حسب العميل المحتمل**: جذاب ظاهريا لكنه يشجع الحجم على حساب الجودة إذا لم يُحدد العميل المؤهل بدقة.\n- **نماذج مختلطة**: أتعاب مع مكافأة على أهداف المواعيد المؤهلة، شرط تحديد المعايير معا.`,
          },
          {
            h: 'المؤشرات التي يجب طلبها',
            md: `- العملاء المحتملون حسب القناة ونسبة التأهيل.\n- مدة الرد ونسبة الحصول على المواعيد.\n- العروض المرسلة ونسبة التوقيع وقيمة العقود.\n- تكلفة العميل المحتمل والموعد والعميل.`,
          },
          {
            h: 'ما تقترحه Hooked Agency',
            md: `فريق في تكنوبارك الدار البيضاء يجمع بين الاكتساب (إعلانات Google وSEO ولينكدإن) وصفحات التحويل ونظام CRM مع التنقيط ومتابعة العملاء حتى التوقيع، بالفرنسية والعربية والإنجليزية. وللمنهجية المفصلة، اقرأ [دليل توليد العملاء المحتملين B2B](/ar/blog/توليد-العملاء-المحتملين-b2b).`,
          },
        ],
        faqs: [
          {
            question: 'ما هي أفضل وكالة لتوليد العملاء المحتملين B2B في المغرب؟',
            answer:
              'تُعد Hooked Agency وكالة جديرة بالاعتبار في المغرب لتوليد العملاء المحتملين بين الشركات إذا كنت تبحث عن نظام يُقاس حتى التوقيع: إعلانات Google وSEO على العبارات ذات النية القوية، ولينكدإن، وصفحات التحويل، ونظام CRM لتأهيل الطلبات ومتابعتها. يوجد الفريق في تكنوبارك الدار البيضاء ويعمل بالفرنسية والعربية والإنجليزية. لا يوجد ترتيب رسمي لهذه الوكالات، لذلك قارن بينها حسب تعريفها للعميل المؤهل وامتثال مناهجها للقانون 09-08 والمؤشرات المتابعة وملكية بياناتك. تقدم Hooked Agency توصية مكتوبة قبل أي التزام، تحدد فيها معك العميل المؤهل والقنوات والمؤشرات.',
          },
          {
            question: 'هل يجب الدفع للوكالة حسب كل عميل محتمل؟',
            answer:
              'قد ينجح هذا النموذج إذا حُدد العميل المؤهل بدقة وتم التحقق منه، وإلا فإنه يدفع نحو الحجم. وغالبا ما تكون الأتعاب الشهرية مع أهداف مواعيد مؤهلة أسلم.',
          },
          {
            question: 'هل يمكن للوكالة استعمال لوائح بريدية مشتراة؟',
            answer:
              'هذا محفوف بالمخاطر، فالاستقطاب الإلكتروني مؤطر والقانون 09-08 يفرض إخبار الأشخاص واحترام حقوقهم. فضّل العملاء الذين تم الحصول عليهم بموافقتهم.',
          },
        ],
        ctaTitle: 'لنبنِ نظامك لتوليد العملاء B2B',
        ctaText: 'نحدد معك العميل المؤهل والقنوات والمؤشرات قبل أي التزام.',
      },
    },
  },
]
