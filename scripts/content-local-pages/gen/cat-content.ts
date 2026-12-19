import type { Category } from './types'

/** Création : branding, design graphique, production audiovisuelle, création de contenu, UGC. */
export const CONTENT: Category = {
  key: 'content',
  themes: {
    b2b: {
      fr: {
        sector: 'En B2B, l’image doit inspirer confiance avant même la première réunion : identité cohérente, présentations soignées, vidéos d’expertise et photos réelles des équipes.',
        problem: { title: 'Des supports hétérogènes', text: 'Chaque commercial utilise sa propre présentation, les logos varient d’un document à l’autre et les photos viennent de banques d’images.' },
        solution: { title: 'Un kit de marque et des contenus d’expertise', text: 'Charte graphique, modèles de présentation et de documents, portraits et vidéos courtes où vos experts expliquent leur métier.' },
      },
      en: {
        sector: 'In B2B, the image must inspire trust before the first meeting: a consistent identity, polished presentations, expertise videos and real photos of the teams.',
        problem: { title: 'Inconsistent materials', text: 'Each salesperson uses their own deck, logos vary from one document to another and photos come from stock libraries.' },
        solution: { title: 'A brand kit and expertise content', text: 'Brand guidelines, presentation and document templates, portraits and short videos where your experts explain their work.' },
      },
      ar: {
        sector: 'في مجال الخدمات بين الشركات، يجب أن تبعث الصورة على الثقة حتى قبل أول اجتماع: هوية منسجمة وعروض متقنة وفيديوهات خبرة وصور حقيقية للفرق.',
        problem: { title: 'وثائق غير منسجمة', text: 'يستعمل كل مندوب عرضه الخاص، وتختلف الشعارات من وثيقة إلى أخرى، وتأتي الصور من بنوك الصور.' },
        solution: { title: 'دليل علامة ومحتوى خبرة', text: 'ميثاق بصري ونماذج للعروض والوثائق وبورتريهات وفيديوهات قصيرة يشرح فيها خبراؤكم عملهم.' },
      },
    },
    retail: {
      fr: {
        sector: 'Pour le commerce, les visuels font vendre : photos produits, vidéos courtes, packaging, PLV et contenus pour les lancements et les promotions.',
        problem: { title: 'Des visuels produits insuffisants', text: 'Photos prises au téléphone, fonds différents, aucune vidéo d’usage : les produits paraissent moins qualitatifs qu’ils ne le sont.' },
        solution: { title: 'Une production produit régulière', text: 'Séances photo produits homogènes, vidéos courtes d’usage et de déballage, déclinaisons pour le site, les réseaux et les publicités.' },
      },
      en: {
        sector: 'For retail, visuals sell: product photos, short videos, packaging, point-of-sale materials and content for launches and promotions.',
        problem: { title: 'Weak product visuals', text: 'Phone photos, mismatched backgrounds, no usage videos: products look less premium than they are.' },
        solution: { title: 'Regular product production', text: 'Consistent product photo shoots, short usage and unboxing videos, versions for the website, social media and ads.' },
      },
      ar: {
        sector: 'بالنسبة للتجارة، الصور هي التي تبيع: صور المنتجات والفيديوهات القصيرة والتغليف ووسائل الإشهار في نقطة البيع ومحتوى الإطلاقات والعروض.',
        problem: { title: 'صور منتجات غير كافية', text: 'صور بالهاتف وخلفيات مختلفة ولا فيديو استعمال: تبدو المنتجات أقل جودة مما هي عليه.' },
        solution: { title: 'إنتاج منتظم للمنتجات', text: 'جلسات تصوير منسجمة للمنتجات، وفيديوهات قصيرة للاستعمال وفتح العلب، ونسخ للموقع والشبكات والإعلانات.' },
      },
    },
    realestate: {
      fr: {
        sector: 'En immobilier, chaque programme a besoin d’une identité, de visuels et de vidéos qui rendent le projet désirable bien avant la livraison.',
        problem: { title: 'Un programme sans identité', text: 'Le nom, le logo et les visuels du programme sont créés à la hâte : il ressemble à tous les autres projets du quartier.' },
        solution: { title: 'Une identité et des films de programme', text: 'Nom, logo et charte du programme, brochure, panneaux de chantier, vidéos aériennes et visites filmées des appartements témoins.' },
      },
      en: {
        sector: 'In real estate, each programme needs an identity, visuals and videos that make the project desirable well before handover.',
        problem: { title: 'A programme with no identity', text: 'The programme’s name, logo and visuals are created in a hurry: it looks like every other project in the neighbourhood.' },
        solution: { title: 'Programme identity and films', text: 'Programme name, logo and guidelines, brochure, site hoardings, aerial videos and filmed show-flat tours.' },
      },
      ar: {
        sector: 'في العقار، يحتاج كل مشروع إلى هوية وصور وفيديوهات تجعله مرغوبا قبل التسليم بوقت طويل.',
        problem: { title: 'مشروع بلا هوية', text: 'ينشأ اسم المشروع وشعاره وصوره على عجل: فيشبه كل المشاريع الأخرى في الحي.' },
        solution: { title: 'هوية وأفلام للمشروع', text: 'اسم المشروع وشعاره وميثاقه، والكتيب، ولوحات الورش، وفيديوهات جوية، وزيارات مصورة للشقق النموذجية.' },
      },
    },
    education: {
      fr: {
        sector: 'Pour une école ou un établissement supérieur, les contenus montrent le campus, les enseignants et les projets, et aident les familles à se projeter.',
        problem: { title: 'Un établissement mal représenté', text: 'Les supports d’inscription réutilisent des photos anciennes : les nouveaux équipements et les projets pédagogiques n’apparaissent nulle part.' },
        solution: { title: 'Des reportages de campus', text: 'Reportage photo et vidéo du campus, portraits d’enseignants, films de présentation des filières et supports d’inscription renouvelés.' },
      },
      en: {
        sector: 'For a school or higher education institution, content shows the campus, teachers and projects, and helps families picture themselves there.',
        problem: { title: 'An institution poorly represented', text: 'Enrolment materials reuse old photos: new facilities and teaching projects appear nowhere.' },
        solution: { title: 'Campus reportage', text: 'Photo and video coverage of the campus, teacher portraits, programme presentation films and refreshed enrolment materials.' },
      },
      ar: {
        sector: 'بالنسبة للمدرسة أو مؤسسة التعليم العالي، يعرض المحتوى الحرم والأساتذة والمشاريع ويساعد الأسر على تصور المستقبل فيها.',
        problem: { title: 'مؤسسة ممثلة بشكل سيئ', text: 'تعيد وثائق التسجيل استعمال صور قديمة: لا تظهر التجهيزات الجديدة ولا المشاريع البيداغوجية في أي مكان.' },
        solution: { title: 'روبورتاجات عن الحرم', text: 'تغطية بالصور والفيديو للحرم، وبورتريهات للأساتذة، وأفلام تقديم الشعب، ووثائق تسجيل متجددة.' },
      },
    },
    health: {
      fr: {
        sector: 'En santé, l’image doit rassurer : lieux propres et lumineux, équipe identifiée, équipements expliqués, sans jamais montrer un patient sans son accord écrit.',
        problem: { title: 'Une image froide ou datée', text: 'Photos anciennes, couloirs vides et aucun visage : l’établissement paraît impersonnel alors que l’équipe est son premier atout.' },
        solution: { title: 'Des portraits et des visites rassurantes', text: 'Portraits des praticiens, visite filmée des espaces, vidéos explicatives sur le déroulé des soins et identité visuelle sobre et lisible.' },
      },
      en: {
        sector: 'In healthcare, the image must reassure: clean and bright spaces, an identified team, explained equipment, never showing a patient without written consent.',
        problem: { title: 'A cold or dated image', text: 'Old photos, empty corridors and no faces: the facility looks impersonal even though its team is its main asset.' },
        solution: { title: 'Reassuring portraits and tours', text: 'Practitioner portraits, a filmed tour of the premises, explainer videos on how care works and a sober, readable visual identity.' },
      },
      ar: {
        sector: 'في مجال الصحة، يجب أن تطمئن الصورة: فضاءات نظيفة ومضيئة وفريق معروف وتجهيزات مشروحة، دون إظهار أي مريض بدون موافقته الكتابية.',
        problem: { title: 'صورة باردة أو قديمة', text: 'صور قديمة وممرات فارغة ولا وجوه: تبدو المؤسسة غير شخصية رغم أن فريقها هو أول مزاياها.' },
        solution: { title: 'بورتريهات وزيارات مطمئنة', text: 'بورتريهات للأطباء، وزيارة مصورة للفضاءات، وفيديوهات تشرح مسار العلاج، وهوية بصرية رصينة وواضحة.' },
      },
    },
    tourism: {
      fr: {
        sector: 'Pour l’hôtellerie et les activités, les images sont le premier argument de vente : chambres, lumière, gastronomie, expériences et atmosphère du lieu.',
        problem: { title: 'Des visuels qui ne rendent pas justice au lieu', text: 'Photos anciennes, prises à la mauvaise heure ou sans mise en scène : l’établissement paraît moins attractif que ses concurrents.' },
        solution: { title: 'Une production d’ambiance et d’expérience', text: 'Séances photo à la bonne lumière, vidéos d’expérience, contenus verticaux pour les réseaux et banque d’images réutilisable par vos équipes.' },
      },
      en: {
        sector: 'For hotels and activities, images are the first selling point: rooms, light, food, experiences and the atmosphere of the place.',
        problem: { title: 'Visuals that do not do the place justice', text: 'Old photos, taken at the wrong time of day or without styling: the property looks less attractive than its competitors.' },
        solution: { title: 'Atmosphere and experience production', text: 'Photo shoots in the right light, experience videos, vertical content for social media and an image library your teams can reuse.' },
      },
      ar: {
        sector: 'بالنسبة للفندقة والأنشطة، الصور هي أول حجة للبيع: الغرف والضوء والطبخ والتجارب وأجواء المكان.',
        problem: { title: 'صور لا تنصف المكان', text: 'صور قديمة أو ملتقطة في توقيت غير مناسب أو دون إخراج: تبدو المؤسسة أقل جاذبية من منافسيها.' },
        solution: { title: 'إنتاج للأجواء والتجارب', text: 'جلسات تصوير في الضوء المناسب، وفيديوهات تجارب، ومحتوى عمودي للشبكات، وبنك صور يعيد فريقكم استعماله.' },
      },
    },
    industry: {
      fr: {
        sector: 'Pour l’industrie, montrer l’outil de production est un argument commercial fort : lignes, contrôles qualité, sécurité et compétences des équipes.',
        problem: { title: 'Un savoir-faire jamais montré', text: 'L’usine n’a jamais été filmée ni photographiée correctement : les acheteurs doivent se déplacer pour juger de sa qualité.' },
        solution: { title: 'Des films et reportages industriels', text: 'Film d’entreprise, reportage photo des lignes et des contrôles, vidéos de sécurité et supports pour salons, dans le respect des zones confidentielles.' },
      },
      en: {
        sector: 'For manufacturing, showing the production facility is a strong sales argument: lines, quality control, safety and team skills.',
        problem: { title: 'Know-how never shown', text: 'The plant has never been properly filmed or photographed: buyers must travel to judge its quality.' },
        solution: { title: 'Industrial films and reportage', text: 'Corporate film, photo coverage of lines and quality checks, safety videos and trade-fair materials, respecting confidential areas.' },
      },
      ar: {
        sector: 'بالنسبة للصناعة، إظهار أداة الإنتاج حجة تجارية قوية: الخطوط ومراقبة الجودة والسلامة وكفاءات الفرق.',
        problem: { title: 'خبرة لا تظهر أبدا', text: 'لم يصور المصنع قط بشكل جيد: على المشترين التنقل للحكم على جودته.' },
        solution: { title: 'أفلام وروبورتاجات صناعية', text: 'فيلم مؤسساتي، وتغطية بالصور للخطوط ومراقبة الجودة، وفيديوهات السلامة، ووثائق المعارض، مع احترام المناطق السرية.' },
      },
    },
    agrifood: {
      fr: {
        sector: 'Pour l’agroalimentaire et les produits de la mer, l’image prouve la qualité : origine, fraîcheur, hygiène, conditionnement et régularité.',
        problem: { title: 'Un packaging qui ne se distingue pas', text: 'En rayon comme sur les salons, l’emballage et les supports ressemblent à ceux des concurrents et n’expliquent pas l’origine du produit.' },
        solution: { title: 'Packaging et reportages d’origine', text: 'Identité et packaging, photos culinaires, reportages sur les lieux de production ou de pêche et fiches produits pour les acheteurs.' },
      },
      en: {
        sector: 'For agri-food and seafood, images prove quality: origin, freshness, hygiene, packaging and consistency.',
        problem: { title: 'Packaging that does not stand out', text: 'On shelves and at trade fairs, packaging and materials look like competitors’ and do not explain where the product comes from.' },
        solution: { title: 'Packaging and origin reportage', text: 'Identity and packaging, food photography, reportage on production or fishing sites and product sheets for buyers.' },
      },
      ar: {
        sector: 'بالنسبة للصناعات الغذائية ومنتجات البحر، تثبت الصورة الجودة: المصدر والطراوة والنظافة والتعبئة والانتظام.',
        problem: { title: 'تغليف لا يتميز', text: 'في الرفوف كما في المعارض، يشبه التغليف والوثائق ما لدى المنافسين ولا يشرح مصدر المنتج.' },
        solution: { title: 'تغليف وروبورتاجات عن المصدر', text: 'هوية وتغليف، وصور طبخ، وروبورتاجات عن مواقع الإنتاج أو الصيد، وبطاقات منتجات للمشترين.' },
      },
    },
  },
  market: {
    casablanca: {
      fr: 'À Casablanca, les marques évoluent dans un environnement visuel très concurrentiel : affichage, réseaux, points de vente et événements. Une identité forte et des contenus produits régulièrement font la différence face à des concurrents qui investissent aussi dans la création.',
      en: 'In Casablanca, brands operate in a highly competitive visual environment: billboards, social media, stores and events. A strong identity and regularly produced content make the difference against competitors who also invest in creative work.',
      ar: 'في الدار البيضاء، تعمل العلامات في محيط بصري شديد التنافس: اللوحات الإشهارية والشبكات ونقاط البيع والتظاهرات. الهوية القوية والمحتوى المنتج بانتظام يصنعان الفرق أمام منافسين يستثمرون بدورهم في الإبداع.',
    },
    rabat: {
      fr: 'À Rabat, beaucoup d’organisations ont besoin d’une image institutionnelle soignée — rapports, événements, présentations, films — qui reste sobre tout en étant moderne. La rigueur graphique et le respect des chartes existantes y comptent particulièrement.',
      en: 'In Rabat, many organisations need a polished institutional image — reports, events, presentations, films — that stays sober while being modern. Graphic rigour and respect for existing brand guidelines matter particularly.',
      ar: 'في الرباط، تحتاج مؤسسات كثيرة إلى صورة مؤسساتية متقنة — تقارير وتظاهرات وعروض وأفلام — تبقى رصينة وحديثة في الوقت نفسه. للدقة الجرافيكية واحترام المواثيق القائمة أهمية خاصة.',
    },
    marrakech: {
      fr: 'À Marrakech, la lumière, l’architecture et l’art de vivre font de la ville un décor recherché. Les établissements doivent pourtant produire des contenus qui leur ressemblent, et non des images interchangeables avec celles de leurs voisins.',
      en: 'In Marrakech, light, architecture and lifestyle make the city a sought-after backdrop. Businesses still need content that reflects who they are, not images interchangeable with those of their neighbours.',
      ar: 'في مراكش، يجعل الضوء والعمارة وفن العيش المدينة ديكورا مطلوبا. ومع ذلك، يجب على المؤسسات أن تنتج محتوى يشبهها، لا صورا قابلة للتبادل مع صور جيرانها.',
    },
    tanger: {
      fr: 'À Tanger, l’ouverture sur le détroit et la croissance industrielle multiplient les besoins : films d’entreprise pour des donneurs d’ordre étrangers, identités pour de nouveaux projets immobiliers et contenus touristiques.',
      en: 'In Tangier, the opening onto the Strait and industrial growth multiply needs: corporate films for foreign buyers, identities for new real estate projects and tourism content.',
      ar: 'في طنجة، يضاعف الانفتاح على المضيق والنمو الصناعي الحاجيات: أفلام مؤسساتية لزبناء أجانب، وهويات لمشاريع عقارية جديدة، ومحتوى سياحي.',
    },
    agadir: {
      fr: 'À Agadir, la mer, la lumière et l’arrière-pays du Souss offrent des décors variés. Les entreprises du tourisme comme celles de l’agriculture ont besoin de contenus réels, produits au bon moment de la saison ou de la récolte.',
      en: 'In Agadir, the sea, the light and the Souss hinterland offer varied backdrops. Tourism and farming businesses alike need real content, produced at the right moment of the season or harvest.',
      ar: 'في أكادير، يوفر البحر والضوء وأحواز سوس ديكورات متنوعة. تحتاج شركات السياحة والفلاحة على حد سواء إلى محتوى حقيقي ينتج في الوقت المناسب من الموسم أو الجني.',
    },
    dakhla: {
      fr: 'À Dakhla, les paysages de la lagune et du désert sont spectaculaires, mais une production sur place se prépare : vent, marées, lumière et logistique conditionnent la réussite d’un tournage. La planification compte autant que la créativité.',
      en: 'In Dakhla, the lagoon and desert landscapes are spectacular, but an on-site production has to be prepared: wind, tides, light and logistics determine the success of a shoot. Planning matters as much as creativity.',
      ar: 'في الداخلة، مناظر البحيرة والصحراء مذهلة، لكن الإنتاج في عين المكان يحتاج إلى تحضير: الرياح والمد والجزر والضوء واللوجستيك تحدد نجاح التصوير. للتخطيط أهمية تعادل الإبداع.',
    },
    mohammedia: {
      fr: 'À Mohammedia, la proximité de Casablanca facilite les tournages et les séances photo chez vous. Les entreprises locales peuvent ainsi accéder à une production de qualité sans coûts de déplacement lourds, et se démarquer de concurrents qui se contentent de visuels génériques.',
      en: 'In Mohammedia, the proximity to Casablanca makes shoots and photo sessions at your premises easy. Local businesses can access quality production without heavy travel costs and stand out from competitors who settle for generic visuals.',
      ar: 'في المحمدية، يسهل القرب من الدار البيضاء جلسات التصوير في مقركم. يمكن للشركات المحلية الاستفادة من إنتاج جيد دون تكاليف تنقل كبيرة، والتميز عن منافسين يكتفون بصور عامة.',
    },
    fes: {
      fr: 'À Fès, la médina, l’artisanat et le patrimoine offrent une matière visuelle unique. Les marques locales gagnent à valoriser ce savoir-faire avec une identité moderne, sans tomber dans les clichés touristiques.',
      en: 'In Fez, the medina, crafts and heritage offer unique visual material. Local brands benefit from showcasing that know-how with a modern identity, without falling into tourist clichés.',
      ar: 'في فاس، توفر المدينة العتيقة والصناعة التقليدية والتراث مادة بصرية فريدة. تستفيد العلامات المحلية من إبراز هذه الخبرة بهوية حديثة دون السقوط في الصور النمطية السياحية.',
    },
  },
}
