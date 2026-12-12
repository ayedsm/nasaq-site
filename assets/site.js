/* NASAQ product site (preview). Display only: no engine, no model, no internal records. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SCHOOLS = [
  { key: 'qatt', name: 'القط العسيري', region: 'الجنوب', craft: 'النقش الجداري', pos: 's', c: '#C8322A' },
  { key: 'sadu', name: 'السدو', region: 'الشمال والبادية', craft: 'النسيج', pos: 'n', c: '#A31A23' },
  { key: 'ahsa', name: 'جص الأحساء', region: 'الشرق', craft: 'الزخارف الجصية', pos: 'e', c: '#5E6B3A' },
  { key: 'najdi', name: 'الأبواب النجدية', region: 'الوسط', craft: 'الأبواب الخشبية المنقوشة', pos: 'c', c: '#6A1A1F' },
  { key: 'hijazi', name: 'الرواشين الحجازية', region: 'الغرب', craft: 'الرواشين والمشربيات', pos: 'w', c: '#2F6B5B' },
];
/* NASAQ tracks (founder 2026-12-06 19:37). One registry drives the menu, the home page and the footer: adding a track or an item needs
   no restructuring. Only the first track is in development; the others are on the future roadmap and carry names only (no content,
   no imagery, no official logos). 'links' records where one engineered asset serves several tracks (engineer once, link everywhere). */
const TRACKS = [
  { key: 'schools', n: 1, name: 'المدارس التراثية', en: 'Heritage Traditions', dim: 'هندسة النمط', status: 'active', page: 'track-schools.html',
    lead: 'مدارس الفنون والزخارف التراثية السعودية، تُهندس أصولها وتُفكك وتُعاد تكوينًا.',
    items: SCHOOLS.map((s) => ({ name: s.name, href: `${s.key}.html`, school: s.key })), more: 'مدارس تراثية أخرى مستقبلًا' },
  { key: 'cities', n: 2, name: 'المدن والمواقع التاريخية', en: 'Historic Cities & Heritage Sites', dim: 'هندسة المكان', status: 'planned', page: 'track-cities.html',
    lead: 'مسار مستقبلي يُعنى بالأصول التراثية والثقافية والبصرية المرتبطة بالمدن والمواقع التاريخية، ورقمنتها وهندستها وتمكين توظيفها في مختلف القطاعات.',
    listTitle: 'المدن والمواقع المدرجة مبدئيًا',
    items: ['الدرعية', 'العلا', 'جدة التاريخية', 'الأحساء', 'رجال ألمع', 'نجران التاريخية', 'تيماء', 'قرية الفاو', 'منطقة حمى الثقافية', 'جبة والشويمس'].map((name, k) => ({ name, page: ['diriyah.html', 'city-ula.html', 'city-jeddah.html', 'city-ahsa.html', 'city-rijal.html', 'city-najran.html', 'city-tayma.html', 'city-faw.html', 'city-hima.html', 'city-jubbah.html'][k], links: [], ic: ['c-diriyah', 'c-ula', 'c-jeddah', 'c-ahsa', 'c-rijal', 'c-najran', 'c-tayma', 'c-faw', 'c-hima', 'c-jubbah'][k] })),
    more: 'قائمة أولية قابلة للتوسع والمراجعة' },
  { key: 'identities', n: 3, name: 'الهويات الوطنية والثقافية', en: 'National & Cultural Identities', dim: 'هندسة الهوية', status: 'planned', page: 'track-identities.html',
    lead: 'مسار مستقبلي يُعنى بدراسة الهويات الوطنية والثقافية وأنظمتها البصرية وهندسة أصولها الرقمية، وفق الضوابط الثقافية وحقوق الملكية الفكرية.',
    listTitle: 'الهويات المدرجة مبدئيًا', note: 'لا تُستخدم الشعارات والهويات الرسمية أو الصور المقيدة قبل التحقق من حقوق استخدامها.',
    items: ['اليوم الوطني السعودي', 'يوم التأسيس', 'مهرجان الجنادرية', 'يوم العلم السعودي', 'سوق عكاظ'].map((name, k) => ({ name, page: ['id-national-day.html', 'id-founding-day.html', 'id-janadriyah.html', 'id-flag-day.html', 'id-okaz.html'][k], links: [], ic: ['d-national', 'd-founding', 'd-festival', 'd-flag', 'd-okaz'][k] })),
    more: 'قائمة أولية قابلة للتوسع والمراجعة' },
  { key: 'architecture', n: 4, name: 'الكود المعماري التراثي', en: 'Heritage Architectural Code', dim: 'هندسة المبنى', status: 'planned', page: 'track-architecture.html',
    lead: 'مسار مستقبلي يُعنى بدراسة الطرز المعمارية السعودية وهندسة خصائصها وقواعدها ونسبها وتكويناتها، وتحويل المعرفة المعمارية إلى نماذج رياضية وقواعد حاسوبية ومحركات توليد وتحقق هندسي.',
    listTitle: 'النطاق المستقبلي المبدئي',
    items: ['الكتل والتكوينات المعمارية', 'الواجهات والنسب الهندسية', 'المداخل والفتحات والنوافذ', 'الأسقف والأعمدة والعناصر الإنشائية', 'العلاقات المكانية والفراغات المعمارية', 'القواعد والضوابط التصميمية للطرز المعمارية السعودية'].map((name, k) => ({ name, page: ['arch-masses.html', 'arch-facades.html', 'arch-openings.html', 'arch-structure.html', 'arch-spaces.html', 'arch-rules.html'][k], links: [], ic: ['a-mass', 'a-facade', 'a-openings', 'a-roof', 'a-space', 'a-rules'][k] })),
    value: 'تمكين المكاتب الهندسية والمطورين العقاريين والمصممين من توظيف المعرفة المعمارية السعودية في مشاريع معاصرة، من خلال أصول ومحركات هندسية قابلة للتكامل مستقبلًا مع أنظمة التصميم المعماري.',
    relation: 'مسار مستقل هندسيًا ومعرفيًا عن مسار المدارس التراثية، مع إمكانية التكامل وتبادل الأصول بينهما.',
    more: 'نطاق مبدئي قابل للمراجعة' },
  { key: 'objects', n: 5, name: 'المقتنيات والأدوات التراثية', en: 'Heritage Objects & Artifacts', dim: 'هندسة المنتج', status: 'planned', page: 'track-objects.html',
    lead: 'مسار مستقبلي يُعنى بدراسة المقتنيات والأدوات والمنتجات التراثية السعودية، وتحليل بنيتها المادية وخصائصها الشكلية والهندسية، وتحويلها إلى أصول رقمية ثلاثية الأبعاد ونماذج بارامترية ومحركات توليد خوارزمية.',
    listTitle: 'النطاق المستقبلي المبدئي',
    items: ['الدلال وأدوات الضيافة', 'المباخر', 'الأواني والأدوات المنزلية', 'الحلي والمجوهرات التراثية', 'الصناديق والمقتنيات الخشبية', 'الأثاث التقليدي', 'الأدوات والمقتنيات المرتبطة بالثقافة السعودية'].map((name, k) => ({ name, page: ['obj-dallah.html', 'obj-incense.html', 'obj-vessels.html', 'obj-jewelry.html', 'obj-chests.html', 'obj-furniture.html', 'obj-culture.html'][k], links: [], ic: ['o-dallah', 'o-incense', 'o-vessel', 'o-jewelry', 'o-chest', 'o-furniture', 'o-culture'][k] })),
    value: 'لا يقتصر الهدف على إعادة إنتاج المقتنيات رقميًا، وإنما هندسة بنيتها وقواعد تكوينها، بما يمكّن المصانع والمصممين والعلامات التجارية والمشاريع الناشئة من تطوير منتجات معاصرة تستند إلى أصول تراثية موثقة.',
    more: 'نطاق مبدئي قابل للمراجعة' },
];
const GATE = 'يخضع كل مسار مستقبلي لدراسة علمية وتقنية وسوقية مستقلة تثبت جدواه وقيمته المضافة، ولا يبدأ تنفيذه إلا بقرار مستقل واعتماد مسبق.';
/* third layer (founder 2026-12-11 00:06): NASAQ Advanced Innovation & Industries, future R&D roadmap only */
const LAYERS = { schools: ['المدارس التراثية', 'هندسة الأصول التراثية'], tracks: ['مسارات نَسَق', 'التوسع المعرفي والهندسي'], innov: ['الابتكار والصناعات المستقبلية', 'خارطة البحث والتطوير المستقبلية'] };
const INNOV = [{"key": "in-eng", "page": "in-eng.html", "n": 1, "name": "الهندسة المستلهمة من التراث", "en": "Heritage-Inspired Engineering", "lead": "تطوير حلول هندسية ووظيفية معاصرة مستلهمة من المبادئ الهندسية الكامنة في التراث السعودي."}, {"key": "in-mat", "page": "in-mat.html", "n": 2, "name": "هندسة المواد والأسطح", "en": "Material & Surface Engineering", "lead": "تطوير مواد وأسطح ذات خصائص جمالية ووظيفية مستلهمة من البنية الهندسية للأصول التراثية."}, {"key": "in-fab", "page": "in-fab.html", "n": 3, "name": "التصنيع الرقمي", "en": "Heritage Digital Fabrication", "lead": "تحويل الأصول البارامترية إلى نماذج قابلة للتصنيع باستخدام تقنيات التصنيع الرقمي والمتقدم."}, {"key": "in-mod", "page": "in-mod.html", "n": 4, "name": "الأنظمة المعمارية المعيارية", "en": "Modular Architectural Systems", "lead": "تطوير أنظمة ووحدات معمارية قابلة للتكوين والتخصيص والتركيب."}, {"key": "in-ip", "page": "in-ip.html", "n": 5, "name": "مختبر الابتكار والملكية الفكرية", "en": "Innovation & IP Lab", "lead": "تطوير الابتكارات التقنية والهندسية ودراسة قابليتها للحماية والترخيص التجاري."}, {"key": "in-dev", "page": "in-dev.html", "n": 6, "name": "البنية التحتية للمبتكرين", "en": "NASAQ Developer Ecosystem", "lead": "تمكين الشركات والمصانع والمشاريع الناشئة والمطورين من البناء على أصول نَسَق ومحركاتها وقدراتها التقنية."}];
const INNOV_IC = {"in-eng": ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#F5F1E8\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M34 90V58Q34 36 60 28Q86 36 86 58V90H76V60Q76 46 60 40Q44 46 44 60V90Z\" fill=\"#DDD2BF\" stroke=\"#252626\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M34 90H86\" fill=\"none\" stroke=\"#252626\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M44 72L60 56L76 72M44 72H76M52 64L60 72L68 64\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"60\" cy=\"28\" r=\"2.6\" fill=\"#A48A65\"/><circle cx=\"44\" cy=\"72\" r=\"2.6\" fill=\"#A48A65\"/><circle cx=\"76\" cy=\"72\" r=\"2.6\" fill=\"#A48A65\"/><circle cx=\"60\" cy=\"56\" r=\"2.6\" fill=\"#A48A65\"/><circle cx=\"60\" cy=\"72\" r=\"2.6\" fill=\"#A48A65\"/><path d=\"M30 96H90\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#252626\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#F5F1E8\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M34 90V58Q34 36 60 28Q86 36 86 58V90H76V60Q76 46 60 40Q44 46 44 60V90Z\" fill=\"#DDD2BF\" stroke=\"#EDE7DA\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M34 90H86\" fill=\"none\" stroke=\"#EDE7DA\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M44 72L60 56L76 72M44 72H76M52 64L60 72L68 64\" fill=\"none\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"60\" cy=\"28\" r=\"2.6\" fill=\"#A48A65\"/><circle cx=\"44\" cy=\"72\" r=\"2.6\" fill=\"#A48A65\"/><circle cx=\"76\" cy=\"72\" r=\"2.6\" fill=\"#A48A65\"/><circle cx=\"60\" cy=\"56\" r=\"2.6\" fill=\"#A48A65\"/><circle cx=\"60\" cy=\"72\" r=\"2.6\" fill=\"#A48A65\"/><path d=\"M30 96H90\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"], "in-mat": ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#F5F1E8\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M14.8 70.0L60.0 96.0L105.2 70.0L14.8 78.0L60.0 104.0L105.2 78.0Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M14.8 62.0L60.0 88.0L105.2 62.0L14.8 70.0L60.0 96.0L105.2 70.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M14.8 54.0L60.0 80.0L105.2 54.0L14.8 62.0L60.0 88.0L105.2 62.0Z\" fill=\"#DDD2BF\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M60.0 20.0L105.2 46.0L60.0 72.0L14.8 46.0Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M47.8 31.0L56.5 36.0L60.0 29.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M32.2 40.0L40.9 45.0L44.3 38.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M20.0 47.0L28.7 52.0L32.2 45.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M60.0 38.0L68.7 43.0L72.2 36.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M44.3 47.0L53.0 52.0L56.5 45.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M32.2 54.0L40.9 59.0L44.3 52.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M72.2 45.0L80.9 50.0L84.4 43.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M56.5 54.0L65.2 59.0L68.7 52.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M44.3 61.0L53.0 66.0L56.5 59.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#252626\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#F5F1E8\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M14.8 70.0L60.0 96.0L105.2 70.0L14.8 78.0L60.0 104.0L105.2 78.0Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M14.8 62.0L60.0 88.0L105.2 62.0L14.8 70.0L60.0 96.0L105.2 70.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M14.8 54.0L60.0 80.0L105.2 54.0L14.8 62.0L60.0 88.0L105.2 62.0Z\" fill=\"#DDD2BF\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M60.0 20.0L105.2 46.0L60.0 72.0L14.8 46.0Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M47.8 31.0L56.5 36.0L60.0 29.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M32.2 40.0L40.9 45.0L44.3 38.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M20.0 47.0L28.7 52.0L32.2 45.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M60.0 38.0L68.7 43.0L72.2 36.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M44.3 47.0L53.0 52.0L56.5 45.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M32.2 54.0L40.9 59.0L44.3 52.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M72.2 45.0L80.9 50.0L84.4 43.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M56.5 54.0L65.2 59.0L68.7 52.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M44.3 61.0L53.0 66.0L56.5 59.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/></svg>"], "in-fab": ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#F5F1E8\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M50 22H70V36H50Z\" fill=\"#DDD2BF\" stroke=\"#252626\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M54 36H66L62 50H58Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M60 50V58\" fill=\"none\" stroke=\"#252626\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"60\" cy=\"60\" r=\"2.2\" fill=\"#A48A65\"/><path d=\"M26 66H94V92H26Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M38 92V82H46V76H54V70H66V76H74V82H82V92Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M30 62H44M50 62H64M70 62H90\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1\" stroke-dasharray=\"3 3\" stroke-linejoin=\"round\"/><path d=\"M42 22V14H78V22\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#252626\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#F5F1E8\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M50 22H70V36H50Z\" fill=\"#DDD2BF\" stroke=\"#EDE7DA\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M54 36H66L62 50H58Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M60 50V58\" fill=\"none\" stroke=\"#EDE7DA\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"60\" cy=\"60\" r=\"2.2\" fill=\"#A48A65\"/><path d=\"M26 66H94V92H26Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M38 92V82H46V76H54V70H66V76H74V82H82V92Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M30 62H44M50 62H64M70 62H90\" fill=\"none\" stroke=\"#EDE7DA\" stroke-width=\"1\" stroke-dasharray=\"3 3\" stroke-linejoin=\"round\"/><path d=\"M42 22V14H78V22\" fill=\"none\" stroke=\"#EDE7DA\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"], "in-mod": ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#F5F1E8\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M46.0 47.0L61.7 56.0L46.0 65.0L30.3 56.0Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M30.3 56.0L46.0 65.0L46.0 83.0L30.3 74.0Z\" fill=\"#DDD2BF\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M46.0 65.0L61.7 56.0L61.7 74.0L46.0 83.0Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M76.0 47.0L91.7 56.0L76.0 65.0L60.3 56.0Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M60.3 56.0L76.0 65.0L76.0 83.0L60.3 74.0Z\" fill=\"#DDD2BF\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M76.0 65.0L91.7 56.0L91.7 74.0L76.0 83.0Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61.0 38.0L76.7 47.0L61.0 56.0L45.3 47.0Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M45.3 47.0L61.0 56.0L61.0 74.0L45.3 65.0Z\" fill=\"#DDD2BF\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61.0 56.0L76.7 47.0L76.7 65.0L61.0 74.0Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61.0 21.0L76.7 30.0L61.0 39.0L45.3 30.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M45.3 30.0L61.0 39.0L61.0 57.0L45.3 48.0Z\" fill=\"#DDD2BF\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61.0 39.0L76.7 30.0L76.7 48.0L61.0 57.0Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61 22V14M57 18L61 14L65 18\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#252626\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#F5F1E8\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M46.0 47.0L61.7 56.0L46.0 65.0L30.3 56.0Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M30.3 56.0L46.0 65.0L46.0 83.0L30.3 74.0Z\" fill=\"#DDD2BF\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M46.0 65.0L61.7 56.0L61.7 74.0L46.0 83.0Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M76.0 47.0L91.7 56.0L76.0 65.0L60.3 56.0Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M60.3 56.0L76.0 65.0L76.0 83.0L60.3 74.0Z\" fill=\"#DDD2BF\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M76.0 65.0L91.7 56.0L91.7 74.0L76.0 83.0Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61.0 38.0L76.7 47.0L61.0 56.0L45.3 47.0Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M45.3 47.0L61.0 56.0L61.0 74.0L45.3 65.0Z\" fill=\"#DDD2BF\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61.0 56.0L76.7 47.0L76.7 65.0L61.0 74.0Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61.0 21.0L76.7 30.0L61.0 39.0L45.3 30.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M45.3 30.0L61.0 39.0L61.0 57.0L45.3 48.0Z\" fill=\"#DDD2BF\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61.0 39.0L76.7 30.0L76.7 48.0L61.0 57.0Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M61 22V14M57 18L61 14L65 18\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"], "in-ip": ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#F5F1E8\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M34 24H74L86 36V94H34Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M74 24V36H86\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 40L72 52L60 64L48 52Z\" fill=\"#DDD2BF\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M60 46L66 52L60 58L54 52Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M42 72H66M42 80H60\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"78\" cy=\"82\" r=\"11\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"1.4\"/><path d=\"M73 82L77 86L84 78\" fill=\"none\" stroke=\"#F5F1E8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#252626\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#F5F1E8\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M34 24H74L86 36V94H34Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M74 24V36H86\" fill=\"none\" stroke=\"#EDE7DA\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 40L72 52L60 64L48 52Z\" fill=\"#DDD2BF\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M60 46L66 52L60 58L54 52Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M42 72H66M42 80H60\" fill=\"none\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"78\" cy=\"82\" r=\"11\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"1.4\"/><path d=\"M73 82L77 86L84 78\" fill=\"none\" stroke=\"#252626\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"], "in-dev": ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#F5F1E8\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M60 60L32 34M60 60L88 34M60 60L32 86M60 60L88 86\" fill=\"none\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24 26H40V42H24Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M80 26H96V42H80Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M24 78H40V94H24Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M80 78H96V94H80Z\" fill=\"#F5F1E8\" stroke=\"#252626\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M30 30L27 34L30 38M34 30L37 34L34 38\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M86 30L83 34L86 38M90 30L93 34L90 38\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M30 82L27 86L30 90M34 82L37 86L34 90\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M86 82L83 86L86 90M90 82L93 86L90 90\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 44L76 60L60 76L44 60Z\" fill=\"#DDD2BF\" stroke=\"#252626\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M60 52L68 60L60 68L52 60Z\" fill=\"#A48A65\" stroke=\"#252626\" stroke-width=\"1\" stroke-linejoin=\"round\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" rx=\"6\" fill=\"#252626\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"104\" fill=\"none\" stroke=\"#F5F1E8\" stroke-width=\"1.6\"/><rect x=\"13\" y=\"13\" width=\"94\" height=\"94\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\".9\"/><path d=\"M13 9.8L16.2 13L13 16.2L9.8 13Z\" fill=\"#A48A65\"/><path d=\"M13 103.8L16.2 107L13 110.2L9.8 107Z\" fill=\"#A48A65\"/><path d=\"M107 9.8L110.2 13L107 16.2L103.8 13Z\" fill=\"#A48A65\"/><path d=\"M107 103.8L110.2 107L107 110.2L103.8 107Z\" fill=\"#A48A65\"/><path d=\"M60 60L32 34M60 60L88 34M60 60L32 86M60 60L88 86\" fill=\"none\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24 26H40V42H24Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M80 26H96V42H80Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M24 78H40V94H24Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M80 78H96V94H80Z\" fill=\"#252626\" stroke=\"#EDE7DA\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M30 30L27 34L30 38M34 30L37 34L34 38\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M86 30L83 34L86 38M90 30L93 34L90 38\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M30 82L27 86L30 90M34 82L37 86L34 90\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M86 82L83 86L86 90M90 82L93 86L90 90\" fill=\"none\" stroke=\"#A48A65\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 44L76 60L60 76L44 60Z\" fill=\"#DDD2BF\" stroke=\"#EDE7DA\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M60 52L68 60L60 68L52 60Z\" fill=\"#A48A65\" stroke=\"#EDE7DA\" stroke-width=\"1\" stroke-linejoin=\"round\"/></svg>"]};
const inIc = (k) => `<span class="sic">${INNOV_IC[k][0].replace('<svg ', '<svg class="lg-l" aria-hidden="true" ')}${INNOV_IC[k][1].replace('<svg ', '<svg class="lg-d" aria-hidden="true" ')}</span>`;
const ddHead = (k) => `<p class="dd-h"><b>${LAYERS[k][0]}</b><small>${LAYERS[k][1]}</small></p>`;
const STATUS = { active: 'جارٍ التطوير', planned: 'خارطة التطوير المستقبلية' };
const PAGE = document.body.dataset.page;
const ARW = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3L5 8l5 5"/></svg>';

/* header: one bar for every page */
const header = () => {
  const cur = (k) => (PAGE === k ? ' aria-current="page"' : '');
  const CHEV = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>';
  const T1 = TRACKS[0];
  const schoolsMenu = SCHOOLS.map((s) => `<a href="${s.key}.html"${cur(s.key)}><span class="sic"><img class="lg-l" src="assets/icons/step-s-${s.key}.svg" alt=""><img class="lg-d" src="assets/icons/step-s-${s.key}-dark.svg" alt=""></span><span><b>${esc(s.name)}</b><small>${esc(s.craft)} · ${esc(s.region)}</small></span></a>`).join('') + `<p class="dd-foot"><a href="${T1.page}">كل المدارس التراثية</a> · ${esc(T1.more)}</p>`;
  const tIc = (t) => `<span class="sic"><img class="lg-l" src="assets/icons/${t.key}.svg" alt=""><img class="lg-d" src="assets/icons/${t.key}-dark.svg" alt=""></span>`;
  const tracksMenu = TRACKS.map((t) => `<a href="${t.page || 'index.html#track-schools'}"${cur('track-' + t.key)}>${tIc(t)}<span><b>${esc(t.name)}</b><small>${esc(t.dim)} · ${STATUS[t.status]}</small></span></a>`).join('');
  const dd = (id, label, inner, on, cls = '') => `<div class="dd"><button type="button" aria-expanded="false" aria-haspopup="true" data-dd="${id}"${on ? ' aria-current="page"' : ''}>${label} ${CHEV}</button><div class="dd-menu ${cls}" hidden>${inner}</div></div>`;
  const innovMenu = INNOV.map((t) => `<a href="${t.page || 'index.html#' + t.key}">${inIc(t.key)}<span><b>${esc(t.name)}</b></span></a>`).join('') + `<p class="dd-foot"><a href="index.html#innov-sec">القسم كاملًا</a></p>`;
  const dds = dd('schools', esc(T1.name), ddHead('schools') + schoolsMenu, PAGE === 'track-schools' || SCHOOLS.some((s) => s.key === PAGE)) + dd('tracks', 'مسارات نَسَق', ddHead('tracks') + tracksMenu, String(PAGE).startsWith('track-'), 'tracks-menu') + dd('innov', 'الابتكار والصناعات', ddHead('innov') + innovMenu, false, 'tracks-menu innov-menu');
  $('#top').innerHTML = `<div class="in"><a class="logo" href="index.html" aria-label="نَسَق، الصفحة الرئيسية"><img class="lg-l" src="assets/brand/nasaq-horizontal-charcoal.svg" alt="نَسَق nasaq"><img class="lg-d" src="assets/brand/nasaq-horizontal-ivory.svg" alt="" aria-hidden="true"></a>
    <nav class="nav" aria-label="القائمة الرئيسية"><a href="index.html"${cur('home')}>الرئيسية</a>${dds}<a href="services.html"${cur('services')}>خدمات نَسَق</a><a href="index.html#about">عن نَسَق</a></nav><span class="spacer"></span>
    <button class="burger" type="button" id="burger" aria-label="القائمة" aria-expanded="false"><svg width="18" height="14" viewBox="0 0 18 14"><path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" stroke-width="1.6"/></svg></button></div>`;
  const m = document.createElement('nav'); m.className = 'mnav'; m.id = 'mnav'; m.hidden = true; m.setAttribute('aria-label', 'القائمة');
  m.innerHTML = `<a href="index.html">الرئيسية ${ARW}</a><a href="services.html">خدمات نَسَق ${ARW}</a><a href="index.html#about">عن نَسَق ${ARW}</a><h4><a href="${T1.page}">${esc(T1.name)}</a> <span class="st on">${STATUS.active}</span><small class="mn-sub">${LAYERS.schools[1]}</small></h4>` +
    SCHOOLS.map((s) => `<a class="sch" href="${s.key}.html"><span class="sic"><img class="lg-l" src="assets/icons/step-s-${s.key}.svg" alt=""><img class="lg-d" src="assets/icons/step-s-${s.key}-dark.svg" alt=""></span><span>${esc(s.name)}</span></a>`).join('') +
    `<h4>مسارات نَسَق <span class="st">${STATUS.planned}</span><small class="mn-sub">${LAYERS.tracks[1]}</small></h4>` + TRACKS.filter((t) => t.status === 'planned').map((t) => `<a class="sch" href="${t.page}">${tIc(t)}<span>${esc(t.name)}</span></a>`).join('') +
    `<h4><a href="index.html#innov-sec">${LAYERS.innov[0]}</a><small class="mn-sub">${LAYERS.innov[1]}</small></h4>` + INNOV.map((t) => `<a class="sch" href="${t.page || 'index.html#' + t.key}">${inIc(t.key)}<span>${esc(t.name)}</span></a>`).join('');
  document.body.append(m);
  const close = (except) => $$('.dd').forEach((d) => { if (d === except) return; $('.dd-menu', d).hidden = true; $('button', d).setAttribute('aria-expanded', 'false'); });
  $$('.dd > button').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); const d = b.parentElement, mm = $('.dd-menu', d); close(d); mm.hidden = !mm.hidden; b.setAttribute('aria-expanded', String(!mm.hidden)); }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.dd')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); m.hidden = true; $('#burger').setAttribute('aria-expanded', 'false'); } });
  $('#burger').addEventListener('click', () => { m.hidden = !m.hidden; $('#burger').setAttribute('aria-expanded', String(!m.hidden)); document.body.style.overflow = m.hidden ? '' : 'hidden'; });
  m.addEventListener('click', (e) => { if (e.target.closest('a')) { m.hidden = true; document.body.style.overflow = ''; } });
};
const footer = () => {
  $('#foot').innerHTML = `<div class="fband" aria-hidden="true"><i class="fb-t"></i><i class="fb-r"></i></div><div class="in fin"><div class="fbrand"><a class="flogo fh" href="index.html" aria-label="نَسَق، الصفحة الرئيسية"><img src="assets/brand/nasaq-horizontal-ivory.svg" alt="نَسَق nasaq"></a>
    <p>المنظومة السعودية للتراث والابتكار. بنية تحتية معرفية وهندسية تحوّل التراث السعودي الموثق إلى أصول رقمية قابلة للتوظيف والابتكار.</p>
    <div class="fdims" aria-label="أبعاد نَسَق الخمسة"><div>${TRACKS.map((t) => `<a href="${t.page}" title="${esc(t.name)}">${esc(t.dim.replace('هندسة ', ''))}</a>`).join('')}</div></div></div>
    <nav class="fcols" aria-label="فهرس الموقع">
      <div><h4>مسارات نَسَق</h4>${TRACKS.map((t) => `<a href="${t.page}">${esc(t.name)}</a>`).join('')}</div>
      <div><h4>المدارس التراثية</h4>${SCHOOLS.map((s) => `<a href="${s.key}.html">${esc(s.name)}</a>`).join('')}</div>
      <div><h4>${LAYERS.innov[0]}</h4>${INNOV.map((t) => `<a href="${t.page || 'index.html#' + t.key}">${esc(t.name)}</a>`).join('')}</div>
      <div><h4>نَسَق</h4><a href="services.html">خدمات نَسَق</a><a href="index.html#about">عن نَسَق</a><a href="index.html#tracks-sec">مسارات نَسَق</a></div>
    </nav></div>`;
};

/* ---------- home ---------- */
const home = () => {
  const D = JSON.parse($('#page-data').textContent);
  const P = $('#panels');
  P.className = 'tslider';
  const FIGS = `${SCHOOLS.length} مدارس · ${D.assets.toLocaleString('en')} عنصرًا هندسيًا · ${D.instances.toLocaleString('en')} نسخة مولّدة`;
  const slide = (t, i) => {
    const act = t.status === 'active', href = t.page;
    const art = `<div class="ts-art ts-mark" aria-hidden="true"><img src="assets/icons/${t.key}-dark.svg" alt=""></div>`;
    return `<article class="ts ${t.status}${i ? '' : ' on'}" data-i="${i}" aria-roledescription="شريحة" aria-label="${t.n} من ${TRACKS.length}: ${esc(t.name)}"${i ? ' aria-hidden="true"' : ''}>
      <div class="ts-txt"><div class="ph"><img src="assets/icons/${t.key}-dark.svg" alt="" aria-hidden="true"><span class="pn">${t.n}</span><span class="st${act ? ' on' : ''}">${STATUS[t.status]}</span></div>
        <p class="pd">${esc(t.dim)}</p><h2>${esc(t.name)}</h2><p class="pe" dir="ltr">${esc(t.en)}</p><p class="pl">${esc(t.lead)}</p>${act ? `<p class="pf">${esc(FIGS)}</p>` : ''}
        <a class="btn ts-go" href="${href}">${act ? 'استكشف المدارس الخمس' : 'صفحة المسار'} ${ARW}</a></div>${art}</article>`; };
  P.innerHTML = `<div class="ts-track">${TRACKS.map(slide).join('')}</div>
    <div class="ts-nav"><button type="button" class="ts-arw" data-d="-1" aria-label="السابق"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3l5 5-5 5"/></svg></button>
    <div class="ts-tabs" role="tablist">${TRACKS.map((t, i) => `<button type="button" role="tab" class="ts-tab${i ? '' : ' on'}" data-i="${i}" aria-selected="${!i}"><img src="assets/icons/${t.key}.svg" alt="" class="lg-l"><img src="assets/icons/${t.key}-dark.svg" alt="" class="lg-d"><span><i>${t.n}</i>${esc(t.name)}</span></button>`).join('')}</div>
    <button type="button" class="ts-arw" data-d="1" aria-label="التالي"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3L5 8l5 5"/></svg></button></div>`;
  let i = 0, t = 0, hold = false;
  const show = (k) => { i = (k + TRACKS.length) % TRACKS.length;
    $$('.ts', P).forEach((p, j) => { p.classList.toggle('on', j === i); p.toggleAttribute('aria-hidden', j !== i); p.inert = j !== i; });
    $$('.ts-tab', P).forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-selected', String(j === i)); }); };
  const tick = () => { clearTimeout(t); if (!reduce && !hold) t = setTimeout(() => { show(i + 1); tick(); }, 6500); };
  $$('.ts-tab', P).forEach((b) => b.addEventListener('click', () => { show(+b.dataset.i); tick(); }));
  $$('.ts-arw', P).forEach((b) => b.addEventListener('click', () => { show(i + +b.dataset.d); tick(); }));
  P.addEventListener('mouseenter', () => { hold = true; clearTimeout(t); }); P.addEventListener('mouseleave', () => { hold = false; tick(); });
  P.addEventListener('focusin', () => { hold = true; clearTimeout(t); });
  let x0 = null; P.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  P.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { show(i + (dx > 0 ? 1 : -1)); tick(); } x0 = null; });
  show(0); tick();
  const CP = $('#compass'); if (CP) CP.innerHTML = SCHOOLS.map((s) => { const x = D.schools[s.key];
    return `<a class="card p-${s.pos}" href="${s.key}.html"><img src="media/${s.key}/card.jpg" alt="${esc(s.name)}" loading="lazy"><span class="dir"><i style="background:${s.c}"></i>${esc(s.region)}</span><b>${esc(s.name)}</b><small>${esc(s.craft)} · ${esc(x.assets)} عنصرًا · ${esc(x.instances.toLocaleString('en'))} نسخة</small></a>`; }).join('');

  const SN = Object.fromEntries(SCHOOLS.map((s) => [s.key, s]));
  const card = (t) => `<a class="tsq${t.status === 'active' ? ' act' : ''}" href="${t.page}" id="track-${t.key}">
    <span class="tsq-ic"><img class="lg-l" src="assets/icons/${t.key}.svg" alt=""><img class="lg-d" src="assets/icons/${t.key}-dark.svg" alt=""></span>
    <span class="tsq-n">${String(t.n).padStart(2, '0')}</span><b>${esc(t.name)}</b><small>${esc(t.dim)}</small><span class="tsq-go" aria-hidden="true">${ARW}</span></a>`;
  const lh = (k, n, cls) => `<div class="lyr-h ${cls}"><span class="lyr-n">${n}</span><div><b>${LAYERS[k][0]}</b><small>${LAYERS[k][1]}</small></div></div>`;
  $('#tracks').innerHTML = lh('schools', '01', 'l1') + card(TRACKS[0]) + lh('tracks', '02', 'l2') + TRACKS.slice(1).map(card).join('');
  const IN = $('#innov'); if (IN) IN.innerHTML = INNOV.map((t) => `<${t.page ? `a href="${t.page}"` : 'article'} class="inv${t.page ? ' inv-go' : ''}" id="${t.key}"><span class="inv-ic">${INNOV_IC[t.key][0].replace('<svg ', '<svg class="lg-l" aria-hidden="true" ')}${INNOV_IC[t.key][1].replace('<svg ', '<svg class="lg-d" aria-hidden="true" ')}</span>
    <div><span class="tsq-n">${String(t.n).padStart(2, '0')}</span><h3>${esc(t.name)}</h3><p>${esc(t.lead)}</p></div></${t.page ? 'a' : 'article'}>`).join('');
};

/* ---------- school ---------- */
const school = () => {
  const D = JSON.parse($('#page-data').textContent), K = D.key, M = `media/${K}/`, SV2 = document.body.classList.contains('sv2');
  /* in-page index follows the scroll */
  const links = $$('.toc a'), secs = links.map((a) => document.getElementById(a.getAttribute('href').slice(1)));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const k = secs.indexOf(e.target); links.forEach((a, j) => a.classList.toggle('on', j === k)); { const t = links[k], c = t && t.parentElement; if (c && c.scrollWidth > c.clientWidth) c.scrollTo({ left: t.offsetLeft - c.clientWidth / 2 + t.offsetWidth / 2, behavior: 'smooth' }); }; } }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => s && io.observe(s));
  links.forEach((a, n) => a.addEventListener('click', (e) => { const sec = secs[n]; if (!sec) return; e.preventDefault();
    const go = () => { const off = ($('.top')?.offsetHeight || 0) + ($('.toc')?.offsetHeight || 0) + 8; window.scrollTo({ top: sec.getBoundingClientRect().top + scrollY - off, behavior: 'smooth' }); };
    go(); setTimeout(go, 700); history.replaceState(null, '', '#' + sec.id); }));

  /* b. full design: zoom, pan, full screen */
  const V = $('#viewer'); if (V) { const img = $('img', V), zl = $('.vzoom', V);
  let z = 1, x = 0, y = 0;
  const clamp = () => { const w = V.clientWidth, h = V.clientHeight; x = Math.min(0, Math.max(w - w * z, x)); y = Math.min(0, Math.max(h - h * z, y)); };
  const apply = () => { clamp(); img.style.transform = `translate(${x}px,${y}px) scale(${z})`; zl.textContent = Math.round(z * 100) + '%'; };
  const zoomAt = (nz, cx, cy) => { nz = Math.min(8, Math.max(1, nz)); x = cx - (cx - x) * nz / z; y = cy - (cy - y) * nz / z; z = nz; apply(); };
  const rel = (e) => { const r = V.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  V.addEventListener('wheel', (e) => { e.preventDefault(); const [cx, cy] = rel(e); zoomAt(z * (e.deltaY < 0 ? 1.18 : 1 / 1.18), cx, cy); }, { passive: false });
  const pts = new Map(); let pinch = 0;
  V.addEventListener('pointerdown', (e) => { if (e.target.closest('.vctl')) return; V.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); V.classList.add('drag'); });
  V.addEventListener('pointermove', (e) => { if (!pts.has(e.pointerId)) return; const p = pts.get(e.pointerId);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; const d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); pts.set(e.pointerId, [e.clientX, e.clientY]); const [c, d] = [...pts.values()]; const d1 = Math.hypot(c[0] - d[0], c[1] - d[1]);
      const r = V.getBoundingClientRect(); if (d0) zoomAt(z * d1 / d0, (c[0] + d[0]) / 2 - r.left, (c[1] + d[1]) / 2 - r.top); pinch = 1; return; }
    x += e.clientX - p[0]; y += e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); apply(); });
  const up = (e) => { pts.delete(e.pointerId); if (!pts.size) { V.classList.remove('drag'); pinch = 0; } };
  V.addEventListener('pointerup', up); V.addEventListener('pointercancel', up);
  V.addEventListener('dblclick', (e) => { const [cx, cy] = rel(e); zoomAt(z < 2 ? 2.5 : 1, cx, cy); });
  $('[data-z="in"]', V).addEventListener('click', () => zoomAt(z * 1.5, V.clientWidth / 2, V.clientHeight / 2));
  $('[data-z="out"]', V).addEventListener('click', () => zoomAt(z / 1.5, V.clientWidth / 2, V.clientHeight / 2));
  $('[data-z="reset"]', V).addEventListener('click', () => { z = 1; x = y = 0; apply(); });
  $('[data-z="full"]', V).addEventListener('click', async () => {
    const on = document.fullscreenElement === V || V.classList.contains('is-max');
    if (on) { if (document.fullscreenElement) await document.exitFullscreen().catch(() => {}); V.classList.remove('is-max'); }
    else { try { await V.requestFullscreen(); } catch { V.classList.add('is-max'); } }
    z = 1; x = y = 0; setTimeout(apply, 80); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') V.classList.remove('is-max'); });
  apply(); }

  /* per-school motion: one structure for all schools, a different way of moving in §1–§3 (founder 2026-12-09 04:44) */
  const SCH = {
    qatt: { cam: 'box', dec: 'radial', lay: 'stack', parts: ['البنت (مثلث بشجرته)', 'مربع الختام بالمعين', 'المثلث المنقّط المعذَّق', 'معين الحظية'] },
    sadu: { cam: 'band', dec: 'shuttle', lay: 'fan', parts: ['معين العويرجان المتحد المركز', 'هرم الست (3-2-1)', 'معين السلسلة بحلقاته', 'المعين الأكبر بحلقاته'] },
    ahsa: { cam: 'rhombus', dec: 'bloom', lay: 'tower', parts: ['العقد القلبي بالزهرة', 'مروحة الأوراق الركنية', 'الأوراق الثلاث', 'الزهرة الثمانية'] },
    najdi: { cam: 'column', dec: 'doors', lay: 'book', parts: ['الوردة الثلاثية بالأشعة', 'النقش المستطيل', 'الوحدة الدائرية المسننة', 'المعين المتداخل بمركز خماسي'] },
    hijazi: { cam: 'cells', dec: 'blinds', lay: 'cascade', parts: ['العقد بالمروحة', 'درفة الشيش', 'الشبك النجمي المقصوص', 'نجمة الدرابزين'] },
  }[K] || { cam: 'box', dec: 'radial', lay: 'stack', parts: [] };
  if (SV2) { document.body.dataset.cam = SCH.cam; SCH.lay = 'tower'; }
  /* b2. v2 design still: a four-step camera move inside the design itself; each step frames one key part and names it (founder 2026-12-09 04:24) */
  const STL = $('#still');
  if (STL) { const im = $('img', STL), byName = (n) => D.assets.find((a) => a.name === n && a.boxes && a.boxes.length);
    let parts = SCH.parts.map(byName).filter(Boolean);
    if (parts.length < 4) parts = D.assets.filter((a) => a.tier !== 'ground' && a.boxes && a.boxes.length).map((a) => ({ a, ar: a.boxes[0][2] * a.boxes[0][3] })).filter((c) => c.ar > 1500 && c.ar < 90000).sort((p, q) => q.ar - p.ar).slice(0, 4).map((c) => c.a);
    // the instance used is the one most inside the canvas and nearest its centre
    const inst = (a) => a.boxes.filter((b) => b[0] >= 0 && b[1] >= 0 && b[0] + b[2] <= 1000 && b[1] + b[3] <= 1000).sort((p, q) => Math.hypot(p[0] + p[2] / 2 - 500, p[1] + p[3] / 2 - 500) - Math.hypot(q[0] + q[2] / 2 - 500, q[1] + q[3] / 2 - 500))[0] || a.boxes[0];
    parts.sort((p, q) => inst(p)[1] - inst(q)[1]);
    const TIER = { unique: 'عنصر', composite: 'تجميع' };
    const SRC = im.getAttribute('src');
    STL.innerHTML = `<div class="s2-frame s2-camw"><div class="s2-cam"><div class="s2-camz"><img src="${SRC}" alt="${esc(im.alt)}" decoding="async"><svg class="s2-camhi" viewBox="0 0 1000 1000" aria-hidden="true"></svg></div><div class="s2-camf" aria-hidden="true"></div>
      <div class="s2-camp" aria-hidden="true">${parts.map(() => '<i><b></b></i>').join('')}</div>
      <div class="s2-camc" aria-live="polite"><span class="s2-camn"></span><span><b></b><small></small></span></div></div></div>`;
    const cam = $('.s2-cam', STL), ci = $('.s2-camz', cam), hi = $('.s2-camhi', cam), fw = $('.s2-camw', STL);
    void fw;
    const seg = $$('.s2-camp i', cam), cap = $('.s2-camc', cam);
    const frame = (k) => { seg.forEach((g, j) => { g.classList.toggle('done', k != null && j < k); g.classList.toggle('on', j === k); });
      if (k == null) { ci.style.transform = 'translate(0,0) scale(1)'; cam.classList.remove('zoom'); return; }
      const a = parts[k], [x, y, w, h] = inst(a), r = Math.min(1000, Math.max(w, h) * (SCH.cam === 'band' || SCH.cam === 'column' ? 2.2 : 1.7), 1000), sc = Math.min(4, 1000 / r), cx = x + w / 2, cy = y + h / 2;
      const tx = Math.min(0, Math.max(1000 - 1000 * sc, 500 - cx * sc)), ty = Math.min(0, Math.max(1000 - 1000 * sc, 500 - cy * sc));
      ci.style.transform = `translate(${tx / 10}%,${ty / 10}%) scale(${sc})`; hi.innerHTML = reveal(x, y, w, h); cam.classList.add('zoom');
      $('.s2-camn', cap).textContent = String(k + 1).padStart(2, '0'); $('b', cap).textContent = a.name;
      $('small', cap).textContent = `${TIER[a.tier] || 'عنصر'} · ${a.copies > 1 ? 'يتكرر ' + a.copies + ' مرات في التصميم' : 'يظهر مرة واحدة في التصميم'}`; };
    function reveal(x, y, w, h) { // the coloured part: a box (qatt), a woven row (sadu), a rhombus (ahsa), a door column (najdi), lattice cells (hijazi)
      const img = `<image href="${SRC}" width="1000" height="1000" preserveAspectRatio="none"/>`, crop = (X, Y, W, H, st = '') => `<svg x="${X}" y="${Y}" width="${W}" height="${H}" viewBox="${X} ${Y} ${W} ${H}"${st}>${img}</svg>`, p = Math.max(w, h) * 0.12;
      if (SCH.cam === 'band') return crop(0, y - p, 1000, h + 2 * p);
      if (SCH.cam === 'column') return crop(x - p, 0, w + 2 * p, 1000);
      if (SCH.cam === 'rhombus') { const cx = x + w / 2, cy = y + h / 2, R = (w + h) / 2 * 0.95; return `<defs><clipPath id="s2rh"><polygon points="${cx},${cy - R} ${cx + R},${cy} ${cx},${cy + R} ${cx - R},${cy}"/></clipPath></defs><g clip-path="url(#s2rh)">${img}</g><polygon class="s2-rhl" points="${cx},${cy - R} ${cx + R},${cy} ${cx},${cy + R} ${cx - R},${cy}"/>`; }
      if (SCH.cam === 'cells') { const G = 50, X0 = Math.floor((x - p) / G) * G, Y0 = Math.floor((y - p) / G) * G, X1 = Math.ceil((x + w + p) / G) * G, Y1 = Math.ceil((y + h + p) / G) * G; let o = '', i = 0;
        for (let yy = Y0; yy < Y1; yy += G) for (let xx = X0; xx < X1; xx += G) o += crop(xx, yy, G, G, ` class="s2-cell" style="animation-delay:${(0.7 + (i++ % 9) * 0.06).toFixed(2)}s"`); return o; }
      return crop(x, y, w, h); }
    frame(null);
    if (!reduce) { let run = 0, live = false; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const loop = async (id) => { while (id === run) { frame(null); await wait(2200);
        for (let k = 0; k < parts.length && id === run; k++) { frame(k); await wait(4200); if (id !== run) break; frame(null); await wait(1500); } } };
      new IntersectionObserver((es) => { const v = es.some((e) => e.isIntersecting); if (v && !live) { live = true; loop(++run); } else if (!v && live) { live = false; run++; frame(null); } }, { threshold: 0.4 }).observe(cam); }
  }

  /* b3. one square size for the hero, design, decomposition and layers, all on the same left edge (founder 2026-12-09 04:29) */
  if (SV2) { const EQ = [$('.s2-camw'), $('#decomp')?.closest('.s2-art2'), $('#stack')?.closest('.s2-art2')].filter(Boolean); EQ.forEach((e) => e.classList.add('s2-eq'));
    const eq = () => { const h = $('.s2-hero .s2-frame'), w = h && innerWidth > 1000 ? h.getBoundingClientRect().width + 'px' : ''; EQ.forEach((e) => { e.style.width = w; }); };
    eq(); addEventListener('resize', eq); }

  /* c + f. decomposition and rebuild: the drawing loads when the section comes near */
  const box = $('#decomp'), steps = $('#steps'), S = D.steps;
  steps.innerHTML = S.map((s) => `<li data-s="${s.n}"><b>${s.n + 1}</b><span>${esc(s.text)}</span></li>`).join('');
  if (SV2 && S.length > 7) { steps.classList.add('s2-2col'); steps.style.gridTemplateRows = `repeat(${Math.ceil(S.length / 2)}, auto)`; box.closest('.s2-row')?.classList.add('s2-wide'); } // founder 04:56: no scroll, two columns
  let svg = null, centres = [], playT = 0;
  const loadSVG = async () => { if (svg) return svg; const r = await fetch(M + 'decomp.svg'); box.innerHTML = await r.text(); svg = $('svg', box);
    centres = $$('g[data-s]', svg).map((g) => { const b = g.getBBox(); return [b.x + b.width / 2 - 500, b.y + b.height / 2 - 500]; });
    if (!document.body.classList.contains('sv2')) { $('#adMini').innerHTML = box.innerHTML; $('svg', $('#adMini')).classList.add('base'); } return svg; };
  const explode = (t) => { const NS = Math.max(1, S.length - 1); $$('g[data-s]', svg).forEach((g, k) => { const [dx, dy] = centres[k]; const s = +g.dataset.s, f = t * (0.22 + 0.5 * s / NS); let X = dx * f, Y = dy * f;
      if (SV2 && SCH.dec === 'shuttle') { X = (s % 2 ? 1 : -1) * t * (180 + 220 * s / NS); Y = 0; }           // rows slide out sideways, alternately
      else if (SV2 && SCH.dec === 'bloom') { const sc = 1 + t * (0.12 + 0.5 * (NS - s) / NS); g.style.transformOrigin = '500px 500px'; g.style.transform = t ? `translate(${dx * t * 0.5}px,${dy * t * 0.5}px) scale(${sc.toFixed(3)})` : ''; g.style.opacity = t ? String(1 - 0.35 * t * (s % 2)) : ''; return; } // rings open outward from the centre (a view effect: uniform scale)
      else if (SV2 && SCH.dec === 'doors') { X = (dx < 0 ? -1 : 1) * t * (210 + Math.abs(dx) * 0.9); Y = dy * t * 0.08; }   // two leaves part from the vertical axis
      else if (SV2 && SCH.dec === 'blinds') { Y = (dy < 0 ? -1 : 1) * t * (190 + Math.abs(dy) * 0.9); X = dx * t * 0.06; }  // lattice bands part from the horizontal axis
      g.style.transform = t ? `translate(${X}px,${Y}px)` : ''; }); const o = $('#oEx'); if (o) o.textContent = Math.round(t * 100) + '%'; };
  const focusStep = (n) => { box.classList.remove('build'); box.classList.toggle('focus', n != null); $$('g[data-s]', svg).forEach((g) => g.classList.toggle('hl', +g.dataset.s === n));
    $$('li', steps).forEach((li) => { li.classList.toggle('on', +li.dataset.s === n); li.classList.remove('done'); }); };
  const buildTo = (n) => { box.classList.remove('focus'); box.classList.add('build'); $$('g[data-s]', svg).forEach((g) => g.classList.toggle('later', +g.dataset.s > n));
    $$('li', steps).forEach((li) => { const k = +li.dataset.s; li.classList.toggle('done', k < n); li.classList.toggle('on', k === n); }); };
  const stop = () => { clearTimeout(playT); playT = 0; const b = $('#play'); if (b) b.textContent = 'أعد التركيب خطوة بخطوة'; };
  const play = (n = 0) => { buildTo(n); $('#play').textContent = 'إيقاف'; if (n < S.length - 1) playT = setTimeout(() => play(n + 1), reduce ? 400 : 1400); else playT = setTimeout(() => { stop(); }, 1600); };
  const near = new IntersectionObserver(async (es) => { if (es.some((e) => e.isIntersecting)) { near.disconnect(); await loadSVG(); explode(+($('#ex')?.value ?? 0) / 100); } }, { rootMargin: '600px 0px' });
  near.observe(box);
  if (SV2 && !reduce) { // motion: apart → together → built step by step → hold, looping while the section is on screen (founder 2026-12-09)
    let run = 0, live = false; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const tween = (a, b, ms, id) => new Promise((res) => { const t0 = performance.now(); const f = (t) => { if (id !== run) return res(); const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; explode(a + (b - a) * e); k < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); });
    const cycle = async (id) => { await loadSVG(); box.classList.add('s2-auto');
      while (id === run) {
        focusStep(null); explode(0); await wait(1200); if (id !== run) break;
        await tween(0, 1, 2200, id); await wait(1400); if (id !== run) break;
        await tween(1, 0, 1600, id); await wait(500);
        for (let n = 0; n < S.length && id === run; n++) { buildTo(n); await wait(1100); }
        await wait(1800); } };
    new IntersectionObserver((es) => { const v = es.some((e) => e.isIntersecting); if (v && !live) { live = true; cycle(++run); } else if (!v && live) { live = false; run++; } }, { threshold: 0.35 }).observe(box);
  }
  $('#ex')?.addEventListener('input', async (e) => { await loadSVG(); stop(); explode(+e.target.value / 100); });
  steps.addEventListener('click', async (e) => { const li = e.target.closest('li'); if (!li) return; await loadSVG(); stop(); const n = +li.dataset.s; li.classList.contains('on') && box.classList.contains('focus') ? focusStep(null) : focusStep(n); });
  $('#play')?.addEventListener('click', async () => { await loadSVG(); if (playT) { stop(); focusStep(null); return; } explode(0); $('#ex').value = 0; play(0); });
  $('#whole')?.addEventListener('click', async () => { await loadSVG(); stop(); focusStep(null); explode(0); $('#ex').value = 0; });

  /* d. layers */
  const LX = ['التصميم كما اعتُمد، مرسومًا بأشكال هندسية دقيقة يمكن تكبيرها دون فقد.', 'كل عنصر بلون يميّزه، فتظهر الأصول المتكررة وحدود كل منها داخل التكوين.', 'المحاور والشبكات وخطوط القياس التي يقوم عليها التكوين ويحافظ بها على تناظره.', 'الأصل الأول لكل تكرار ومسار تكراره: كيف يُبنى الكل من عدد قليل من الأصول.'];
  const ST = $('#stack'); let tilt = 54, gap = 26, solo = null;
  if (SV2) {
    const { NM, art } = layerKit(D, M), KS = [0, 1, 2, 3, 4], DX = ['النسخة النهائية المعتمدة، ومنها تتكوّن الطبقات الأربع التالية.', 'كل أصل بلون ورقم، فتظهر العناصر المتكررة وحدود كل منها.', 'المحاور والمسطرة وخطوات التكرار ومقاسات العناصر.', 'معادلات التكرار والانعكاس حول المحور، وعدد النسخ لكل أصل.', 'تمثيل برمجي توضيحي: استدعاء لكل نسخة في موضعها.'];
    ST.innerHTML = KS.map((i, k) => `<div class="sheet s2-sh${i === 4 ? ' cl-prog' : ''}" data-k="${k}">${art(i)}<span class="tag">${k + 1} · ${esc(i ? NM[i] : 'التصميم الأساسي')}</span></div>`).join('');
    $('#lrows').innerHTML = KS.map((i, k) => `<div class="lrow" data-k="${k}"><i>${k + 1}</i><span><b>${esc(i ? NM[i] : 'التصميم الأساسي')}</b><span>${DX[k]}</span></span></div>`).join('');
    const n = KS.length, lay = () => { $$('.sheet', ST).forEach((sh, k) => { const off = (k - (n - 1) / 2) * gap * 2.2;
      const c = k - (n - 1) / 2, base = {
        stack: `translateY(${off}px) rotateX(${tilt}deg) rotateZ(-38deg) scale(.92)`,
        fan: `translateX(${c * gap * 2.1}px) translateY(${Math.abs(c) * 6}px) rotateY(-34deg) rotateZ(${c * 2.5}deg) scale(.8)`,
        tower: `translateY(${off * 0.85 - 30}px) rotateX(60deg) rotateZ(45deg) scale(.7)`,
        book: `translateX(${-c * 6}px) rotateY(${18 + k * 11}deg) scale(.86)`,
        cascade: `translate(${-c * gap * 1.3}px, ${c * gap * 1.3}px) scale(.7)`,
      }[SCH.lay] || '';
      sh.style.transformOrigin = SCH.lay === 'book' ? '0% 50%' : '';
      sh.style.transform = solo === k ? 'translateY(0) scale(1.3)' : base; sh.style.zIndex = solo === k ? 10 : n - k; sh.classList.toggle('out', solo === k); sh.classList.toggle('dim', solo != null && solo !== k); });
      $$('#lrows .lrow').forEach((r) => r.classList.toggle('on', +r.dataset.k === solo)); };
    let run = 0, live = false; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const cycle = async (id) => { while (id === run) {
      solo = null; gap = 0; lay(); await wait(1300); if (id !== run) break;
      gap = 30; lay(); await wait(1600);
      // stack → one layer comes to the front and holds → back into its place → the full stack again → next layer (founder 04:36)
      for (let k = 0; k < n && id === run; k++) { solo = k; lay(); await wait(3000); if (id !== run) break; solo = null; lay(); await wait(1900); }
      solo = null; lay(); await wait(1500); } };
    lay();
    if (!reduce) new IntersectionObserver((es) => { const v = es.some((e) => e.isIntersecting); if (v && !live) { live = true; cycle(++run); } else if (!v && live) { live = false; run++; } }, { threshold: 0.35 }).observe(ST);
  } else {
  ST.innerHTML = D.layers.map((n, k) => `<div class="sheet" data-k="${k}"><img src="${M}layer-${k + 1}.jpg" alt="${esc(n)}" loading="lazy"><span class="tag">${k + 1} · ${esc(n)}</span></div>`).join('');
  $('#lrows').innerHTML = D.layers.map((n, k) => `<button type="button" class="lrow" data-k="${k}"><i>${k + 1}</i><span><b>${esc(n)}</b><span>${LX[k]}</span></span></button>`).join('') +
    `<div class="lrow locked"><i>5</i><span><b>التمثيل البرمجي</b><span>طبقة داخلية في المختبر الهندسي، لا تُعرض هنا.</span></span></div>`;
  const layout = () => { const n = D.layers.length; $$('.sheet', ST).forEach((s, k) => { const off = (k - (n - 1) / 2) * gap * 2.2;
    const tr = `translateY(${off}px) rotateX(${tilt}deg) rotateZ(-38deg) scale(.92)`;
    s.style.transform = solo === k ? 'translateY(0) scale(1.28)' : tr;
    s.style.zIndex = solo === k ? 10 : n - k; s.classList.toggle('dim', solo != null && k !== solo); });
    $$('.lrow[data-k]').forEach((r) => r.classList.toggle('on', +r.dataset.k === solo)); $('#oGap').textContent = gap; };
  $('#lrows').addEventListener('click', (e) => { const r = e.target.closest('.lrow[data-k]'); if (!r) return; solo = solo === +r.dataset.k ? null : +r.dataset.k; layout(); });
  ST.addEventListener('click', (e) => { const s = e.target.closest('.sheet'); if (!s) return; solo = solo === +s.dataset.k ? null : +s.dataset.k; layout(); });
  $('#gap').addEventListener('input', (e) => { gap = +e.target.value; solo = null; layout(); });
  $('#flat').addEventListener('click', () => { gap = 0; $('#gap').value = 0; solo = null; layout(); });
  layout(); }

  /* e. assets */
  const A = D.assets, TIERS = [['all', 'الكل'], ['unique', 'العناصر'], ['composite', 'التجميعات'], ['ground', 'الأرضيات']].filter(([t]) => t === 'all' || A.some((a) => a.tier === t));
  $('#tiers').innerHTML = TIERS.map(([t, n], k) => `<button type="button" class="chip${k ? '' : ' on'}" data-t="${t}">${n}</button>`).join('');
  const grid = $('#agrid');
  const drawA = (t) => { grid.innerHTML = A.filter((a) => t === 'all' || a.tier === t).map((a) => `<button type="button" class="asset" data-n="${a.n}"><span class="th">${a.thumb}</span><b>${esc(a.name)}</b><small>${a.copies > 1 ? '× ' + a.copies + ' في التصميم' : 'مرة واحدة'}</small></button>`).join(''); };
  const pick = async (n) => { const a = A.find((x) => x.n === n); $$('.asset', grid).forEach((b) => b.classList.toggle('on', +b.dataset.n === n));
    $('#adBig').innerHTML = a.thumb; $('#adName').textContent = a.name; $('#adCopies').textContent = a.copies > 1 ? `يتكرر ${a.copies} مرة في التصميم` : 'يظهر مرة واحدة في التصميم';
    if (document.body.classList.contains('sv2')) { const mini = $('#adMini');
      mini.innerHTML = `<svg viewBox="0 0 1000 1000" class="s2-pv" aria-hidden="true"><defs><image id="pvI" href="${M}design-e.jpg" width="1000" height="1000" preserveAspectRatio="none"/></defs><use href="#pvI" class="fade"/>${a.boxes.map(([bx, by, bw, bh]) => `<svg x="${bx}" y="${by}" width="${bw}" height="${bh}" viewBox="${bx} ${by} ${bw} ${bh}"><use href="#pvI"/></svg>`).join('')}</svg>`;
      $('#adWhere').textContent = a.boxes.length ? `مواضعه (${a.boxes.length}) ظاهرة بالألوان فوق التصميم الباهت.` : ''; return; }
    await loadSVG(); const mini = $('#adMini'); $('.marks', mini)?.remove();
    const marks = a.boxes.map(([bx, by, bw, bh]) => { const p = Math.max(4, Math.min(bw, bh) * 0.08); return `<rect x="${bx - p}" y="${by - p}" width="${bw + 2 * p}" height="${bh + 2 * p}" rx="4"/>`; }).join('');
    mini.insertAdjacentHTML('beforeend', `<svg class="marks" viewBox="0 0 1000 1000" aria-hidden="true">${marks}</svg>`); mini.classList.add('focus');
    $('#adWhere').textContent = a.boxes.length ? `مواضعه (${a.boxes.length}) محددة في التصميم المصغر.` : ''; };
  $('#tiers').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; $$('#tiers .chip').forEach((c) => c.classList.toggle('on', c === b)); drawA(b.dataset.t); });
  let userAt = 0;
  grid.addEventListener('click', (e) => { const b = e.target.closest('.asset'); if (b) { userAt = Date.now(); pick(+b.dataset.n); } });
  if (SV2 && !reduce) { // tour: each asset in turn is selected and lit in the design (founder 2026-12-09 03:48)
    const tour = () => $$('.asset', grid).map((b) => +b.dataset.n).filter((n) => { const a = A.find((x) => x.n === n); return a && a.tier !== 'ground' && a.boxes && a.boxes.length; });
    let ti = 0, tv = 0, live = false;
    const step = () => { if (Date.now() - userAt < 9000) return; const T = tour(); if (!T.length) return; ti %= T.length; pick(T[ti]); const b = $(`.asset[data-n="${T[ti]}"]`, grid); if (b) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); ti++; };
    new IntersectionObserver((es) => { const v = es.some((e) => e.isIntersecting); if (v && !live) { live = true; step(); tv = setInterval(step, 2600); } else if (!v && live) { live = false; clearInterval(tv); } }, { threshold: 0.3 }).observe(grid);
  }
  drawA('all');
  if (document.body.classList.contains('sv2')) { $('#adBig').innerHTML = '<span class="s2-hint">اختر عنصرًا من الشبكة</span>'; $('#adName').textContent = 'التصميم كاملًا'; $('#adCopies').textContent = 'اختر أي عنصر لتظهر مواضعه بألوانها فوق التصميم.'; $('#adWhere').textContent = '';
    $('#adMini').innerHTML = `<svg viewBox="0 0 1000 1000" class="s2-pv" aria-hidden="true"><image href="${M}design-e.jpg" width="1000" height="1000" preserveAspectRatio="none" class="fade"/></svg>`; }
  else pick(A.find((a) => a.tier === 'composite')?.n ?? A[0].n);

  /* f. curtain between any two layers */
  const V2 = document.body.classList.contains('sv2');
  const C = $('#curtain'); let ca = 0, cb = 2;
  const cset = () => { $('.a', C).src = `${M}layer-${ca + 1}.jpg`; $('.b', C).src = `${M}layer-${cb + 1}.jpg`; $('.lab.la', C).textContent = D.layers[ca]; $('.lab.lb', C).textContent = D.layers[cb];
    $$('#pickA .chip').forEach((c) => c.classList.toggle('on', +c.dataset.k === ca)); $$('#pickB .chip').forEach((c) => c.classList.toggle('on', +c.dataset.k === cb)); };
  const chipsL = (id) => { $(id).innerHTML = D.layers.map((n, k) => `<button type="button" class="chip" data-k="${k}">${esc(n)}</button>`).join(''); };
  if (!V2) { chipsL('#pickA'); chipsL('#pickB');
  $('#pickA').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b && +b.dataset.k !== cb) { ca = +b.dataset.k; cset(); } });
  $('#pickB').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b && +b.dataset.k !== ca) { cb = +b.dataset.k; cset(); } });
  slide(C); cset(); } else curtainV2(C, D, M);
  function slide(el) { let on = false; const mv = (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--x', Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100)) + '%'); };
    el.addEventListener('pointerdown', (e) => { on = true; el.setPointerCapture(e.pointerId); mv(e); }); el.addEventListener('pointermove', (e) => on && mv(e)); el.addEventListener('pointerup', () => (on = false));
    el.tabIndex = 0; el.addEventListener('keydown', (e) => { const v = parseFloat(el.style.getPropertyValue('--x')) || 50; if (e.key === 'ArrowLeft') el.style.setProperty('--x', Math.max(0, v - 5) + '%'); if (e.key === 'ArrowRight') el.style.setProperty('--x', Math.min(100, v + 5) + '%'); }); }

  /* g. recomposition: tested variants of the same assets */
  if (V2) genV2(D, M); else {
  const VC = $('#vcmp'), vg = $('#vgrid');
  vg.innerHTML = `<button type="button" class="vcard" data-v="0"><img src="${M}hero.jpg" alt="التصميم المعتمد" loading="lazy"><b>التصميم المعتمد</b><small>المرجع الثابت</small></button>` +
    D.variants.map((v) => `<button type="button" class="vcard" data-v="${v.n}"><img src="${M}variant-${v.n}.jpg" alt="${esc(v.caption)}" loading="lazy"><b>${esc(v.caption)}</b><small>تكوين ${v.n}</small></button>`).join('');
  const vset = (n) => { const v = D.variants.find((x) => x.n === n) || D.variants[0]; $('.b', VC).src = `${M}variant-${v.n}.jpg`; $('.lab.lb', VC).textContent = 'تكوين ' + v.n; $('#vcap').textContent = v.caption;
    $$('.vcard', vg).forEach((c) => c.classList.toggle('on', +c.dataset.v === v.n)); };
  vg.addEventListener('click', (e) => { const b = e.target.closest('.vcard'); if (!b) return; if (+b.dataset.v) vset(+b.dataset.v); VC.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); });
  slide(VC); vset(1); }

  /* h. next schools */
  if (SV2) { // other schools in NASAQ's own icons, not their photo cards, so no other school's colours enter this page (founder 2026-12-09 04:38)
    const O = SCHOOLS.filter((s) => s.key !== K); $('#next').classList.add('s2-nx');
    $('#next').innerHTML = O.map((s, i) => `<a class="s2-nc" href="${s.key}.html"><span class="s2-nci"><img class="lg-l" src="assets/icons/step-s-${s.key}.svg" alt=""><img class="lg-d" src="assets/icons/step-s-${s.key}-dark.svg" alt=""></span><span class="s2-ncn">${String(i + 1).padStart(2, '0')}</span><b>${esc(s.name)}</b><small>${esc(s.craft)} · ${esc(s.region)}</small><span class="s2-ncg" aria-hidden="true">${ARW}</span></a>`).join('');
  } else
  $('#next').innerHTML = SCHOOLS.filter((s) => s.key !== K).map((s) => `<a class="card" href="${s.key}.html"><img src="media/${s.key}/card.jpg" alt="${esc(s.name)}" loading="lazy"><span class="dir"><i style="background:${s.c}"></i>${esc(s.region)}</span><b>${esc(s.name)}</b><small>${esc(s.craft)}</small></a>`).join('');
};

header(); footer();
/* ---------- track page (future tracks: scope, aims, value; no assets, no imagery) ---------- */
const TICO = (k, c) => `<span class="tico ${c || ''}" aria-hidden="true"><img class="lg-l" src="assets/icons/${k}.svg" alt=""><img class="lg-d" src="assets/icons/${k}-dark.svg" alt=""></span>`;
/* track pages: a sub-page of home. One dark panel (the hero's language, shorter), a track switcher, then the body. */
const IC = (n) => `<img class="lg-l" src="assets/icons/step-${n}.svg" alt=""><img class="lg-d" src="assets/icons/step-${n}-dark.svg" alt="">`;
const subHero = (t, extra) => {
  $('#tHead').innerHTML = `<div class="sh2-txt"><p class="crumb"><a href="index.html">الرئيسية</a> ‹ <a href="index.html#tracks-sec">مسارات نَسَق</a></p>
    <div class="sh-meta"><span class="sh-n">${String(t.n).padStart(2, '0')}</span><span class="st${t.status === 'active' ? ' on' : ''}">${STATUS[t.status]}</span><span class="pd">${esc(t.dim)}</span></div>
    <h1>${esc(t.name)}</h1><p class="pe" dir="ltr">${esc(t.en)}</p><p class="pl">${esc(t.lead)}</p>${extra || ''}</div>
    <div class="sh2-art" aria-hidden="true"><span class="sh2-tile"><img class="lg-l" src="assets/icons/${t.key}.svg" alt=""><img class="lg-d" src="assets/icons/${t.key}-dark.svg" alt=""></span></div>`;
  $('#tTabs').innerHTML = TRACKS.map((x) => `<a class="tn-it${x.key === t.key ? ' on' : ''}" href="${x.page}" title="${esc(x.name)}" aria-label="${esc(x.name)}"${x.key === t.key ? ' aria-current="page"' : ''}><img src="assets/icons/${x.key}-dark.svg" alt="${esc(x.name)}"><span class="tn-tip" aria-hidden="true">${esc(x.name)}</span></a>`).join('');
  document.title = 'نَسَق · ' + t.name;
};
const trackPage = () => {
  const t = TRACKS.find((x) => 'track-' + x.key === PAGE), SN = Object.fromEntries(SCHOOLS.map((s) => [s.key, s]));
  subHero(t);
  $('#hsc').textContent = t.listTitle; $('#tMore').textContent = t.more;
  $('#tScope').innerHTML = t.items.map((it, k) => `<li class="it-sq${it.ic ? ' has-ic' : ''}${it.page ? ' has-page' : ''}">${it.page ? `<a class="it-page" href="${it.page}" aria-label="${esc(it.name)}"></a>` : ''}${it.ic ? `<span class="it-ic">${IC(it.ic)}</span>` : ''}<span class="sh-n">${String(k + 1).padStart(2, '0')}</span><b>${esc(it.name)}</b>${it.links.map((l) => `<a class="lnk" href="${l}.html">يرتبط بمدرسة ${esc(SN[l].name)}</a>`).join('')}</li>`).join('');
  $('#tValue').innerHTML = `<p class="pr2-h">عن المسار</p>` + [t.value && ['القيمة المستهدفة', t.value], t.relation && ['العلاقة بالمدارس', t.relation],
    ['حالة المسار', 'ضمن خارطة التطوير المستقبلية، ويخضع لدراسة جدوى مستقلة قبل البدء.'], ['مبدأ الأصل الواحد', 'الأصل الموثق يُهندس مرة واحدة، ثم يُربط بهذا المسار وبغيره بدل إعادة هندسته.'], t.note && ['ضابط الحقوق', t.note]].filter(Boolean)
    .map(([h, p]) => `<div class="ti"><span class="ti-ic">${IC(INFO_IC[h] || 'i-value')}</span><b>${esc(h)}</b><small>${esc(p)}</small></div>`).join('');
};
const INFO_IC = { 'القيمة المستهدفة': 'i-value', 'العلاقة بالمدارس': 'i-relation', 'حالة المسار': 'i-status', 'مبدأ الأصل الواحد': 'i-once', 'ضابط الحقوق': 'i-rights' };
const schoolsPage = () => {
  const t = TRACKS[0], D = JSON.parse($('#page-data').textContent);
  subHero(t, `<div class="sh-figs">${[['f-schools', SCHOOLS.length, 'مدارس تراثية'], ['f-elements', D.assets.toLocaleString('en'), 'عنصرًا هندسيًا'], ['f-instances', D.instances.toLocaleString('en'), 'نسخة مولّدة']].map(([ic, b, x]) => `<div><span class="fg-ic">${IC(ic)}</span><span><b>${esc(b)}</b><small>${esc(x)}</small></span></div>`).join('')}</div>`);
  $('#compass').innerHTML = SCHOOLS.map((s) => `<a class="sc-sq" href="${s.key}.html"><span class="sc-ic"><img class="lg-l" src="assets/icons/step-s-${s.key}.svg" alt=""><img class="lg-d" src="assets/icons/step-s-${s.key}-dark.svg" alt=""></span><b>${esc(s.name)}</b><small>${esc(s.craft)} · ${esc(s.region)}</small></a>`).join('');
};
/* Thmanyah Sans tails (founder 2026-12-07, thmanyah-tails): the designed swash of the last letter (OpenType ss01, class .sw) on
   page and section titles only; never the tatweel. One tail per rendered line on the longest eligible word, dropped if it adds a line. */
const TAILS = new Set('بتثنيىئسشصضفقك'.split(''));
const tailOk = (w) => { if (!/^[ء-غف-يً-ْٰ]+$/.test(w)) return false; const c = w.replace(/[^ء-غف-ي]/g, ''); return c.length >= 2 && TAILS.has(c[c.length - 1]); };
const tailTitles = () => {
  $$('main h1, main .sec-head h2, main .vv-txt h2, main .ts h2, main .s-hero h1, main section > .in > h2, main .sec-head > div > h2').forEach((h) => {
    if (!h.dataset.tw) { const tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), ns = []; while (tw.nextNode()) ns.push(tw.currentNode);
      ns.forEach((t) => { const f = document.createDocumentFragment(); t.nodeValue.split(/(\s+)/).forEach((x) => { if (!x) return;
        if (/^\s+$/.test(x)) { f.appendChild(document.createTextNode(x)); return; } const sp = document.createElement('span'); sp.className = 'tw'; sp.textContent = x; f.appendChild(sp); });
        t.parentNode.replaceChild(f, t); }); h.dataset.tw = '1'; }
    const ws = $$('.tw', h); ws.forEach((w) => w.classList.remove('sw'));
    const rows = () => { const L = []; ws.forEach((w) => { const t = Math.round(w.getBoundingClientRect().top), l = L[L.length - 1]; if (l && Math.abs(l.t - t) < 6) l.w.push(w); else L.push({ t, w: [w] }); }); return L; };
    const n0 = rows().length; if (!n0 || !ws[0].getBoundingClientRect().height) return;
    rows().forEach((r) => { const c = r.w.filter((w) => tailOk(w.textContent)).sort((a, b) => b.textContent.length - a.textContent.length);
      for (const w of c) { w.classList.add('sw'); if (rows().length > n0) { w.classList.remove('sw'); continue; } break; } }); });
};
const runTails = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(tailTitles);
let tailT = 0; addEventListener('resize', () => { clearTimeout(tailT); tailT = setTimeout(tailTitles, 200); });
setTimeout(runTails, 0);
/* Services page, interactive parts (founder 2026-12-07 06:46). Studio, API console, verification card and education examples.
   All asset names, thumbnails, variant captions and construction steps come from the schools' own published display data (#svc-data).
   Scores, latencies and identifiers in the API console and verification card are illustrative and labelled as such. */
const svcInteractive = () => {
  const DEL = $('#svc-data'); if (!DEL) return;
  const DATA = JSON.parse(DEL.textContent), ORD = DATA.order, SN = Object.fromEntries(SCHOOLS.map((x) => [x.key, x]));
  const toast = (t) => { const e = $('#svToast'); if (!e) return; e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2800); };
  const sIc = (k) => `<img class="lg-l" src="assets/icons/step-s-${k}.svg" alt=""><img class="lg-d" src="assets/icons/step-s-${k}-dark.svg" alt="">`;
  const seg = (name, opts, cur) => `<div class="st-seg" role="radiogroup" data-seg="${name}">${opts.map(([v, t]) => `<button type="button" role="radio" aria-checked="${v === cur}" data-v="${v}" class="${v === cur ? 'on' : ''}">${t}</button>`).join('')}</div>`;

  /* ---------------- studio (v2, founder 07:10) ----------------
     Design view: the composition in product mock-ups. Decomposition: each asset instance becomes a piece that can be selected and moved
     like a vector object. Structure: an explode control and outlines by asset type. Logic: pieces snap back to their slot; a piece left
     elsewhere is flagged. Pieces are cut from the base composition at the instance boxes of the school's published asset data; the
     frozen reference itself is never changed (all edits are on a working copy in the page). */
  const ST = $('#studio');
  if (ST) {
    const S = { bt: 'pats', k: 'sadu', p: 0, view: 'd', col: 's', rep: 'one', n: 2, sc: 100, prod: 'book', sel: -1, tier: 'all', step: 0, zoom: 100, all: true, ex: 0, pcs: [], selP: [], log: [], mk: {}, slot: 'a1' };
    const D = () => DATA.schools[S.k];
    const M = () => `media/${S.k}/`;
    const SRC = () => `${M()}${S.p === 0 ? 'design' : 'variant-' + S.p}${S.col === 'i' ? '-id' : ''}.jpg`;
    const VIEWS = [['d', 'التصميم'], ['2', 'التفكيك'], ['3', 'البنية'], ['4', 'المنطق']];
    const TIERC = { 'أصل': '#A48A65', 'أرضية': '#817361', 'تجميع': '#DDD2BF' };
    /* ---------------- NASAQ Smart Mockups v1 (founder 2026-12-07 10:15) ----------------
       Five reusable product templates. Each template is data + a renderer with the same layers: product base, application zones and masks,
       placement rules (distribution, scale, rotation, crop), surface mapping (planar affine from a small 3D camera, or cylindrical for the
       lamp), material texture, light and shadow, and a technique (deboss, emboss, foil, satin embroidery, contour stitch, appliqué, inlay,
       carving, jacquard, piercing, light relief). Assets enter as the school's published vector data and are only translated, rotated,
       uniformly scaled or mirrored (a cylinder's foreshortening is a view projection, not an edit). Colour is a declared treatment.
       Visual simulation for presentation: not a manufacturing file. */
    const MK = (() => {
      const hx = (h) => { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); const n = parseInt(h, 16) || 0; return [n >> 16, (n >> 8) & 255, n & 255]; };
      const toH = (a) => '#' + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
      const mix = (a, b, t) => { const A = hx(a), B = hx(b); return toH(A.map((v, i) => v + (B[i] - v) * t)); };
      const lum = (h) => { const [r, g, b] = hx(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const sh = (h, t) => (t < 0 ? mix(h, '#000000', -t) : mix(h, '#ffffff', t));
      const f2 = (v) => +(+v).toFixed(2), f4 = (v) => +(+v).toFixed(4);
      const nums = (s) => (String(s).match(/-?\d*\.?\d+(?:e-?\d+)?/gi) || []).map(Number);

      /* ---- the asset: published vector data split into colour layers; geometry untouched ---- */
      const parse = (a) => {
        if (a._mk) return a._mk;
        const vb = nums((a.th.match(/viewBox="([^"]+)"/) || [0, '0 0 100 100'])[1]);
        const els = [...a.th.matchAll(/<(polygon|polyline|path|rect|circle|ellipse)\b([^>]*?)\/?>/g)].map((m) => {
          const at = m[2], f = ((at.match(/\bfill="(#[0-9a-fA-F]{3,6})"/) || [])[1] || '#1c1714').toLowerCase();
          return { t: m[1], g: at.replace(/\s(?:fill|stroke|stroke-width|opacity|fill-opacity|class|style)="[^"]*"/g, ''), f, at };
        });
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        const add = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
        els.forEach((e) => {
          const A = (n) => +((e.at.match(new RegExp(`\\s${n}="([^"]+)"`)) || [])[1] || 0);
          if (e.t === 'polygon' || e.t === 'polyline') { const p = nums((e.at.match(/points="([^"]+)"/) || [])[1] || ''); for (let i = 0; i + 1 < p.length; i += 2) add(p[i], p[i + 1]); }
          else if (e.t === 'rect') { add(A('x'), A('y')); add(A('x') + A('width'), A('y') + A('height')); }
          else if (e.t === 'circle') { add(A('cx') - A('r'), A('cy') - A('r')); add(A('cx') + A('r'), A('cy') + A('r')); }
          else if (e.t === 'ellipse') { add(A('cx') - A('rx'), A('cy') - A('ry')); add(A('cx') + A('rx'), A('cy') + A('ry')); }
        });
        const bb = x1 > x0 && y1 > y0 && !els.some((e) => e.t === 'path') ? [x0, y0, x1 - x0, y1 - y0] : vb;
        const cols = [...new Set(els.map((e) => e.f))].sort((p, q) => lum(p) - lum(q));
        const neg = cols.length > 1 && lum(cols[cols.length - 1]) > 200 ? cols[cols.length - 1] : null; // the light ground colour becomes the product's own surface
        return (a._mk = { bb, els, cols, neg, ink: cols.filter((c) => c !== neg), n: a.n });
      };
      const body = (p, paint) => p.els.map((e) => { const f = paint(e.f, p.ink.indexOf(e.f), e.f === p.neg); return f ? `<${e.t}${e.g} fill="${f}"/>` : ''; }).join('');
      const T = (p, x, y, s, o = {}) => {
        const [bx, by, bw, bh] = p.bb, k = s / (o.fit === 'h' ? bh : o.fit === 'w' ? bw : Math.max(bw, bh));
        return { k, w: bw * k, h: bh * k, t: `translate(${f2(x)} ${f2(y)})${o.sk ? ` skewY(${f2(o.sk)})` : ''}${o.r ? ` rotate(${f2(o.r)})` : ''} scale(${f4(k * (o.fx || 1) * (o.cx ?? 1))} ${f4(k * (o.fy || 1))}) translate(${f2(-(bx + bw / 2))} ${f2(-(by + bh / 2))})` };
      };

      /* ---- colour treatments ---- */
      const painter = (col, base, pres) => {
        const dark = lum(base) < 95, c = 0.55 + 0.3 * pres;
        if (col === 'tone') return (f, r, neg) => (neg ? null : sh(base, (dark ? 0.15 : -0.12) * c * (r <= 0 ? 1 : 0.6)));
        if (col === 'nasaq') return (f, r, neg) => (neg ? null : dark ? (r <= 0 ? '#A48A65' : '#DDD2BF') : (r <= 0 ? '#252626' : '#A48A65'));
        return (f, r, neg) => (neg ? null : f);
      };

      /* ---- filters and patterns, created once per render ---- */
      const memo = (C, key, mk) => { if (!C.f[key]) { const id = `sm${++C.n}`; mk(id); C.f[key] = id; } return C.f[key]; };
      const relief = (C, mode, d, a1 = 0.5, a2 = 0.42) => memo(C, `r${mode}${d}${a1}${a2}`, (id) => { // light from the top right, as in the scene
        const s = mode === 'in', b = Math.max(0.3, d * 0.5);
        C.defs.push(`<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
          <feOffset in="SourceAlpha" dx="${-d}" dy="${d}" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="r1"/>
          <feOffset in="SourceAlpha" dx="${d}" dy="${-d}" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="r2"/>
          <feGaussianBlur in="r1" stdDeviation="${b}" result="b1"/><feComposite in="b1" in2="SourceAlpha" operator="in" result="c1"/>
          <feGaussianBlur in="r2" stdDeviation="${b}" result="b2"/><feComposite in="b2" in2="SourceAlpha" operator="in" result="c2"/>
          <feFlood flood-color="${s ? '#000' : '#fff'}" flood-opacity="${s ? a1 : a2}"/><feComposite in2="c1" operator="in" result="e1"/>
          <feFlood flood-color="${s ? '#fff' : '#000'}" flood-opacity="${s ? a2 : a1}"/><feComposite in2="c2" operator="in" result="e2"/>
          ${s ? '' : `<feOffset in="SourceAlpha" dx="${-d}" dy="${d}" result="ds"/><feGaussianBlur in="ds" stdDeviation="${d * 0.9}" result="dsb"/><feFlood flood-color="#000" flood-opacity=".32"/><feComposite in2="dsb" operator="in" result="dsc"/>`}
          <feMerge>${s ? '' : '<feMergeNode in="dsc"/>'}<feMergeNode in="SourceGraphic"/><feMergeNode in="e1"/><feMergeNode in="e2"/></feMerge></filter>`);
      });
      const satin = (C, color, k, ang) => memo(C, `s${color}${ang}${k.toFixed(3)}`, (id) => {
        const w = 1.5 / k;
        C.defs.push(`<pattern id="${id}" patternUnits="userSpaceOnUse" width="${f4(w)}" height="${f4(w * 4)}" patternTransform="rotate(${ang})"><rect width="${f4(w)}" height="${f4(w * 4)}" fill="${color}"/><rect width="${f4(w * 0.4)}" height="${f4(w * 4)}" fill="#fff" opacity=".2"/><rect x="${f4(w * 0.78)}" width="${f4(w * 0.22)}" height="${f4(w * 4)}" fill="#000" opacity=".38"/></pattern>`);
      });
      const twill = (C, k) => memo(C, `tw${k.toFixed(3)}`, (id) => {
        const w = 2.4 / k;
        C.defs.push(`<pattern id="${id}" patternUnits="userSpaceOnUse" width="${f4(w)}" height="${f4(w)}" patternTransform="rotate(30)"><rect width="${f4(w)}" height="${f4(w / 2)}" fill="#fff" opacity=".12"/><rect y="${f4(w / 2)}" width="${f4(w)}" height="${f4(w / 2)}" fill="#000" opacity=".14"/></pattern>`);
      });
      const wood = (C, color, dir, fq = 1) => memo(C, `w${color}${dir}${fq}`, (id) => {
        const bf = dir === 'h' ? `${f4(0.01 * fq)} ${f4(0.34 * fq)}` : `${f4(0.34 * fq)} ${f4(0.01 * fq)}`;
        C.defs.push(`<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${bf}" numOctaves="3" seed="7" result="n"/>
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.9 0 0 0 -0.72" result="g"/><feFlood flood-color="${color}" result="c"/><feFlood flood-color="${sh(color, -0.38)}"/><feComposite in2="g" operator="in" result="gd"/>
          <feFlood flood-color="${sh(color, 0.16)}"/><feComposite in2="n" operator="in" result="gl0"/><feColorMatrix in="gl0" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.35 0" result="gl"/>
          <feMerge><feMergeNode in="c"/><feMergeNode in="gl"/><feMergeNode in="gd"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>`);
      });
      const gray = (amp) => `<feColorMatrix in="n" type="matrix" values="${f4(amp * 3)} 0 0 0 ${f4(1 - amp * 1.5)}  ${f4(amp * 3)} 0 0 0 ${f4(1 - amp * 1.5)}  ${f4(amp * 3)} 0 0 0 ${f4(1 - amp * 1.5)}  0 0 0 0 1" result="t"/>`;
      const light = (fq, oct, ss, dc, seed, el = 55, k = 0.45) => { const fn = (c) => `<feFunc${c} type="linear" slope="${k}" intercept="${f4(1 - k * dc * Math.sin((el * Math.PI) / 180))}"/>`;
        return `<feTurbulence type="fractalNoise" baseFrequency="${fq}" numOctaves="${oct}" seed="${seed}" result="n"/><feDiffuseLighting in="n" surfaceScale="${ss}" diffuseConstant="${dc}" lighting-color="#fff" result="t0"><feDistantLight azimuth="315" elevation="${el}"/></feDiffuseLighting><feComponentTransfer in="t0" result="t">${fn('R')}${fn('G')}${fn('B')}</feComponentTransfer>`; };
      const TEX = {
        linen: `<feTurbulence type="fractalNoise" baseFrequency="1.3 .1" numOctaves="2" seed="2" result="a"/><feTurbulence type="fractalNoise" baseFrequency=".1 1.3" numOctaves="2" seed="5" result="b"/><feBlend in="a" in2="b" mode="multiply" result="n"/>${gray(0.085)}`,
        leather: light(0.5, 3, 1.1, 1.1, 4, 60, 0.32),
        crepe: `<feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="2" seed="3" result="n"/>${gray(0.1)}`,
        boucle: light(0.42, 4, 1.8, 1.15, 8, 52, 0.34),
        velvet: `<feTurbulence type="fractalNoise" baseFrequency=".05 .9" numOctaves="2" seed="6" result="n"/>${gray(0.07)}`,
        parch: `<feTurbulence type="fractalNoise" baseFrequency=".03 .18" numOctaves="3" seed="6" result="n"/>${gray(0.07)}`,
        brass: `<feTurbulence type="fractalNoise" baseFrequency=".9 .006" numOctaves="2" seed="4" result="n"/>${gray(0.14)}`,
        stone: light(0.05, 4, 1.4, 1.1, 11, 62, 0.4),
      };
      const mat = (C, kind) => memo(C, `m${kind}`, (id) => { C.defs.push(`<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">${TEX[kind]}<feBlend in="SourceGraphic" in2="t" mode="multiply" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>`); });

      /* ---- techniques: one placement of one asset on a surface (surface units) ---- */
      const deco = (C, A, x, y, s, o, kind) => {
        if (!A) return '';
        const t = T(A, x, y, s, o), pt = C.paint, g = (inner) => `<g transform="${t.t}">${inner}</g>`;
        const d = o.d || C.depth || 1.1;
        if (kind === 'deboss' || kind === 'carve' || kind === 'quilt') return `<g filter="url(#${relief(C, 'in', d, 0.55, 0.4)})">${g(body(A, pt))}</g>`;
        if (kind === 'emboss' || kind === 'relief') return `<g filter="url(#${relief(C, 'out', d, 0.45, 0.5)})">${g(body(A, pt))}</g>`;
        if (kind === 'foil') return `<g filter="url(#${relief(C, 'in', d * 0.6, 0.3, 0.25)})">${g(body(A, (f, r, n) => (n ? null : C.col === 'school' ? f : 'url(#smGold)')))}</g>`;
        if (kind === 'satin') return `<g filter="url(#${relief(C, 'out', 0.55, 0.3, 0.32)})">${g(body(A, (f, r, n) => { const c = pt(f, r, n); return c ? `url(#${satin(C, c, t.k * (C.sc || 1), (o.ang ?? 45) + (r > 0 ? 90 : 0))})` : null; }))}</g>`;
        if (kind === 'outline') return g(A.els.map((e) => { const c = pt(e.f, A.ink.indexOf(e.f), e.f === A.neg); return c ? `<${e.t}${e.g} fill="none" stroke="${sh(c, C.dark ? 0.12 : -0.05)}" stroke-width="1.3" stroke-dasharray="2.4 1.2" vector-effect="non-scaling-stroke"/>` : ''; }).join(''));
        if (kind === 'applique') return `<g filter="url(#${relief(C, 'out', 0.8, 0.25, 0.36)})">${g(A.els.map((e) => { const c = pt(e.f, A.ink.indexOf(e.f), e.f === A.neg); return c ? `<${e.t}${e.g} fill="${c}"/><${e.t}${e.g} fill="none" stroke="${sh(c, C.dark ? 0.3 : -0.3)}" stroke-width=".9" stroke-dasharray="1.6 1.3" vector-effect="non-scaling-stroke"/>` : ''; }).join(''))}</g>`;
        if (kind === 'jacquard') return `<g filter="url(#${relief(C, 'out', 0.45, 0.2, 0.25)})">${g(body(A, pt) + body(A, (f, r, n) => (n ? null : `url(#${twill(C, t.k * (C.sc || 1))})`)))}</g>`;
        if (kind === 'inlay') { // each colour layer becomes a veneer piece set into the base, with a fine groove
          const vc = (f, r) => (C.col === 'school' ? mix(f, '#6b4a2c', 0.3) : C.col === 'nasaq' ? null : r <= 0 ? C.inlay : sh(C.inlay, -0.12));
          const pieces = A.ink.map((c, r) => { const v = vc(c, r), sub = { ...A, els: A.els.filter((e) => e.f === c) };
            return v ? `<g filter="url(#${wood(C, v, o.gd || 'h', C.wfq || 1)})">${g(body(sub, () => '#fff'))}</g>` : `<g>${g(body(sub, () => 'url(#smBrass)'))}</g>`; }).join('');
          return pieces + g(A.els.map((e) => (e.f === A.neg ? '' : `<${e.t}${e.g} fill="none" stroke="#1d130c" stroke-opacity=".7" stroke-width=".7" vector-effect="non-scaling-stroke"/>`)).join(''));
        }
        return g(body(A, pt));
      };

      /* ---- a small orthographic camera: planar faces map exactly by an affine matrix ---- */
      const cam = (th, ph, CX, CY, s) => {
        const c = Math.cos(th), sn = Math.sin(th), cp = Math.cos(ph), sp = Math.sin(ph);
        const R = (x, y, z) => [x * c + z * sn, y, -x * sn + z * c];
        const P = (x, y, z) => { const [xr, , zr] = R(x, y, z); return [CX + s * xr, CY - s * (y * cp - zr * sp)]; };
        const depth = (x, y, z) => { const [, , zr] = R(x, y, z); return zr * cp + y * sp; };
        const M = (o, u, v, w, h) => { const O = P(...o), U = P(...u), V = P(...v); return `matrix(${f4((U[0] - O[0]) / w)} ${f4((U[1] - O[1]) / w)} ${f4((V[0] - O[0]) / h)} ${f4((V[1] - O[1]) / h)} ${f2(O[0])} ${f2(O[1])})`; };
        const vis = (n) => { const nzr = -n[0] * sn + n[2] * c; return n[1] * sp + nzr * cp > 1e-3; };
        return { P, M, depth, vis };
      };
      const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len3 = (a) => Math.hypot(...a);
      const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      // a box from 8 corners (f/b = front/back, t/b = top/bottom, l/r)
      const boxC = (q) => [['front', q.ftl, q.ftr, q.fbl], ['back', q.btr, q.btl, q.bbr], ['left', q.btl, q.ftl, q.bbl], ['right', q.ftr, q.btr, q.fbr], ['top', q.btl, q.btr, q.ftl], ['bottom', q.fbl, q.fbr, q.bbl]]
        .map(([nm, o, u, v]) => ({ nm, o, u, v, w: len3(sub3(u, o)), h: len3(sub3(v, o)), n: cross(sub3(v, o), sub3(u, o)) }));
      const box = (x0, x1, y0, y1, z0, z1) => boxC({ ftl: [x0, y1, z1], ftr: [x1, y1, z1], fbl: [x0, y0, z1], fbr: [x1, y0, z1], btl: [x0, y1, z0], btr: [x1, y1, z0], bbl: [x0, y0, z0], bbr: [x1, y0, z0] });
      const SHADE = { top: 0.1, front: 0, left: -0.2, right: -0.08, back: -0.28, bottom: -0.35 };
      const shadeRect = (w, h, v) => (v ? `<rect width="${f2(w)}" height="${f2(h)}" fill="${v > 0 ? '#fff' : '#000'}" opacity="${f2(Math.abs(v))}"/>` : '');

      /* ---- the room: warm plaster, a window's light, a stone plinth ---- */
      const COMMON = `<linearGradient id="smWallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
        <radialGradient id="smVig" cx=".5" cy=".42" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>
        <linearGradient id="smTopG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>
        <linearGradient id="smFrontG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
        <linearGradient id="smGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a5a2c"/><stop offset=".32" stop-color="#e8cc90"/><stop offset=".52" stop-color="#a8823f"/><stop offset=".78" stop-color="#f2dca6"/><stop offset="1" stop-color="#86652f"/></linearGradient>
        <linearGradient id="smBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d5228"/><stop offset=".45" stop-color="#d6b778"/><stop offset=".7" stop-color="#9c7a40"/><stop offset="1" stop-color="#e3c78c"/></linearGradient>
        <linearGradient id="smFaceL" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
        <filter id="smB14" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
        <filter id="smB9" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
        <filter id="smGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="21"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.25"/></filter>
        <filter id="smB7" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
        <filter id="smB3" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>
        <filter id="smB1" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.2"/></filter>
        <filter id="smPl" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".011 .018" numOctaves="4" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .23  0 0 0 0 .17  0 0 0 0 .11  0 0 0 -1.3 .74"/></filter>
        <filter id="smGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
      const room = (o) => { // the set extends well past the frame so any crop (studio, campaign panel) stays filled
        const fy = o.fy, wall = o.wall, X0 = -600, W = 2000, B = 1400;
        const shp = (o.shafts ?? [[470, 34, 556, 10, 566, 170, 480, 196], [574, 4, 660, -20, 672, 140, 586, 166], [470, 214, 556, 190, 566, 300, 480, 326]]).map((p) => `<polygon points="${p.join(' ')}"/>`).join('');
        return `<rect x="${X0}" y="-800" width="${W}" height="${fy + 800}" fill="${wall}"/><rect x="${X0}" y="-800" width="${W}" height="${fy + 800}" opacity=".16" filter="url(#smPl)"/><rect width="800" height="${fy}" fill="url(#smWallG)"/>
          ${o.arch ? `<path d="M${o.arch[0]} ${fy}V${o.arch[1] + o.arch[2]}A${o.arch[2]} ${o.arch[2]} 0 0 1 ${o.arch[0] + 2 * o.arch[2]} ${o.arch[1] + o.arch[2]}V${fy}Z" fill="#fff" opacity=".1"/><path d="M${o.arch[0] + 2 * o.arch[2]} ${o.arch[1] + o.arch[2]}V${fy}" stroke="#000" stroke-opacity=".09" stroke-width="14" filter="url(#smB7)"/><path d="M${o.arch[0]} ${o.arch[1] + o.arch[2]}V${fy}" stroke="#fff" stroke-opacity=".12" stroke-width="6" filter="url(#smB3)"/>` : ''}
          <g fill="#FFF3DC" opacity="${o.sun ?? 0.24}" filter="url(#smB9)">${shp}</g>
          ${o.plinth ? `<rect x="${X0}" y="${fy}" width="${W}" height="${o.plinth - fy}" fill="${o.floor}"/><rect x="${X0}" y="${fy}" width="${W}" height="${o.plinth - fy}" fill="url(#smTopG)"/>
            <rect x="${X0}" y="${o.plinth}" width="${W}" height="${B - o.plinth}" fill="${o.floor}"/><rect x="${X0}" y="${o.plinth}" width="${W}" height="${B - o.plinth}" fill="url(#smFrontG)"/><rect x="${X0}" y="${o.plinth}" width="${W}" height="1.5" fill="#fff" opacity=".35"/>` :
            `<rect x="${X0}" y="${fy}" width="${W}" height="${B - fy}" fill="${o.floor}"/><rect x="${X0}" y="${fy}" width="${W}" height="${B - fy}" fill="url(#smTopG)"/>`}`;
      };
      const stoneBlock = (C, cm, x0, x1, y1, z0, z1, col) => box(x0, x1, 0, y1, z0, z1).filter((f) => cm.vis(f.n)).map((f) =>
        `<g transform="${cm.M(f.o, f.u, f.v, f.w, f.h)}"><g filter="url(#${mat(C, 'stone')})"><rect width="${f2(f.w)}" height="${f2(f.h)}" fill="${col}"/></g>${shadeRect(f.w, f.h, SHADE[f.nm] * 1.2)}</g>`).join('');

      /* ---- options per template ---- */
      const PRODS = [['book', 'غلاف كتاب'], ['abaya', 'عباية'], ['cushion', 'وسادة'], ['chair', 'كرسي'], ['lamp', 'أبجورة']];
      const RUL = { book: '24 سم', abaya: 'المقاس M', cushion: '50 سم', chair: '76 سم', lamp: '46 سم' };
      const OPT = {
        book: { mat: [['linen', 'كتان عاجي', '#E4D9C3'], ['oxblood', 'جلد عنابي', '#5A2420'], ['char', 'جلد فحمي', '#2B2826']],
          tech: [['deboss', 'حفر غائر'], ['emboss', 'بروز'], ['foil', 'رقائق ذهبية']], pos: [['center', 'ختم مركزي'], ['spine', 'إيقاع الكعب'], ['corner', 'ركن نازف']] },
        abaya: { mat: [['crepe', 'كريب أسود', '#161616'], ['navy', 'كريب كحلي', '#171C28'], ['sand', 'حرير رملي', '#C6AF8E']],
          tech: [['satin', 'تطريز سادة'], ['outline', 'غرزة الحد'], ['applique', 'قص وتركيب']], pos: [['edges', 'حواف الفتحة'], ['cuffs', 'الأكمام'], ['hem', 'صعود من الذيل']] },
        cushion: { mat: [['boucle', 'بوكليه عاجي', '#E8E1D2'], ['flax', 'كتان رملي', '#CBB896'], ['velvet', 'مخمل فحمي', '#302D2B']],
          tech: [['emboss', 'بروز ملمسي'], ['satin', 'تطريز'], ['jacquard', 'نسيج جاكار']], pos: [['center', 'مركزي'], ['offset', 'غير متماثل'], ['diag', 'قطري']] },
        chair: { mat: [['walnut', 'جوز وكتان', '#6A4530', '#E5DCCA', 'linen', '#D9BD8E'], ['oak', 'بلوط ورمل', '#B48D5F', '#CDBB9B', 'linen', '#5B3B27'], ['ebony', 'جوز داكن وجلد', '#3A291F', '#2E2B29', 'leather', '#C9A770']],
          tech: [['inlay', 'تطعيم وتبطين'], ['carve', 'حفر وتطريز'], ['inlayonly', 'تطعيم فقط']], pos: [['both', 'المسند والذراعان'], ['back', 'المسند'], ['arms', 'الذراعان']] },
        lamp: { mat: [['brass', 'نحاس مثقب', '#7E5E33'], ['parch', 'رق دافئ', '#E7CE9C'], ['linen', 'كتان', '#E2D6BF']],
          tech: [['pierce', 'تفريغ'], ['litho', 'نقش ضوئي'], ['relief', 'بروز']], pos: [['mid', 'حلقة وسطى'], ['rise', 'تدرج صاعد'], ['spiral', 'حلزوني']] },
      };
      const COLS = [['tone', 'لون على لون'], ['school', 'ألوان المدرسة'], ['nasaq', 'هوية نَسَق']];
      const PRES = [[1, 'خفيف'], [2, 'متوازن'], [3, 'بارز']];
      const PRESET = { sadu: {
        book: [{ nm: 'الختم الغائر', a1: 'المعين الأكبر بحلقاته', a2: 'سن متساوي الساقين', mat: 'linen', tech: 'deboss', pos: 'center', size: 100, dens: 3, col: 'tone', pres: 2 },
          { nm: 'إيقاع الكعب', a1: 'الساعة الرملية', a2: 'سن متساوي الساقين', mat: 'oxblood', tech: 'foil', pos: 'spine', size: 100, dens: 3, col: 'nasaq', pres: 2 },
          { nm: 'الركن النازف', a1: 'معين العويرجان المتحد المركز', a2: 'مثلث الهرم', mat: 'char', tech: 'emboss', pos: 'corner', size: 100, dens: 2, col: 'tone', pres: 2 }],
        abaya: [{ nm: 'سنون الفتحة', a1: 'سن متساوي الساقين', a2: 'الساعة الرملية', mat: 'crepe', tech: 'satin', pos: 'edges', size: 100, dens: 3, col: 'tone', pres: 2 },
          { nm: 'ساعات الأكمام', a1: 'الساعة الرملية', a2: 'سن متساوي الساقين', mat: 'navy', tech: 'satin', pos: 'cuffs', size: 100, dens: 3, col: 'school', pres: 2 },
          { nm: 'صعود الأهرام', a1: 'هرم الست (3-2-1)', a2: 'مثلث الهرم', mat: 'sand', tech: 'applique', pos: 'hem', size: 100, dens: 3, col: 'tone', pres: 2 }],
        cushion: [{ nm: 'الختم البارز', a1: 'معين العويرجان المتحد المركز', a2: 'سن متساوي الساقين', mat: 'boucle', tech: 'emboss', pos: 'center', size: 100, dens: 3, col: 'tone', pres: 2 },
          { nm: 'المعين المنزاح', a1: 'المعين الأكبر بحلقاته', a2: 'الساعة الرملية', mat: 'flax', tech: 'satin', pos: 'offset', size: 100, dens: 3, col: 'nasaq', pres: 2 },
          { nm: 'قطرية السلسلة', a1: 'معين السلسلة بحلقاته', a2: 'سن متساوي الساقين', mat: 'velvet', tech: 'jacquard', pos: 'diag', size: 100, dens: 3, col: 'nasaq', pres: 2 }],
        chair: [{ nm: 'تطعيم الساعات', a1: 'معين السلسلة بحلقاته', a2: 'الساعة الرملية', mat: 'walnut', tech: 'inlay', pos: 'both', size: 100, dens: 3, col: 'tone', pres: 2 },
          { nm: 'مسند الشيفرون', a1: 'ذراع الشيفرون بالأسنان', a2: 'سن متساوي الساقين', mat: 'oak', tech: 'carve', pos: 'both', size: 100, dens: 3, col: 'tone', pres: 2, pair: true },
          { nm: 'ذراعان من السنون', a1: 'المعين الأكبر بحلقاته', a2: 'سن متساوي الساقين', mat: 'ebony', tech: 'inlayonly', pos: 'arms', size: 100, dens: 4, col: 'tone', pres: 2 }],
        lamp: [{ nm: 'هرم الضوء', a1: 'هرم الست (3-2-1)', a2: 'مثلث الهرم', mat: 'brass', tech: 'pierce', pos: 'mid', size: 100, dens: 3, col: 'tone', pres: 2 },
          { nm: 'معين النور', a1: 'معين العويرجان المتحد المركز', a2: 'سن متساوي الساقين', mat: 'parch', tech: 'litho', pos: 'rise', size: 100, dens: 3, col: 'tone', pres: 2 },
          { nm: 'حلزون الساعات', a1: 'الساعة الرملية', a2: 'مثلث الهرم', mat: 'linen', tech: 'pierce', pos: 'spiral', size: 100, dens: 3, col: 'school', pres: 2 }],
      } };
      // other schools: the same template recipes with assets chosen by rule (hero = largest composite/unique, rhythm = smallest with most copies); flagged as not yet curated
      const autoPresets = (assets, prod) => {
        const ok = assets.filter((a) => a.t !== 'أرضية'), area = (a) => { const p = parse(a); return p.bb[2] * p.bb[3]; };
        const hero = ok.slice().sort((a, b) => area(b) - area(a))[0], rhy = ok.filter((a) => a !== hero).sort((a, b) => b.c / (area(b) + 1) - a.c / (area(a) + 1))[0] || hero;
        return PRESET.sadu[prod].map((p) => ({ ...p, a1: hero && hero.n, a2: rhy && rhy.n, auto: true }));
      };
      const presets = (k, assets, prod) => (PRESET[k] && PRESET[k][prod]) || autoPresets(assets, prod);
      const pick = (prod, key, v) => OPT[prod][key].find((x) => x[0] === v) || OPT[prod][key][0];

      /* =============== 1 · book cover =============== */
      const book = (S, C) => {
        const m = pick('book', 'mat', S.mat), base = m[2], W = 170, H = 244, D3 = 30, sz = S.size / 100, pr = S.pres, tk = S.tech;
        C.base = base; C.dark = lum(base) < 95; C.paint = painter(S.col, base, pr); C.depth = 1.6;
        const cm = cam(0.42, 0.17, 392, 236, 1.32);
        const F = cm.M([-W / 2, H / 2, D3 / 2], [W / 2, H / 2, D3 / 2], [-W / 2, -H / 2, D3 / 2], W, H);
        const Sp = cm.M([-W / 2, H / 2, -D3 / 2], [-W / 2, H / 2, D3 / 2], [-W / 2, -H / 2, -D3 / 2], D3, H);
        const Tp = cm.M([-W / 2, H / 2, -D3 / 2], [W / 2, H / 2, -D3 / 2], [-W / 2, H / 2, D3 / 2], W, D3);
        const mt = mat(C, S.mat === 'linen' ? 'linen' : 'leather');
        let d = '';
        if (S.pos === 'center') {
          d += deco(C, S.A1, W / 2 + 6, H * 0.42, W * 0.5 * sz, {}, tk);
          const n = Math.min(S.dens, 5); if (pr >= 2) for (let i = 0; i < n; i++) d += deco(C, S.A2, W / 2 + 6 + (i - (n - 1) / 2) * 13, H * 0.8, 10 * sz, {}, tk);
          if (pr >= 3) d += deco(C, S.A2, W / 2 + 6, H * 0.1, 10 * sz, { fy: -1 }, tk);
        } else if (S.pos === 'spine') {
          const n = 3 + S.dens * 2, y0 = 26, y1 = H - 26, st = (y1 - y0) / (n - 1), s = Math.min(26, st * 0.8) * sz;
          for (let i = 0; i < n; i++) d += deco(C, S.A1, 34, y0 + i * st, s, {}, tk);
          if (pr >= 2) for (let i = 0; i < n - 1; i++) d += deco(C, S.A2, 34, y0 + (i + 0.5) * st, s * 0.36, {}, tk);
          if (pr >= 3) for (let i = 0; i < n; i++) d += deco(C, S.A1, W - 24, y0 + i * st, s * 0.55, {}, tk);
        } else {
          d += deco(C, S.A1, W - 16, H - 34, W * 1.05 * sz, {}, tk);
          if (pr >= 2) for (let i = 0; i < S.dens; i++) d += deco(C, S.A2, 30, 30 + i * 15, 10 * sz, {}, tk);
          if (pr >= 3) d += deco(C, S.A1, 30, H - 30, 22 * sz, {}, tk);
        }
        const ft = cm.P(-W / 2, -H / 2, D3 / 2), fr = cm.P(W / 2, -H / 2, D3 / 2), br = cm.P(W / 2, -H / 2, -D3 / 2), bl = cm.P(-W / 2, -H / 2, -D3 / 2);
        const cmS = cam(0.42, 0.17, 170, 400, 1.1);
        C.defs.push(`<clipPath id="smCF"><rect width="${W}" height="${H}"/></clipPath>`);
        return room({ wall: '#D5C2A5', fy: 372, floor: '#CDBB9F', plinth: 492 }) +
          `<g opacity=".9">${stoneBlock(C, cmS, -40, 40, 92, -40, 40, '#D9CCB4')}</g>
          <polygon points="${[ft, fr, [fr[0] - 40, fr[1] - 4], [bl[0] - 150, bl[1] - 12]].map((p) => p.join(',')).join(' ')}" fill="#2b2016" opacity=".38" filter="url(#smB7)"/>
          <polygon points="${[ft, fr, br, bl].map((p) => p.join(',')).join(' ')}" fill="#1a120b" opacity=".55" filter="url(#smB1)"/>
          <g transform="${Sp}"><g filter="url(#${mt})"><rect width="${D3}" height="${H}" fill="${base}"/>${pr >= 2 ? deco(C, S.A2, D3 / 2, H * 0.5, 9 * sz, { r: 90 }, tk) : ''}
            <rect y="22" width="${D3}" height=".8" fill="${S.col === 'nasaq' || tk === 'foil' ? '#c9a96a' : sh(base, C.dark ? 0.18 : -0.2)}"/><rect y="${H - 22}" width="${D3}" height=".8" fill="${S.col === 'nasaq' || tk === 'foil' ? '#c9a96a' : sh(base, C.dark ? 0.18 : -0.2)}"/></g>
            <rect width="${D3}" height="${H}" fill="#000" opacity=".3"/><rect width="${D3}" height="${H}" fill="url(#smFaceL)" opacity=".6"/></g>
          <g transform="${Tp}"><rect width="${W}" height="${D3}" fill="#EEE6D4"/><g stroke="#cfc2a6" stroke-width=".35">${Array.from({ length: 9 }, (_, i) => `<line x1="3" x2="${W - 3}" y1="${f2(4 + i * 2.7)}" y2="${f2(4 + i * 2.7)}"/>`).join('')}</g>
            <rect width="${W}" height="3" fill="${base}"/><rect y="${D3 - 3}" width="${W}" height="3" fill="${base}"/><rect width="3" height="${D3}" fill="${base}"/><rect width="${W}" height="${D3}" fill="#fff" opacity=".1"/></g>
          <g transform="${F}"><g clip-path="url(#smCF)"><g filter="url(#${mt})"><rect width="${W}" height="${H}" fill="${base}"/>${d}</g>
            <rect x="10.5" width="1.4" height="${H}" fill="#000" opacity=".22"/><rect x="11.9" width="1" height="${H}" fill="#fff" opacity=".18"/>
            <rect width="${W}" height="${H}" fill="url(#smFaceL)"/></g><rect width="${W}" height="${H}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".6"/></g>
          <rect width="800" height="560" fill="url(#smVig)"/>`;
      };

      /* =============== 2 · abaya =============== */
      const abaya = (S, C) => {
        const m = pick('abaya', 'mat', S.mat), base = m[2], sz = S.size / 100, pr = S.pres, tk = S.tech;
        C.base = base; C.dark = lum(base) < 95; C.paint = painter(S.col, base, pr); C.depth = 0.9;
        const k = C.tall || 1, Y = (y) => (y <= 150 ? y : 150 + (y - 150) * k), Yi = (y) => (y <= 150 ? y : 150 + (y - 150) / k);
        const YD = (d) => (k === 1 ? d : d.replace(/(-?\d+\.?\d*)([ ,])(-?\d+\.?\d*)/g, (q, x, sp, y) => `${x}${sp}${f2(Y(+y))}`)), YP = (t) => t.replace(/ d="([^"]+)"/g, (m, d) => ` d="${YD(d)}"`);
        // silhouette: a flowing A-line body, sleeves hanging over it; decoration zones follow the cut (front opening, cuffs, hem)
        const bodyP = ('M372 96Q336 102 306 114L300 172C292 300 268 430 236 541Q400 558 564 541C532 430 508 300 500 172L494 114Q464 102 428 96Q400 108 372 96Z');
        const slv = (m) => { const X = (x) => (m ? 800 - x : x); return (`M${X(306)} 114C${X(280)} 122 ${X(262)} 150 ${X(254)} 200C${X(244)} 266 ${X(230)} 336 ${X(214)} 408Q${X(256)} 424 ${X(304)} 416C${X(308)} 360 ${X(311)} 300 ${X(314)} 240C${X(316)} 196 ${X(316)} 150 ${X(306)} 114Z`); };
        const open = ('M378 98C384 130 390 160 392 188L386 545L414 545L408 188C410 160 416 130 422 98Q400 108 378 98Z');
        const ex0 = (y) => (y < 188 ? 378 + (392 - 378) * Math.sqrt(Math.max(0, y - 98) / 90) : 392 - (6 * (y - 188)) / 357);
        const sideX = (y) => 300 - ((Yi(y) - 172) / 369) ** 1.25 * 64, ex = (y) => ex0(Yi(y));
        let dB = '', dL = '', dR = '';
        const edges = (maxH, s0, n) => { let y = Y(530), i = 0, o = '';
          while (i < n && y > Y(530) - maxH * k) { const s = s0 * (1 - 0.5 * (i / Math.max(1, n - 1))), x = ex(y) - s * 0.55 - 5;
            o += deco(C, S.A1, x, y, s, { ang: 30 }, tk) + deco(C, S.A1, 800 - x, y, s, { fx: -1, ang: -30 }, tk); y -= s * 1.2 + i * 1.5; i++; }
          return o; };
        const cuff = (asset, n, s, rows, side) => { let o = ''; const a = Math.atan2(8, 90), deg = (a * 180) / Math.PI;
          for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const t = (i + 0.5 + (r % 2) * 0.5) / (n + (r % 2) * 0.5), off = 13 + r * s * 1.3, ss = s * (1 - r * 0.2);
            const x = 214 + 90 * t + Math.sin(a) * off + r * 2.4, y = Y(408 + 8 * t) - Math.cos(a) * off;
            o += side ? deco(C, asset, 800 - x, y, ss, { r: -deg, fx: -1 }, tk) : deco(C, asset, x, y, ss, { r: deg }, tk); }
          return o; };
        if (S.pos === 'edges') { dB += edges([0, 160, 280, 430][pr], 16 * sz, 6 + S.dens * 3); if (pr >= 2) { const n = 2 + Math.ceil(S.dens / 2); dL += cuff(S.A2, n, 12 * sz, pr >= 3 ? 2 : 1, 0); dR += cuff(S.A2, n, 12 * sz, pr >= 3 ? 2 : 1, 1); } if (pr >= 3) dB += deco(C, S.A2, 400, 132, 10 * sz, {}, tk); }
        else if (S.pos === 'cuffs') { dL += cuff(S.A1, 2 + S.dens, 13 * sz, pr + 1, 0); dR += cuff(S.A1, 2 + S.dens, 13 * sz, pr + 1, 1); if (pr >= 2) dB += deco(C, S.A2, ex(Y(524)) - 12, Y(524), 12 * sz, {}, tk) + deco(C, S.A2, 800 - ex(Y(524)) + 12, Y(524), 12 * sz, { fx: -1 }, tk); }
        else { const rows = 1 + pr, per = 2 + S.dens;
          for (let r = 0; r < rows; r++) { const y = Y(516) - r * 34 * sz, s = 20 * sz * (1 - r * 0.18), n = Math.max(1, per - r);
            for (let i = 0; i < n; i++) { const t = (i + 0.5 + (r % 2) * 0.5) / (n + 0.5), xl = sideX(y) + 14, xr = ex(y) - 14, x = xl + (xr - xl) * t;
              dB += deco(C, S.A1, x, y, s, {}, tk) + deco(C, S.A1, 800 - x, y, s, { fx: -1 }, tk); } } }
        const fold = (xs, y0, y1, k) => xs.map((x, i) => `<path d="M${x} ${y0}C${x - 4} ${y0 + (y1 - y0) * 0.4} ${x + k * (i - 1.5) * 4} ${y0 + (y1 - y0) * 0.75} ${x + k * (i - 1.5) * 9} ${y1}" stroke="${i % 2 ? '#fff' : '#000'}" stroke-opacity="${i % 2 ? (C.dark ? 0.07 : 0.16) : C.dark ? 0.3 : 0.16}" stroke-width="${i % 2 ? 7 : 14}" fill="none" filter="url(#smB7)"/>`).join('');
        const sheen = C.dark ? `<linearGradient id="smSheen" x1="0" y1="0" x2="1" y2="0"><stop offset=".1" stop-color="#fff" stop-opacity="0"/><stop offset=".33" stop-color="#fff" stop-opacity=".08"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity=".05"/><stop offset=".9" stop-color="#fff" stop-opacity="0"/></linearGradient>`
          : `<linearGradient id="smSheen" x1="0" y1="0" x2="1" y2="0"><stop offset=".1" stop-color="#000" stop-opacity=".12"/><stop offset=".35" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#000" stop-opacity=".05"/><stop offset=".66" stop-color="#fff" stop-opacity=".12"/><stop offset=".92" stop-color="#000" stop-opacity=".16"/></linearGradient>`;
        C.defs.push(sheen + `<clipPath id="smAb"><path d="${YD(bodyP)}"/></clipPath><clipPath id="smSl"><path d="${YD(slv(0))}"/></clipPath><clipPath id="smSr"><path d="${YD(slv(1))}"/></clipPath>
          <filter id="smDrape" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".02 .006" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>`);
        const mt = mat(C, S.mat === 'sand' ? 'velvet' : 'crepe'), inner = sh(base, C.dark ? -0.4 : -0.22), edge = sh(base, C.dark ? 0.14 : -0.3);
        const sleeve = (m) => `<path d="${slv(m)}" fill="#000" opacity=".3" transform="translate(${m ? 6 : -6} 6)" filter="url(#smB3)"/>
          <g clip-path="url(#${m ? 'smSr' : 'smSl'})"><g filter="url(#${mt})"><path d="${slv(m)}" fill="${sh(base, C.dark ? 0.02 : -0.04)}"/><g filter="url(#smDrape)">@@${m ? 'R' : 'L'}@@</g></g>
            ${fold(m ? [520, 534, 548, 562] : [280, 266, 252, 238], 150, 420, m ? 1 : -1)}<path d="${slv(m)}" fill="url(#smSheen)"/></g>
          <path d="${slv(m)}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.2"/>`;
        return room({ wall: '#D3BFA1', fy: Y(526), floor: '#BFA987', arch: [250, 40, 150], sun: 0.18, shafts: [[540, 40, 620, 20, 632, 200, 552, 222], [640, 14, 720, -6, 734, 176, 652, 196]] }) + YP(
          `<ellipse cx="400" cy="${Y(550)}" rx="200" ry="11" fill="#000" opacity=".32" filter="url(#smB7)"/>
          <rect x="396" y="18" width="8" height="26" fill="#5B4636"/><ellipse cx="400" cy="20" rx="13" ry="7" fill="#6D5442"/><ellipse cx="398" cy="18" rx="6" ry="3" fill="#fff" opacity=".2"/>
          <path d="M378 44h44l6 58h-56z" fill="#E3D8C4"/><path d="M378 44h44l6 58h-56z" fill="url(#smFaceL)"/><path d="M378 44h44v6h-44z" fill="#000" opacity=".12"/>
          <path d="${bodyP}" fill="#000" opacity=".26" transform="translate(-10 8)" filter="url(#smB7)"/>
          <g clip-path="url(#smAb)"><g filter="url(#${mt})"><path d="${bodyP}" fill="${base}"/><path d="${open}" fill="${inner}"/><path d="M378 98C384 130 390 160 392 188L386 545L366 545L373 188C371 158 366 128 360 101Z M422 98C416 130 410 160 408 188L414 545L434 545L427 188C429 158 434 128 440 101Z" fill="${sh(base, C.dark ? 0.035 : -0.04)}"/><g filter="url(#smDrape)">@@B@@</g></g><path d="M366 545L373 188C371 158 366 128 360 101M434 545L427 188C429 158 434 128 440 101" stroke="#000" stroke-opacity=".3" stroke-width="1.2" fill="none"/><path d="M360 101Q400 114 440 101" stroke="${sh(base, C.dark ? 0.1 : -0.2)}" stroke-width="2" fill="none"/>
            ${fold([326, 344, 362, 438, 456, 474], 170, 545, 1)}<path d="${bodyP}" fill="url(#smSheen)"/>
            <path d="M378 98C384 130 390 160 392 188L386 545M422 98C416 130 410 160 408 188L414 545" stroke="${edge}" stroke-width="1" fill="none"/>
            <path d="M378 98C384 130 390 160 392 188L386 545" stroke="#000" stroke-opacity=".4" stroke-width="3" fill="none" transform="translate(3 0)" filter="url(#smB1)"/>
            <path d="M300 262Q400 274 500 262L500 278Q400 290 300 278Z" fill="${sh(base, C.dark ? 0.06 : -0.06)}"/><path d="M300 262Q400 274 500 262" stroke="#fff" stroke-opacity=".1" fill="none"/><path d="M300 278Q400 290 500 278" stroke="#000" stroke-opacity=".35" fill="none"/>
            <path d="M392 276L382 372L391 375L400 282Z M404 276L416 362L407 367L398 282Z" fill="${sh(base, C.dark ? 0.05 : -0.08)}"/></g>
          ${sleeve(0)}${sleeve(1)}
          ${k === 1 ? '<rect width="800" height="560" fill="url(#smVig)"/>' : ''}`).replace('@@B@@', dB).replace('@@L@@', dL).replace('@@R@@', dR);
      };

      /* =============== 3 · cushion =============== */
      const cushion = (S, C) => {
        const m = pick('cushion', 'mat', S.mat), base = m[2], sz = S.size / 100, pr = S.pres, tk = S.tech, N = 300;
        C.base = base; C.dark = lum(base) < 95; C.paint = painter(S.col, base, pr); C.depth = 2.4;
        const tl = [256, 112], tr = [538, 94], bl = [272, 398], M = `matrix(${f4((tr[0] - tl[0]) / N)} ${f4((tr[1] - tl[1]) / N)} ${f4((bl[0] - tl[0]) / N)} ${f4((bl[1] - tl[1]) / N)} ${tl[0]} ${tl[1]})`;
        const shape = 'M22 6Q150 -4 278 6Q296 8 297 26Q306 150 296 276Q294 295 276 296Q150 306 24 296Q5 294 4 276Q-6 150 4 24Q6 7 22 6Z';
        let d = ''; const t2 = tk === 'emboss' ? 'satin' : tk;
        if (S.pos === 'center') {
          d += deco(C, S.A1, 150, 150, 150 * sz, {}, tk);
          if (pr >= 2) { const n = 3 + S.dens * 2; for (let i = 0; i < n; i++) d += deco(C, S.A2, 252, 50 + (200 * i) / (n - 1), 11 * sz, {}, t2); }
          if (pr >= 3) for (let i = 0; i < 3 + S.dens * 2; i++) d += deco(C, S.A2, 48, 50 + (200 * i) / (2 + S.dens * 2), 11 * sz, { fx: -1 }, t2);
        } else if (S.pos === 'offset') {
          d += deco(C, S.A1, 92, 178, 172 * sz, {}, tk);
          if (pr >= 2) for (let i = 0; i < S.dens; i++) d += deco(C, S.A2, 236, 64 + i * 26, 15 * sz, {}, t2);
          if (pr >= 3) d += deco(C, S.A2, 236, 250, 22 * sz, {}, t2);
        } else {
          const n = 1 + S.dens; for (let i = 0; i < n; i++) { const t = n === 1 ? 0.5 : i / (n - 1); d += deco(C, S.A1, 62 + 176 * t, 238 - 176 * t, (78 - 26 * t) * sz, {}, tk); }
          if (pr >= 2) { d += deco(C, S.A2, 236, 236, 14 * sz, {}, t2); d += deco(C, S.A2, 64, 64, 14 * sz, {}, t2); }
          if (pr >= 3) { d += deco(C, S.A2, 214, 258, 10 * sz, {}, t2); d += deco(C, S.A2, 258, 214, 10 * sz, {}, t2); }
        }
        const pipe = S.mat === 'velvet' ? '#1b1918' : sh(base, -0.42);
        C.defs.push(`<clipPath id="smCu"><path d="${shape}"/></clipPath><radialGradient id="smPuff" cx=".42" cy=".36" r=".72"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".45" stop-color="#fff" stop-opacity=".04"/><stop offset=".78" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".46"/></radialGradient>
          <filter id="smPuffD" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".007" numOctaves="2" seed="12"/><feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>`);
        const sofa = '#D7CFC1', mt = mat(C, S.mat === 'velvet' ? 'velvet' : S.mat === 'flax' ? 'linen' : 'boucle');
        return room({ wall: '#C9B597', fy: 80, floor: '#C9B597', sun: 0.14, shafts: [] }) +
          `<g filter="url(#${mat(C, 'linen')})"><path d="M-20 70Q400 54 820 70V392H-20Z" fill="${sofa}"/><path d="M-20 392H820V560H-20Z" fill="${sh(sofa, -0.04)}"/></g>
          <path d="M-20 70Q400 54 820 70" stroke="#fff" stroke-opacity=".3" stroke-width="10" fill="none" filter="url(#smB3)"/><rect x="-20" y="70" width="840" height="60" fill="#fff" opacity=".06"/><path d="M398 60V392" stroke="#000" stroke-opacity=".12" stroke-width="3" filter="url(#smB1)"/><rect x="-20" y="330" width="840" height="64" fill="url(#smWallG)" opacity=".8"/>
          <path d="M-20 392H820" stroke="#000" stroke-opacity=".22" stroke-width="6" filter="url(#smB3)"/><path d="M-20 440H820V560H-20Z" fill="#000" opacity=".1"/><path d="M-20 440Q400 430 820 440" stroke="#fff" stroke-opacity=".25" stroke-width="2" fill="none"/>
          <g transform="${M}"><path d="${shape}" fill="#000" opacity=".34" transform="translate(-14 16)" filter="url(#smB7)"/>
            <g filter="url(#smPuffD)"><g clip-path="url(#smCu)"><g filter="url(#${mt})"><rect width="${N}" height="${N}" fill="${base}"/>${d}</g><rect width="${N}" height="${N}" fill="url(#smPuff)"/>
              <path d="${shape}" fill="none" stroke="#000" stroke-opacity=".07" stroke-width="40" filter="url(#smB14)"/></g>
            <path d="${shape}" fill="none" stroke="${pipe}" stroke-width="4.2"/><path d="${shape}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.2" transform="translate(.8 -.8)"/></g></g>
          <rect width="800" height="560" fill="url(#smVig)"/>`;
      };

      /* =============== 4 · chair =============== */
      const chair = (S, C) => {
        const m = pick('chair', 'mat', S.mat), wd = m[2], up = m[3], sz = S.size / 100, pr = S.pres, tk = S.tech;
        const cm = cam(0.5, 0.2, 414, 470, 3.25);
        C.inlay = m[5]; C.wfq = 1; C.col = S.col;
        const wPaint = painter(S.col === 'school' ? 'school' : 'tone', wd, pr), uPaint = painter(S.col, up, pr);
        const upMat = mat(C, m[4]);
        const back = (() => { const n = [0, 0.214, 0.977], f = (x, y, z) => [x, y, z], bk = (p) => [p[0], p[1] - 13 * n[1], p[2] - 13 * n[2]];
          const q = { ftl: f(-29, 86, -31), ftr: f(29, 86, -31), fbl: f(-29, 45, -22), fbr: f(29, 45, -22) }; return boxC({ ...q, btl: bk(q.ftl), btr: bk(q.ftr), bbl: bk(q.fbl), bbr: bk(q.fbr) }); })();
        const parts = [
          { id: 'postR', k: 'w', f: box(32.5, 37, 0, 85, -46, -41.5) }, { id: 'legRF', k: 'w', f: box(32.5, 37, 0, 58, 34, 38.5) }, { id: 'railRs', k: 'w', f: box(33, 36.5, 14, 19, -41.5, 34) }, { id: 'armR', k: 'w', f: box(31.5, 38, 58, 62, -47, 41) },
          { id: 'topRail', k: 'w', f: box(-33, 33, 79, 85, -46, -41.5) },
          { id: 'back', k: 'u', f: back }, { id: 'seat', k: 'u', f: box(-32, 32, 30, 45, -31, 37) }, { id: 'railF', k: 'w', f: box(-32.5, 32.5, 23, 30, 34, 38) },
          { id: 'postL', k: 'w', f: box(-37, -32.5, 0, 85, -46, -41.5) }, { id: 'railLs', k: 'w', f: box(-36.5, -33, 14, 19, -41.5, 34) }, { id: 'legLF', k: 'w', f: box(-37, -32.5, 0, 58, 34, 38.5) }, { id: 'armL', k: 'w', f: box(-38, -31.5, 58, 62, -47, 41) },
        ];
        const ctr = (fs) => { const c = [0, 0, 0]; fs.forEach((f) => { c[0] += f.o[0]; c[1] += f.o[1]; c[2] += f.o[2]; }); return cm.depth(c[0] / fs.length, c[1] / fs.length, c[2] / fs.length); };
        parts.forEach((p) => { p.dp = ctr(p.f); }); parts.sort((a, b) => a.dp - b.dp);
        const wantW = S.pos !== 'back' && tk !== 'none', wantU = S.pos !== 'arms' && tk !== 'inlayonly';
        const wTech = tk === 'carve' ? 'carve' : 'inlay', uTech = tk === 'carve' ? 'satin' : 'quilt';
        const decoOn = (p, f) => {
          let out = '';
          if (wantW && (p.id === 'armL' || p.id === 'armR') && f.nm === 'top') { C.paint = wPaint; C.depth = 0.35; const n = 3 + S.dens * 2;
            for (let i = 0; i < n; i++) out += deco(C, S.A2, f.w / 2, 10 + ((f.h - 20) * i) / (n - 1), 4.4 * sz, { r: 90, gd: 'v' }, wTech); }
          if (wantW && p.id === 'railF' && f.nm === 'front' && pr >= 2) { C.paint = wPaint; C.depth = 0.35; const n = 5 + S.dens * 2;
            for (let i = 0; i < n; i++) out += deco(C, S.A2, 5 + ((f.w - 10) * i) / (n - 1), f.h / 2, 4.4 * sz, { fx: i % 2 ? -1 : 1 }, wTech); }
          if (wantW && p.id === 'legLF' && f.nm === 'front' && pr >= 3) { C.paint = wPaint; C.depth = 0.35; for (let i = 0; i < 4; i++) out += deco(C, S.A2, f.w / 2, 8 + i * 6, 3.4 * sz, {}, wTech); }
          if (wantU && p.id === 'back' && f.nm === 'front') { C.paint = uPaint; C.depth = 0.5;
            if (S.pair) { const s = 17 * sz; out += deco(C, S.A1, f.w / 2 - s * 0.34, f.h * 0.46, s, {}, uTech) + deco(C, S.A1, f.w / 2 + s * 0.34, f.h * 0.46, s, { fx: -1 }, uTech); }
            else out += deco(C, S.A1, f.w / 2, f.h * 0.46, 23 * sz, {}, uTech);
            if (pr >= 2) { const n = 3 + S.dens * 2; for (let i = 0; i < n; i++) out += deco(C, S.A2, 6 + ((f.w - 12) * i) / (n - 1), 5, 2.6 * sz, { fy: -1 }, uTech); }
            if (pr >= 3) { out += deco(C, S.A1, f.w * 0.16, f.h * 0.46, 9 * sz, {}, uTech) + deco(C, S.A1, f.w * 0.84, f.h * 0.46, 9 * sz, {}, uTech); } }
          if (wantU && p.id === 'seat' && f.nm === 'front' && pr >= 3) { C.paint = uPaint; C.depth = 0.5; const n = 4 + S.dens; for (let i = 0; i < n; i++) out += deco(C, S.A2, 6 + ((f.w - 12) * i) / (n - 1), f.h / 2, 3 * sz, {}, uTech); }
          return out;
        };
        const draw = (p, f) => {
          const M = cm.M(f.o, f.u, f.v, f.w, f.h), sv = SHADE[f.nm] ?? 0;
          if (p.k === 'w') { const dir = f.w >= f.h ? 'h' : 'v';
            return `<g transform="${M}"><g filter="url(#${wood(C, wd, dir, 1.4)})"><rect width="${f2(f.w)}" height="${f2(f.h)}" fill="#fff"/></g>${decoOn(p, f)}${shadeRect(f.w, f.h, sv)}<rect width="${f2(f.w)}" height="${f2(f.h)}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".5" vector-effect="non-scaling-stroke"/></g>`; }
          const rx = Math.min(f.w, f.h) * 0.16;
          return `<g transform="${M}"><g filter="url(#${upMat})"><rect width="${f2(f.w)}" height="${f2(f.h)}" rx="${f2(rx)}" fill="${up}"/>${decoOn(p, f)}</g>
            <rect width="${f2(f.w)}" height="${f2(f.h)}" rx="${f2(rx)}" fill="url(#smPuffC)"/>${shadeRect(f.w, f.h, sv * 0.9)}<rect width="${f2(f.w)}" height="${f2(f.h)}" rx="${f2(rx)}" fill="none" stroke="${sh(up, -0.3)}" stroke-width="1" vector-effect="non-scaling-stroke"/></g>`;
        };
        C.defs.push(`<radialGradient id="smPuffC" cx=".5" cy=".42" r=".7"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>`);
        const foot = [cm.P(-40, 0, 42), cm.P(40, 0, 42), cm.P(40, 0, -48), cm.P(-40, 0, -48)];
        return room({ wall: '#D2BEA0', fy: 360, floor: '#B9A07D', sun: 0.22, shafts: [[90, 40, 170, 20, 182, 200, 102, 222], [190, 14, 270, -6, 284, 176, 202, 196]] }) +
          `          <polygon points="${foot.map((p) => `${f2(p[0] - 70)},${f2(p[1] + 6)}`).join(' ')}" fill="#2a1d12" opacity=".32" filter="url(#smB14)"/>
          <polygon points="${foot.map((p) => p.map(f2).join(',')).join(' ')}" fill="#2a1d12" opacity=".22" filter="url(#smB7)"/>
          ${parts.map((p) => p.f.filter((f) => cm.vis(f.n)).sort((a, b) => cm.depth(...a.o) - cm.depth(...b.o)).map((f) => draw(p, f)).join('')).join('')}
          <rect width="800" height="560" fill="url(#smVig)"/>`;
      };

      /* =============== 5 · lamp =============== */
      const lamp = (S, C) => {
        const m = pick('lamp', 'mat', S.mat), base = m[2], sz = S.size / 100, pr = S.pres, tk = S.tech;
        const cx = 400, R = 126, top = 138, Hs = 162, ry = 15, bot = top + Hs, metal = S.mat === 'brass';
        C.base = base; C.dark = metal; C.paint = painter(S.col, base, pr); C.depth = 0.9;
        const lightC = S.col === 'nasaq' ? '#FFD596' : metal ? '#FFEBC4' : '#FFFCF2', hole = (f) => (S.col === 'school' ? mix(f, lightC, 0.42) : lightC);
        // ring items (theta from the front, v down the shade)
        const items = []; const N = 6 + S.dens * 2, circ = 2 * Math.PI * R;
        const ring = (asset, v, n, s, ph = 0, flip = false) => { for (let i = 0; i < n; i++) items.push({ a: asset, th: ((i + ph) / n) * 2 * Math.PI, v, s, fy: flip && i % 2 ? -1 : 1 }); };
        const s1 = Math.min(Hs * 0.42, (circ / N) * 0.72) * sz;
        if (S.pos === 'mid') { ring(S.A1, Hs / 2, N, s1); if (pr >= 2) { ring(S.A2, 20, N * 2, 11 * sz, 0.25, true); ring(S.A2, Hs - 20, N * 2, 11 * sz, 0.75, true); } if (pr >= 3) ring(S.A2, Hs / 2, N, 8 * sz, 0.5); }
        else if (S.pos === 'rise') { const rows = pr + 1; for (let r = 0; r < rows; r++) ring(S.A1, Hs - 30 - r * ((Hs - 56) / Math.max(1, rows - 1)), N, s1 * 0.82 * (1 - r * 0.18), r % 2 ? 0.5 : 0); }
        else { const M2 = Math.round(N * (1 + pr * 0.4)); for (let i = 0; i < M2; i++) items.push({ a: S.A1, th: (i / N) * 2 * Math.PI, v: 22 + ((Hs - 44) * i) / (M2 - 1), s: s1 * 0.55, fy: 1 }); if (pr >= 2) ring(S.A2, Hs - 12, N * 2, 8 * sz, 0.5); }
        const place = (it, back = false) => { const th = it.th, c = Math.cos(th), sn = Math.sin(th), X = cx + R * sn, Y = top + it.v + ry * c, sk = (Math.atan2(-ry * sn, R * c) * 180) / Math.PI;
          return { X, Y, sk, c: back ? -c : c }; };
        const vis = items.filter((it) => Math.cos(it.th) > 0.07);
        const pT = (it, paint, kind) => { const p = place(it); const t = T(it.a, p.X, p.Y, it.s, { sk: p.sk, cx: p.c, fy: it.fy });
          if (kind === 'glow') return `<g transform="${t.t}">${body(it.a, (f, r, n) => (n ? null : hole(f)))}</g>`;
          return `<g transform="${t.t}">${body(it.a, paint)}</g>`; };
        const shadeP = `M${cx - R} ${top}A${R} ${ry} 0 0 0 ${cx + R} ${top}L${cx + R} ${bot}A${R} ${ry} 0 0 1 ${cx - R} ${bot}Z`;
        C.defs.push(`<clipPath id="smSh"><path d="${shadeP}"/></clipPath>
          <linearGradient id="smCyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".22" stop-color="#000" stop-opacity=".08"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset=".8" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
          <radialGradient id="smLit" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#FFF4DC"/><stop offset=".7" stop-color="${mix(base, '#FFE2AA', 0.45)}"/><stop offset="1" stop-color="${sh(mix(base, '#C98A45', 0.35), -0.1)}"/></radialGradient>
          <radialGradient id="smHalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".55"/><stop offset=".6" stop-color="#FFC985" stop-opacity=".12"/><stop offset="1" stop-color="#FFC985" stop-opacity="0"/></radialGradient>
          <linearGradient id="smBase" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a361b"/><stop offset=".3" stop-color="#b8945a"/><stop offset=".42" stop-color="#f0d9a6"/><stop offset=".6" stop-color="#9b7842"/><stop offset="1" stop-color="#3d2c16"/></linearGradient>`);
        // light through the openings, cast on the wall behind (back half of the shade)
        const proj = tk === 'pierce' ? items.filter((it) => Math.cos(it.th) < -0.2 && it.a === S.A1).map((it) => { const sn = Math.sin(it.th), X = cx + sn * R * 2.5, Y = 222 + (it.v - Hs / 2) * 2.3 - 34;
          return `<g transform="${T(it.a, X, Y, it.s * 2.5, { cx: Math.abs(Math.cos(it.th)) * 0.9 + 0.1, fy: it.fy }).t}">${body(it.a, (f, r, n) => (n ? null : hole(f)))}</g>`; }).join('') : '';
        let skin;
        if (tk === 'pierce') skin = metal
          ? `<g filter="url(#${mat(C, 'brass')})"><rect x="${cx - R}" y="${top - ry}" width="${2 * R}" height="${Hs + 2 * ry}" fill="${sh(base, -0.35)}"/></g><g filter="url(#smGlow)">${vis.map((it) => pT(it, null, 'glow')).join('')}</g>`
          : `<g filter="url(#${mat(C, 'parch')})"><rect x="${cx - R}" y="${top - ry}" width="${2 * R}" height="${Hs + 2 * ry}" fill="url(#smLit)"/></g><rect x="${cx - R}" y="${top - ry}" width="${2 * R}" height="${Hs + 2 * ry}" fill="#6a3f14" opacity=".22"/><g filter="url(#smGlow)">${vis.map((it) => pT(it, null, 'glow')).join('')}</g>`;
        else if (tk === 'litho') { const pa = (f, r, n) => (n ? null : S.col === 'school' ? mix(f, '#7a4a20', 0.4) : S.col === 'nasaq' ? '#6b4b22' : r <= 0 ? '#9a6530' : '#b98048');
          skin = `<g filter="url(#${mat(C, metal ? 'brass' : 'parch')})"><rect x="${cx - R}" y="${top - ry}" width="${2 * R}" height="${Hs + 2 * ry}" fill="${metal ? sh(base, -0.25) : 'url(#smLit)'}"/></g><g opacity=".55" filter="url(#smB1)">${vis.map((it) => pT(it, pa)).join('')}</g>`; }
        else { C.paint = painter(S.col, metal ? '#C9A46A' : base, pr);
          skin = `<g filter="url(#${mat(C, metal ? 'brass' : 'parch')})"><rect x="${cx - R}" y="${top - ry}" width="${2 * R}" height="${Hs + 2 * ry}" fill="${metal ? 'url(#smBase)' : 'url(#smLit)'}"/></g><g filter="url(#${relief(C, 'out', 0.9, 0.5, 0.5)})">${vis.map((it) => pT(it, C.paint)).join('')}</g>`; }
        const rim = metal ? '#3b2b17' : '#a07a45';
        return room({ wall: '#7A6A56', fy: 420, floor: '#A8987E', plinth: 476, sun: 0.0, shafts: [] }) +
          `<rect width="800" height="420" fill="#000" opacity=".18"/><ellipse cx="${cx}" cy="230" rx="330" ry="250" fill="url(#smHalo)"/>
          <g opacity=".3" filter="url(#smB7)">${proj}</g>
          <ellipse cx="${cx}" cy="80" rx="150" ry="70" fill="#FFE3B0" opacity=".18" filter="url(#smB14)"/>
          <ellipse cx="${cx}" cy="448" rx="190" ry="20" fill="#FFE1A8" opacity=".28" filter="url(#smB7)"/>
          <ellipse cx="${cx - 14}" cy="436" rx="70" ry="9" fill="#000" opacity=".45" filter="url(#smB3)"/>
          <rect x="${cx - 5}" y="${bot - 4}" width="10" height="${372 - bot + 6}" fill="url(#smBase)"/>
          <path d="M${cx - 40} 374A40 7 0 0 1 ${cx + 40} 374V432A40 7 0 0 1 ${cx - 40} 432Z" fill="url(#smBase)"/><ellipse cx="${cx}" cy="374" rx="40" ry="7" fill="#e4c992"/><ellipse cx="${cx}" cy="374" rx="40" ry="7" fill="none" stroke="#5a4220" stroke-opacity=".5"/>
          <ellipse cx="${cx}" cy="${top}" rx="${R}" ry="${ry}" fill="#FFE9C0"/><ellipse cx="${cx}" cy="${top}" rx="${R - 3}" ry="${ry - 2}" fill="#FFF6E2"/>
          <g clip-path="url(#smSh)">${skin}<rect x="${cx - R}" y="${top - ry}" width="${2 * R}" height="${Hs + 2 * ry}" fill="url(#smCyl)"/></g>
          <path d="M${cx - R} ${top}A${R} ${ry} 0 0 0 ${cx + R} ${top}" stroke="${rim}" stroke-width="3" fill="none"/><path d="M${cx - R} ${top}A${R} ${ry} 0 0 1 ${cx + R} ${top}" stroke="${rim}" stroke-width="1.5" fill="none" opacity=".6"/>
          <path d="M${cx + R} ${bot}A${R} ${ry} 0 0 1 ${cx - R} ${bot}" stroke="${rim}" stroke-width="3" fill="none"/>
          <rect width="800" height="560" fill="url(#smVig)"/>`;
      };

      const R_ = { book, abaya, cushion, chair, lamp };
      const finish = '<rect x="-600" y="-800" width="2000" height="2200" fill="#FFB25E" opacity=".035"/><rect x="-600" y="-800" width="2000" height="2200" filter="url(#smGrain)" opacity=".05"/>';
      const scene1 = (prod, st, assets, o = {}) => {
        const byN = (n) => { const a = assets.find((x) => x.n === n); return a ? parse(a) : null; };
        const S = { ...st, A1: byN(st.a1), A2: byN(st.a2) || byN(st.a1) };
        const C = { defs: [], f: {}, n: 0, col: st.col, sc: 1, tall: o.tall };
        let inner = R_[prod](S, C); if (o.tall || o.camp) inner = inner.replace('<rect width="800" height="560" fill="url(#smVig)"/>', '');
        return { defs: COMMON + C.defs.join(''), inner: inner + finish, C };
      };
      const render = (prod, st, assets) => { const r = scene1(prod, st, assets);
        return `<svg class="sto-scene sm" viewBox="0 0 800 560" role="img" aria-label="${PRODS.find((p) => p[0] === prod)[1]}"><defs>${r.defs}</defs>${r.inner}</svg>`; };
      /* campaign board: the five templates composed as one editorial plate (same layout family as the founder's reference), each panel cropped like a photograph */
      const PANELS = [['abaya', 0, 0, 492, 1024, '180 -36 440 916', 1.55], ['book', 502, 0, 508, 507, '150 24 500 499'], ['cushion', 1020, 0, 516, 507, '150 30 520 511'],
        ['chair', 502, 517, 538, 507, '134 120 540 509'], ['lamp', 1050, 517, 486, 507, '152 44 490 511']];
      const campaign = (states, assets) => `<svg class="sto-scene sm sm-camp" viewBox="0 0 1536 1024" role="img" aria-label="لوحة العرض"><rect width="1536" height="1024" fill="#F3EDE3"/>${PANELS.map(([prod, x, y, w, h, vb, tall], i) => {
        const r = scene1(prod, states[prod], assets, { tall, camp: true }), P = `c${i}`, [vx, vy, vw, vh] = vb.split(' ').map(Number), fix = (t) => t.replace(/id="sm/g, `id="${P}`).replace(/url\(#sm/g, `url(#${P}`);
        return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice"><defs>${fix(r.defs)}</defs>${fix(r.inner)}<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="url(#${P}Vig)"/></svg>`; }).join('')}</svg>`;
      const CAMP = { sadu: {
        abaya: { nm: 'لوحة العرض', a1: 'سن متساوي الساقين', a2: 'الساعة الرملية', mat: 'crepe', tech: 'satin', pos: 'edges', size: 105, dens: 4, col: 'school', pres: 3 },
        book: { nm: 'لوحة العرض', a1: 'المعين الأكبر بحلقاته', a2: 'سن متساوي الساقين', mat: 'linen', tech: 'deboss', pos: 'center', size: 104, dens: 4, col: 'school', pres: 2 },
        cushion: { nm: 'لوحة العرض', a1: 'معين العويرجان المتحد المركز', a2: 'سن متساوي الساقين', mat: 'boucle', tech: 'satin', pos: 'center', size: 100, dens: 4, col: 'school', pres: 3 },
        chair: { nm: 'لوحة العرض', a1: 'معين السلسلة بحلقاته', a2: 'الساعة الرملية', mat: 'walnut', tech: 'carve', pos: 'both', size: 100, dens: 3, col: 'school', pres: 3 },
        lamp: { nm: 'لوحة العرض', a1: 'هرم الست (3-2-1)', a2: 'مثلث الهرم', mat: 'brass', tech: 'pierce', pos: 'mid', size: 100, dens: 3, col: 'tone', pres: 2 } } };
      const hero = (k, assets, prod) => (CAMP[k] && CAMP[k][prod]) || presets(k, assets, prod)[0];
      return { PRODS, RUL, OPT, COLS, PRES, presets, render, campaign, hero, parse };
    })();

    // founder 07:18: Asiri qatt client samples cover a sixth product (wall panel) and a whole-set view («التصميم الكلي»)
    const XTRA = { qatt: [['panel', 'لوحة جدارية']], sadu: [['box', 'صندوق'], ['pouf', 'مقعد بوف'], ['rug', 'سجادة']], ahsa: [['box', 'صندوق'], ['pouf', 'مقعد بوف'], ['rug', 'سجادة']],
      hijazi: [['box', 'صندوق'], ['screen', 'حاجز'], ['table', 'طاولة']],
      najdi: [['box', 'صندوق'], ['pouf', 'مقعد بوف'], ['rug', 'سجادة'], ['panel', 'لوحة جدارية'], ['majlis', 'طقم ضيافة'], ['furn', 'خزانة ومرآة']] };
    const LBL = { ahsa: { lamp: 'فانوس' }, hijazi: { lamp: 'فانوس' } };
    const PRODS = () => [...(SONLY[S.k] && SHOW[S.k] ? MK.PRODS.filter(([p]) => SHOW[S.k].prods[p]).map(([p, t]) => [p, (LBL[S.k] || {})[p] || t]) : MK.PRODS), ...(XTRA[S.k] || []), ['all', 'التصميم الكلي']], RUL = { ...MK.RUL, panel: '', box: '', pouf: '', rug: '', majlis: '', furn: '', screen: '', table: '', all: '' };
    // founder 07:31: Asiri qatt studio shows only the approved client samples (no dynamic templates)
    const SONLY = { qatt: true, sadu: true, ahsa: true, najdi: true, hijazi: true }; // founder 12:12: Ahsa gypsum joins the sample-only studio // founder 07:44: Sadu follows the qatt structure
    const DYN = (p) => !SONLY[S.k] && (p === 'all' || MK.PRODS.some((x) => x[0] === p));
    /* smart mockup state per school and product: starts from the curated preset, every control edits a working copy */
    const mkAll = () => S.prod === 'all';
    const mkSt = () => { if (!DYN(S.prod)) return { nm: 'نموذج للعميل', a1: '', a2: '', pi: 0, col: 'school' }; if (mkAll()) return { nm: mkShowOn() ? shList()[Math.min(S.shi[shKey()] || 0, shList().length - 1)][1] : 'اللوحة الديناميكية', a1: '', a2: '', pi: 0, col: 'school' }; const key = S.k + ':' + S.prod; if (!S.mk[key]) { const p = MK.presets(S.k, D().assets, S.prod)[0]; S.mk[key] = { ...p, pi: 0 }; } return S.mk[key]; };
    /* client-facing samples for Sadu: the founder's illustrative product images (12:21), cropped one per product; shown labelled, never as engine output */
    const Q3 = (p) => [1, 2, 3].map((i) => p + '-' + i);
    // founder 08:03: Sadu keeps only the new samples (07:44 and 08:03); the first set is archived outside the site
    const AB = (p) => ['a1', 'a2', 'a3', 'b1', 'b2', 'b3'].map((x) => p + '-' + x);
    const Q4 = (p) => [1, 2, 3, 4].map((i) => p + '-' + i);
    const SHOW = { hijazi: { prods: Object.fromEntries(['chair', 'lamp', 'cushion', 'box', 'screen', 'table'].map((p) => [p, Q4(p)])), all: [['set-1', 'مجموعة 1'], ['set-2', 'مجموعة 2'], ['set-3', 'مجموعة 3'], ['set-4', 'مجموعة 4']] },
      najdi: { prods: { book: ['book'], abaya: Q3('abaya'), cushion: ['cushion'], chair: ['chair-1', 'chair-2'], lamp: ['lamp'], box: ['box-1', 'box-2'], pouf: ['pouf-1', 'pouf-2'], rug: ['rug'], panel: ['panel'], majlis: Q3('majlis'), furn: ['cabinet', 'mirror'] }, all: [['set-1', 'لقطة 1'], ['set-2', 'لقطة 2'], ['set-3', 'مجموعة 1'], ['set-4', 'مجموعة 2'], ['set-5', 'مجموعة 3']] },
      ahsa: { prods: { chair: Q3('chair'), lamp: ['lamp-1', 'lamp-2'], cushion: ['cushion-1'], box: Q3('box'), pouf: ['pouf-1', 'pouf-2'], rug: ['rug-1'] }, all: [['set-1', 'مجموعة 1'], ['set-2', 'مجموعة 2'], ['set-3', 'مجموعة 3'], ['set-4', 'مجموعة 4']] },
      sadu: { prods: { book: ['book-2'], abaya: [...AB('abaya'), 'abaya-2'], cushion: ['cushion-2'], chair: Q3('chair'), box: [...AB('box'), 'box'], pouf: [...Q3('pouf'), 'pouf'], rug: [...Q3('rug'), 'rug'] }, all: [['set-1', 'مجموعة 1'], ['set-2', 'مجموعة 2'], ['set-3', 'مجموعة 3'], ['set-4', 'مجموعة 4']] },
      qatt: { prods: Object.fromEntries(['book', 'abaya', 'cushion', 'chair', 'lamp', 'panel'].map((p) => [p, Q3(p)])), cap: ['كحلي ونحاسي', 'بنفسجي ومشمشي', 'متعدد الألوان'], all: [['board-1', 'لقطة 1'], ['board-2', 'لقطة 2'], ['set-1', 'مجموعة 1'], ['set-2', 'مجموعة 2'], ['set-3', 'مجموعة 3']] } };
    S.show = {}; S.shi = {};
    const shKey = () => S.k + ':' + S.prod;
    const shList = () => { const s = SHOW[S.k]; if (!s) return []; if (mkAll()) return s.all; const f = s.prods[S.prod]; if (!f) return []; return f.length === 1 ? [[f[0], 'نموذج للعميل']] : [['_tri', 'النماذج']]; };
    const shImg = () => { const l = shList(); return l[Math.min(S.shi[shKey()] || 0, l.length - 1)][0]; };
    // founder 12:25: for Sadu the client samples are the default view; the dynamic templates stay one click away (presets)
    const mkShowOn = () => shList().length > 0 && (!DYN(S.prod) || S.show[shKey()] !== false);
    const mkScene = () => mkShowOn() && shImg() === '_tri' ? `<figure class="sm-show-f sm-tri">${((f) => { const n = f.length, c = n <= 3 ? n : n === 4 ? 2 : Math.ceil(n / 2), r = n <= 3 ? 1 : 2, nm = PRODS().find((x) => x[0] === S.prod)[1]; return `<div class="${n > 3 ? 'sm-many' : ''}" style="grid-template-columns:repeat(${c},minmax(0,1fr));width:min(100%,${Math.round(530 * c / r)}px)">${f.map((x, i) => { const t = (SHOW[S.k].cap || [])[i] || ''; return `<div><i class="sm-tl" role="img" aria-label="${nm}${t ? ' · ' + t : ' ' + (i + 1)}" style="background-image:url(media/${S.k}/showcase/${S.prod}-sp.jpg);background-size:${n * 100}% 100%;background-position:${i * 100 / (n - 1)}% 0"></i>${t ? `<b>${t}</b>` : ''}</div>`; }).join('')}</div>`; })(SHOW[S.k].prods[S.prod])}</figure>` : mkShowOn() ? `<figure class="sm-show-f${mkAll() ? ' sm-board' : ''}"><img src="media/${S.k}/showcase/${shImg()}.jpg" alt="نموذج عرض للعميل: ${PRODS().find((x) => x[0] === S.prod)[1]}"></figure>` : (mkAll() ? MK.campaign(Object.fromEntries(MK.PRODS.map(([p]) => [p, (S.mk[S.k + ':' + p] && S.mk[S.k + ':' + p].pi !== 0 && S.mk[S.k + ':' + p]) || MK.hero(S.k, D().assets, p)])), D().assets) : MK.render(S.prod, mkSt(), D().assets));
    const mkSeg = (key, opts, cur) => `<div class="st-seg" data-mkseg="${key}">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(v) === String(cur) ? 'on' : ''}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div>`;
    const mkRight = () => { if (!DYN(S.prod)) return `<div class="st-grp"><p class="st-h">${PRODS().find((x) => x[0] === S.prod)[1]}</p><small>${SHOW[S.k] && SHOW[S.k].cap ? 'نماذج عرض للعميل لهذا المنتج بألوانه الثلاثة: كحلي ونحاسي، وبنفسجي ومشمشي، ومتعدد الألوان.' : 'نماذج عرض للعميل لهذا المنتج.'} اختر «التصميم الكلي» لرؤية القطع معًا.</small></div>`; if (mkAll() && mkShowOn()) return `<div class="st-grp"><p class="st-h">التصميم الكلي</p><small>لقطات تجمع منتجات المدرسة معًا في مشهد واحد. اختر لقطة من الشريط، أو منتجًا لرؤيته وحده.</small></div>`; if (mkAll()) return `<div class="st-grp"><p class="st-h">التصميم الكلي</p><small>تجمع القوالب الخمسة في لوحة تحريرية واحدة. كل لوحة تعرض آخر حالة للمنتج إن عدّلته، وإلا التكوين المختار للعرض. اختر منتجًا من الشريط لتعديله.</small></div>`; const st = mkSt(), o = MK.OPT[S.prod], aN = (n) => D().assets.find((a) => a.n === n);
      const slot = (k, lbl) => { const a = aN(st[k]); return `<button type="button" data-slot="${k}" class="${S.slot === k ? 'on' : ''}"><span class="sto-th">${a ? a.th : ''}</span><span><small>${lbl}</small><b>${a ? esc(a.n) : '—'}</b></span></button>`; };
      return `<div class="st-grp"><p class="st-h">الأصول</p><div class="sm-slot">${slot('a1', 'الرئيسي')}${slot('a2', 'المساند')}</div><small>حدد الخانة ثم اختر أصلًا من الشبكة.</small></div>
        <div class="st-grp"><p class="st-h">المعالجة</p>${mkSeg('tech', o.tech, st.tech)}</div>
        <div class="st-grp"><p class="st-h">الخامة</p><div class="sm-mat">${o.mat.map(([v, t, c]) => `<button type="button" data-mat="${v}" class="${v === st.mat ? 'on' : ''}"><i style="background:${c}"></i>${t}</button>`).join('')}</div></div>
        <div class="st-grp"><p class="st-h">الموضع</p>${mkSeg('pos', o.pos, st.pos)}</div>
        <div class="st-grp"><label class="sto-rg">الحجم<input type="range" min="60" max="140" step="5" value="${st.size}" data-r="mksize"><output>${st.size}%</output></label>
          <label class="sto-rg">الكثافة<input type="range" min="1" max="5" value="${st.dens}" data-r="mkdens"><output>${st.dens}</output></label></div>
        <div class="st-grp"><p class="st-h">اللون</p>${mkSeg('col', MK.COLS, st.col)}</div>
        <div class="st-grp"><p class="st-h">حضور الهوية</p>${mkSeg('pres', MK.PRES, st.pres)}</div>`; };
    const mkPresets = () => { const l = shList(), on = mkShowOn(), cur = Math.min(S.shi[shKey()] || 0, Math.max(l.length - 1, 0));
      const sw = l.map(([, t], i) => `<button type="button" data-pre="show" data-i="${i}" class="sm-pc sm-showb${mkAll() ? ' sm-num' : ''}${on && cur === i ? ' on' : ''}"${mkAll() ? ` title="${t}" aria-label="${t}"` : ''}>${mkAll() ? i + 1 : t}</button>`).join('');
      if (!DYN(S.prod)) return mkAll() || l.length > 1 ? sw : ''; // founder 07:36: one product shows its three colourways, no switch
      if (mkAll()) return sw + `<button type="button" data-pre="dyn" class="sm-pc${on ? '' : ' on'}">اللوحة الديناميكية</button>`;
      const st = mkSt(), ps = MK.presets(S.k, D().assets, S.prod);
      return sw + ps.map((p, i) => `<button type="button" data-pre="${i}" class="sm-pc${st.pi === i && !on ? ' on' : ''}">${esc(p.nm)}</button>`).join('') + (st.pi < 0 ? '<span class="sm-mod">تكوين معدّل</span>' : ''); };
    ST.innerHTML = `<div class="sto-bar"><span class="st-dots"><i></i><i></i><i></i></span><b>استوديو نَسَق</b><span class="sto-file" id="stFile"></span>
        <div class="sto-views" role="tablist">${VIEWS.map(([v, t]) => `<button type="button" role="tab" data-view="${v}">${t}</button>`).join('')}</div>
        <span class="sto-z"><button type="button" data-z="-" aria-label="تصغير">−</button><output id="stZ">100%</output><button type="button" data-z="+" aria-label="تكبير">+</button></span>
        <div class="st-exp"><button type="button" data-x="SVG">SVG</button><button type="button" data-x="PDF">PDF</button><button type="button" data-x="DXF">DXF</button></div><span class="st-ok" id="stState"></span></div>
    <div class="sto-sub"><div class="sto-sch" id="stSch"></div><span class="sto-sep"></span><div class="sto-pr" id="stPr"></div><div class="sto-pats" id="stPats" role="listbox" aria-label="التكوين"></div></div>
    <div class="st-body">
      <aside class="st-l" id="stLwrap"><div id="stL"></div><div class="sto-stp"><p class="st-h">بنية التكوين</p><div class="sto-stn" id="stStn"></div><p id="stStx"></p></div></aside>
      <div class="st-c"><div class="sto-stage" id="stStage"></div><div class="st-ruler" aria-hidden="true"><span>0</span><span>25</span><span>50</span><span>75</span><span id="stRul"></span></div></div>
      <aside class="st-r" id="stR"></aside></div>
    <p class="sto-note">الاستوديو هنا يعمل على أصول نَسَق المعتمدة وتنويعاتها للعرض والتجربة. التعديل يتم على نسخة عمل، والمرجع المجمد لا يتغير.</p>`;

    /* ---- pieces ---- */
    const buildPieces = () => {
      S.pcs = []; S.selP = []; S.log = []; S.ex = 0;
      D().assets.forEach((a, ai) => { if (a.t === 'تجميع') return; a.b.forEach(([x, y, w, h], j) => { if (w * h < 4) return; S.pcs.push({ ai, j, x, y, w, h, dx: 0, dy: 0 }); }); });
    };
    const pcEls = () => $$('#stPcs > svg', ST);
    const placePieces = () => {
      const els = pcEls();
      S.pcs.forEach((p, i) => { const e = els[i]; if (!e) return; e.setAttribute('x', p.x + p.dx); e.setAttribute('y', p.y + p.dy);
        e.classList.toggle('bad', S.view === '4' && Math.hypot(p.dx, p.dy) > 1); });
      drawSel(); if (S.view === '4') { drawLogic(); }
    };
    const drawSel = () => {
      const g = $('#stSel', ST); if (!g) return;
      const hs = 7;
      g.innerHTML = S.selP.map((i, n) => { const p = S.pcs[i], x = p.x + p.dx, y = p.y + p.dy;
        const hd = n === 0 ? [[x, y], [x + p.w / 2, y], [x + p.w, y], [x, y + p.h / 2], [x + p.w, y + p.h / 2], [x, y + p.h], [x + p.w / 2, y + p.h], [x + p.w, y + p.h]].map(([a, b]) => `<rect class="hd" x="${a - hs / 2}" y="${b - hs / 2}" width="${hs}" height="${hs}"/>`).join('') : '';
        return `<rect class="bb" x="${x}" y="${y}" width="${p.w}" height="${p.h}"/>${hd}`; }).join('') +
        (S.view === '4' ? S.pcs.map((p) => Math.hypot(p.dx, p.dy) > 1 ? `<rect class="slot" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}"/>` : '').join('') : '');
      const inf = $('#stInfo', ST);
      if (inf) {
        if (!S.selP.length) inf.innerHTML = '<small>اضغط أي عنصر على اللوحة لتحديده</small>';
        else { const p = S.pcs[S.selP[0]], a = D().assets[p.ai];
          inf.innerHTML = `<div class="sto-sel1"><span class="sto-th">${a.th}</span><b>${esc(a.n)}</b><small>${esc(a.t)} · ${S.selP.length > 1 ? `${S.selP.length} نسخ محددة` : `النسخة ${p.j + 1} من ${a.c}`}</small></div>
          <div class="sto-xy"><span>X<b>${Math.round(p.x + p.dx)}</b></span><span>Y<b>${Math.round(p.y + p.dy)}</b></span><span>W<b>${Math.round(p.w)}</b></span><span>H<b>${Math.round(p.h)}</b></span></div>`; }
      }
    };
    const tween = (targets, ms = 650) => {
      const from = S.pcs.map((p) => [p.dx, p.dy]), t0 = performance.now();
      const step = (t) => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
        S.pcs.forEach((p, i) => { p.dx = from[i][0] + (targets[i][0] - from[i][0]) * e; p.dy = from[i][1] + (targets[i][1] - from[i][1]) * e; });
        placePieces(); if (k < 1) requestAnimationFrame(step); else { S.pcs.forEach((p, i) => { p.dx = targets[i][0]; p.dy = targets[i][1]; }); placePieces(); drawChecks(); } };
      requestAnimationFrame(step);
    };
    const explodeT = (f) => S.pcs.map((p) => [(p.x + p.w / 2 - 500) * f, (p.y + p.h / 2 - 500) * f]);
    const drawLogic = () => {
      const off = (p) => Math.hypot(p.dx, p.dy) > 1, bad = S.pcs.filter(off).length, tot = S.pcs.reduce((a, p) => a + p.w * p.h, 0), pct = Math.floor(100 * (tot - S.pcs.filter(off).reduce((a, p) => a + p.w * p.h, 0)) / tot);
      const g = $('#stLg', ST); if (g) g.innerHTML = `<div class="sto-lg ${bad ? 'rv' : 'ok'}"><b>${pct}%</b><small>${bad ? `${bad} ${bad > 10 ? 'عنصرًا' : bad > 2 ? 'عناصر' : 'عنصر'} خارج الموضع` : 'كل العناصر في مواضعها'}</small></div>
        <ul class="sto-log">${S.log.slice(-4).reverse().map(([c, t]) => `<li class="${c}">${esc(t)}</li>`).join('')}</ul>`;
    };

    /* ---- product scenes ---- */
    const pat = (id, src, T, x = 0, y = 0, rep = S.rep) => {
      const im = (a = 0, b = 0, tf = '') => `<image href="${src}" x="${a}" y="${b}" width="${T}" height="${T}" preserveAspectRatio="none"${tf ? ` transform="${tf}"` : ''}/>`;
      if (rep === 'mi') return `<pattern id="${id}" patternUnits="userSpaceOnUse" x="${x}" y="${y}" width="${2 * T}" height="${2 * T}">${im()}${im(0, 0, `translate(${2 * T} 0) scale(-1 1)`)}${im(0, 0, `translate(0 ${2 * T}) scale(1 -1)`)}${im(0, 0, `translate(${2 * T} ${2 * T}) scale(-1 -1)`)}</pattern>`;
      if (rep === 'ro') return `<pattern id="${id}" patternUnits="userSpaceOnUse" x="${x}" y="${y}" width="${2 * T}" height="${2 * T}">${im()}${im(T, 0, `rotate(90 ${1.5 * T} ${0.5 * T})`)}${im(T, T, `rotate(180 ${1.5 * T} ${1.5 * T})`)}${im(0, T, `rotate(270 ${0.5 * T} ${1.5 * T})`)}</pattern>`;
      return `<pattern id="${id}" patternUnits="userSpaceOnUse" x="${x}" y="${y}" width="${T}" height="${T}">${im()}</pattern>`;
    };
    /* product scenes v3 (founder 08:41): products are designed from selected elements of the school (a motif, a band), not the whole composition pasted.
       Crop regions are the published instance boxes of each school's approved assets. */
    const CUR = {
      qatt: { gift: [54, 326, 262, 262], motif: [54.1, 81.1, 163.3, 230.9], small: [56.2, 609.6, 76.7, 76.5], band: [54, 609.6, 81.1, 76.5] },
      sadu: { motif: [433.4, 173.5, 133.2, 166.5], small: [472, 345, 56, 54], band: [423.2, 54, 153.6, 892], bandRot: true },
      ahsa: { motif: [288, 288, 424, 424], small: [414, 414, 172, 172], band: [122, 63.1, 50.4, 50.2] },
      najdi: { motif: [59.1, 439, 152, 152], small: [137.6, 776.5, 76, 76], band: [53.95, 64, 81.1, 36] },
      hijazi: { motif: [342.7, 294.7, 323.8, 323.8], small: [74.5, 66, 40, 40], band: [53.95, 64.6, 81.1, 42.8] } };
    const lum = (h) => { const n = parseInt(h.slice(1), 16); return 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255); };
    const pal = () => { const cs = S.col === 'i' ? ['#252626', '#817361', '#A48A65', '#DDD2BF', '#F5F1E8'] : [...D().colors]; const s = cs.slice().sort((a, b) => lum(a) - lum(b)); return { dark: s[0], mid: s[Math.floor(s.length / 2)], light: s[s.length - 1], acc: s.find((c) => lum(c) > 60 && lum(c) < 190) || s[1] }; };
    const IMG = () => `${M()}design${S.col === 'i' ? '-id' : '-e'}.jpg`;
    const crop = ([x, y, w, h], X, Y, W, H, extra = '') => `<svg x="${X}" y="${Y}" width="${W}" height="${H}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid meet"${extra}><image href="${IMG()}" width="1000" height="1000" preserveAspectRatio="none"/></svg>`;
    const bandPat = (id, h, vertical = false) => { const c = CUR[S.k], [x, y, w, hh] = c.band;
      if (c.bandRot) { const len = h * (hh / w); return vertical ? `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${h}" height="${len}">${crop(c.band, 0, 0, h, len, ' preserveAspectRatio="none"')}</pattern>` : `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${len}" height="${h}"><g transform="rotate(-90 0 0) translate(${-h} 0)">${crop(c.band, 0, 0, h, len, ' preserveAspectRatio="none"')}</g></pattern>`; }
      const tw = h * (w / hh); return vertical ? `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${h}" height="${tw}"><g transform="rotate(90 0 0) translate(0 ${-h})">${crop(c.band, 0, 0, tw, h, ' preserveAspectRatio="none"')}</g></pattern>` : `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${tw}" height="${h}">${crop(c.band, 0, 0, tw, h, ' preserveAspectRatio="none"')}</pattern>`; };
    const scene = () => {
      const c = CUR[S.k], P = pal(), k = S.sc / 100;
      const G = `<linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3EDE2"/><stop offset="1" stop-color="#E2D8C7"/></linearGradient>
        <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9A585"/><stop offset="1" stop-color="#8F7C60"/></linearGradient>
        <radialGradient id="gLight" cx=".3" cy=".15" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient>
        <linearGradient id="gGloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <filter id="fSh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>`;
      let defs = G, body = '', art = '';
      if (S.prod === 'flat') {
        if (S.rep === 'one') { const T = 520 * k; defs += pat('pA', SRC(), T, 140 + (520 - T) / 2, 20 + (520 - T) / 2); body = `<rect width="800" height="560" fill="#E9E2D4"/><rect x="140" y="20" width="520" height="520" fill="url(#pA)"/>`; art = '140 20 520'; }
        else { defs += pat('pA', SRC(), (300 / S.n) * k); body = `<rect width="800" height="560" fill="url(#pA)"/>`; }
      } else if (S.prod === 'panel') { // framed art print: motif centred on a wide mat, band above and below
        defs += bandPat('pB', 22);
        const mw = 150 * k, mh = mw * (c.motif[3] / c.motif[2]);
        body = `<rect width="800" height="560" fill="url(#gWall)"/><rect y="470" width="800" height="90" fill="url(#gFloor)"/><rect y="466" width="800" height="6" fill="#F7F2E8"/>
          <rect x="258" y="56" width="284" height="344" fill="#000" opacity=".3" filter="url(#fSh)"/><rect x="246" y="40" width="308" height="368" fill="#2C241D"/><rect x="256" y="50" width="288" height="348" fill="#FBF8F1"/>
          <rect x="282" y="76" width="236" height="296" fill="${P.light}" stroke="${P.dark}" stroke-opacity=".25"/>
          <rect x="292" y="92" width="216" height="22" fill="url(#pB)"/><rect x="292" y="334" width="216" height="22" fill="url(#pB)"/>
          <path d="M300 124H500M300 324H500" stroke="${P.dark}" stroke-opacity=".5"/>
          ${crop(c.motif, 400 - mw / 2, 224 - Math.min(mh, 190) / 2, mw, Math.min(mh, 190))}
          <path d="M246 40H554L246 408Z" fill="url(#gGloss)"/>
          <rect x="196" y="420" width="408" height="10" fill="#3A3028"/><rect x="214" y="430" width="8" height="40" fill="#3A3028"/><rect x="578" y="430" width="8" height="40" fill="#3A3028"/>
          <path d="M470 420c-6-20-6-36 4-48h24c10 12 10 28 4 48z" fill="#817361"/><path d="M486 372c-4-26 2-48 14-64M486 372c4-24-4-44-16-56" stroke="#5E5547" stroke-width="2" fill="none"/>
          <rect width="800" height="560" fill="url(#gLight)"/>`;
      } else if (S.prod === 'cover') { // hardcover book: dark cloth, band along the spine edge, motif medallion
        defs += bandPat('pBv', 26, true);
        const mw = 110 * k, mh = Math.min(mw * (c.motif[3] / c.motif[2]), 140);
        body = `<rect width="800" height="560" fill="#E7DFD0"/><rect y="440" width="800" height="120" fill="#D6C9B2"/><ellipse cx="420" cy="460" rx="190" ry="16" fill="#000" opacity=".3" filter="url(#fSh)"/>
          <polygon points="292,64 318,54 318,412 292,426" fill="${P.dark}"/><polygon points="292,64 318,54 318,412 292,426" fill="#000" opacity=".35"/>
          <g transform="translate(318 54) skewY(4)"><rect width="230" height="358" fill="${P.dark}"/><rect x="0" width="30" height="358" fill="url(#pBv)"/><rect x="30" width="2" height="358" fill="${P.acc}"/>
            <rect x="62" y="40" width="150" height="2" fill="${P.acc}"/><rect x="62" y="316" width="150" height="2" fill="${P.acc}"/>
            <rect x="${137 - mw / 2 - 10}" y="${170 - mh / 2 - 10}" width="${mw + 20}" height="${mh + 20}" fill="none" stroke="${P.acc}" stroke-width="1.5"/>
            ${crop(c.motif, 137 - mw / 2, 170 - mh / 2, mw, mh)}
            <rect x="82" y="262" width="110" height="7" fill="${P.light}" opacity=".85"/><rect x="100" y="278" width="74" height="5" fill="${P.light}" opacity=".55"/>
            <rect width="230" height="358" fill="url(#gGloss)"/></g>
          <polygon points="548,70 562,64 562,418 548,428" fill="#F4EEE2"/>
          <rect width="800" height="560" fill="url(#gLight)"/>`;
      } else if (S.prod === 'wall') { // wallpaper: a single motif repeated as a half-drop, band as a dado rail
        defs += bandPat('pB', 30);
        const T = (300 / Math.max(S.n, 1)) * k * 0.9, m = T * 0.55, sm = c.small;
        const tile = (x, y, f = '') => `<g transform="translate(${x} ${y})${f}">${crop(sm, -m / 2, -m / 2, m, m)}</g>`;
        let cell = tile(T / 2, T / 2) + tile(0, 1.5 * T) + tile(T, 1.5 * T);
        if (S.rep === 'mi') cell = tile(T / 2, T / 2) + tile(T / 2 + T, T / 2, ' scale(-1 1)') + tile(T / 2, T / 2 + T, ' scale(1 -1)');
        if (S.rep === 'ro') cell = tile(T / 2, T / 2) + tile(T * 1.5, T / 2, ' rotate(90)') + tile(T / 2, T * 1.5, ' rotate(270)') + tile(T * 1.5, T * 1.5, ' rotate(180)');
        const pw = S.rep === 'mi' || S.rep === 'ro' ? 2 * T : T, ph = S.rep === 'one' || S.rep === 'tr' ? 2 * T : 2 * T;
        defs += `<pattern id="pW" patternUnits="userSpaceOnUse" width="${pw}" height="${ph}"><rect width="${pw}" height="${ph}" fill="${P.light}"/>${cell}</pattern>`;
        body = `<rect width="800" height="300" fill="url(#pW)"/><rect width="800" height="300" fill="#fff" opacity=".18"/><rect y="300" width="800" height="30" fill="url(#pB)"/><rect y="330" width="800" height="100" fill="${P.light}"/><rect y="330" width="800" height="100" fill="#000" opacity=".06"/>
          <rect y="418" width="800" height="14" fill="#F2ECE1"/><polygon points="0,432 800,432 800,560 0,560" fill="url(#gFloor)"/>
          <ellipse cx="400" cy="520" rx="260" ry="18" fill="#000" opacity=".28" filter="url(#fSh)"/>
          <path d="M176 516V430C176 412 188 404 206 404H594C612 404 624 412 624 430V516Z" fill="#2E2C2A"/><path d="M196 440H604V500H196Z" fill="#3A3734"/><rect x="190" y="400" width="420" height="40" fill="#34312E"/>
          <path d="M258 412h88v34h-88z" fill="${P.acc}"/><path d="M454 412h88v34h-88z" fill="#DDD2BF"/><rect x="196" y="516" width="10" height="16" fill="#1E1C1B"/><rect x="594" y="516" width="10" height="16" fill="#1E1C1B"/>
          <path d="M690 532V340" stroke="#2E2C2A" stroke-width="3"/><path d="M664 340L716 340L704 300H676Z" fill="#DDD2BF"/><ellipse cx="690" cy="534" rx="22" ry="5" fill="#2E2C2A"/>
          <rect width="800" height="560" fill="url(#gLight)"/>`;
      } else if (S.prod === 'cloth') { // curtain: plain fabric in the school's light tone, band at the hem and the leading edge
        defs += bandPat('pB', 34) + bandPat('pBv', 26, true) + `<linearGradient id="gFold" x1="0" y1="0" x2="1" y2="0" spreadMethod="repeat" gradientTransform="scale(.09 1)"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".4" stop-color="#fff" stop-opacity=".12"/><stop offset=".75" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
          <linearGradient id="gWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE0EA"/><stop offset="1" stop-color="#F3EFE6"/></linearGradient>`;
        const cur = (x, w, edgeRight) => `<g><rect x="${x}" y="70" width="${w}" height="420" fill="${P.light}"/><rect x="${x}" y="70" width="${w}" height="420" fill="#fff" opacity=".25"/>
          <rect x="${x}" y="440" width="${w}" height="34" fill="url(#pB)"/><rect x="${edgeRight ? x + w - 26 : x}" y="70" width="26" height="370" fill="url(#pBv)"/>
          <rect x="${x}" y="70" width="${w}" height="420" fill="url(#gFold)"/></g>`;
        body = `<rect width="800" height="560" fill="url(#gWall)"/><rect x="250" y="80" width="300" height="360" fill="url(#gWin)"/><path d="M400 80V440M250 260H550" stroke="#fff" stroke-width="6"/>
          <rect y="500" width="800" height="60" fill="url(#gFloor)"/>${cur(150, 220, true)}${cur(430, 220, false)}
          <rect x="130" y="60" width="540" height="8" rx="4" fill="#3A3028"/><circle cx="128" cy="64" r="9" fill="${P.acc}"/><circle cx="672" cy="64" r="9" fill="${P.acc}"/>
          <rect width="800" height="560" fill="url(#gLight)"/>`;
      } else if (S.prod === 'abaya') { // black abaya with a narrow band along the front opening, hem and cuffs
        defs += bandPat('pB', 16) + bandPat('pBv', 16, true) + `<linearGradient id="gSheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".07"/><stop offset=".55" stop-color="#fff" stop-opacity=".12"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
        const bodyP = 'M372 92Q400 108 428 92L520 112L650 228L638 300L530 270L560 528L240 528L270 270L162 300L150 228L280 112Z';
        body = `<rect width="800" height="560" fill="url(#gWall)"/><rect y="536" width="800" height="24" fill="url(#gFloor)"/>
          <path d="M400 54V40M400 40C412 40 414 28 404 24" stroke="#5E5547" stroke-width="3" fill="none"/><path d="M300 98L400 56L500 98" stroke="#5E5547" stroke-width="4" fill="none" stroke-linejoin="round"/>
          <path d="${bodyP}" fill="#000" opacity=".25" filter="url(#fSh)" transform="translate(10 12)"/><path d="${bodyP}" fill="#1B1B1B"/>
          <rect x="392" y="104" width="16" height="424" fill="url(#pBv)"/><rect x="240" y="512" width="320" height="16" fill="url(#pB)"/>
          <g transform="rotate(-76 156 264)"><rect x="120" y="256" width="74" height="16" fill="url(#pB)"/></g><g transform="rotate(76 644 264)"><rect x="606" y="256" width="74" height="16" fill="url(#pB)"/></g>
          <path d="${bodyP}" fill="url(#gSheen)"/><path d="M300 150L290 510M500 150L510 510" stroke="#000" stroke-opacity=".35" stroke-width="2" fill="none"/>
          <rect width="800" height="560" fill="url(#gLight)"/>`;
      } else if (S.prod === 'gift') { // keepsake box: motif on the lid, band around the sides
        defs += bandPat('pB', 40);
        const mw = Math.min(230, 190 * k);
        body = `<rect width="800" height="560" fill="#E7DFD0"/><rect y="400" width="800" height="160" fill="#D6C9B2"/><ellipse cx="400" cy="430" rx="230" ry="22" fill="#000" opacity=".3" filter="url(#fSh)"/>
          <polygon points="190,250 400,330 400,430 190,350" fill="${P.dark}"/><polygon points="400,330 610,250 610,350 400,430" fill="${P.dark}"/><polygon points="400,330 610,250 610,350 400,430" fill="#000" opacity=".25"/>
          <g transform="matrix(1 .381 0 1 190 290)"><rect width="210" height="40" fill="url(#pB)"/></g><g transform="matrix(1 -.381 0 1 400 370)"><rect width="210" height="40" fill="url(#pB)"/><rect width="210" height="40" fill="#000" opacity=".2"/></g>
          <polygon points="190,250 400,170 610,250 400,330" fill="${P.light}"/><polygon points="196,250 400,174 604,250 400,326" fill="none" stroke="${P.acc}" stroke-width="2"/>
          <g transform="matrix(.7071 .2694 -.7071 .2694 400 170)">${crop(c.gift || c.motif, (297 - mw) / 2, (297 - mw) / 2, mw, mw)}</g>
          <rect width="800" height="560" fill="url(#gLight)"/>`;
      }
      const a = S.sel >= 0 && S.rep === 'one' && S.prod === 'flat' && S.p === 0 ? D().assets[S.sel] : null, [ax, ay, aw] = art.split(' ').map(Number);
      const hl = a ? `<g transform="translate(${ax} ${ay}) scale(${aw / 1000})" class="sto-hl">${a.b.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>` : '';
      return `<svg class="sto-scene" viewBox="0 0 800 560" role="img" aria-label="${esc(SN[S.k].name)} · ${PRODS().find((x) => x[0] === S.prod)[1]}"><defs>${defs}</defs>${body}${hl}</svg>`;
    };
    const editor = () => `<svg class="sto-ed v${S.view}" id="stEd" viewBox="0 0 1000 1000" role="img" aria-label="لوحة التفكيك"><defs><image id="stB" href="${M()}design-e.jpg" width="1000" height="1000" preserveAspectRatio="none"/></defs>
      <rect width="1000" height="1000" fill="#F5F1E8"/><use href="#stB" class="ghost"/>${S.view === '3' ? `<image href="${M()}layer-3.jpg" width="1000" height="1000" class="ghost3" preserveAspectRatio="none"/>` : ''}
      <g id="stPcs">${S.pcs.map((p, i) => `<svg x="${p.x + p.dx}" y="${p.y + p.dy}" width="${p.w}" height="${p.h}" viewBox="${p.x} ${p.y} ${p.w} ${p.h}" data-i="${i}" style="--tc:${TIERC[D().assets[p.ai].t] || '#A48A65'}"><use href="#stB"/><rect class="ol" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}"/></svg>`).join('')}</g><g id="stSel"></g></svg>`;

    /* ---- panels ---- */
    const left = () => {
      const d = D(), tiers = [...new Set(d.assets.map((a) => a.t))], list = d.assets.map((a, i) => [a, i]).filter(([a]) => S.tier === 'all' || a.t === S.tier);
      $('#stL').innerHTML = `<div class="sto-ah"><b>${d.assets.length}</b><span>أصلًا معتمدًا<small>${d.assets.reduce((s, a) => s + a.c, 0)} تكرارًا في التكوين</small></span></div>
        <div class="sto-tf">${[['all', 'الكل'], ...tiers.map((t) => [t, t])].map(([v, t]) => `<button type="button" data-tier="${v}" class="${v === S.tier ? 'on' : ''}">${t}</button>`).join('')}</div>
        <div class="sto-ag">${list.map(([a, i]) => { const st = S.view === 'd' ? mkSt() : null, cl = st ? (a.n === st.a1 ? 'on' : a.n === st.a2 ? 'on2' : '') : i === S.sel ? 'on' : '';
          return `<button type="button" data-a="${i}" class="${cl}"${st && a.t === 'أرضية' ? ' disabled' : ''} title="${esc(a.n)} · ${a.c}"><span class="sto-th">${a.th}</span><i>${a.c}</i></button>`; }).join('')}</div>
        <div class="sto-acard" id="stAc">${S.view === 'd' ? `<small>${S.slot === 'a1' ? 'اختر الأصل الرئيسي للمنتج' : 'اختر الأصل المساند للمنتج'}؛ الأرضيات لا تُستخدم منفردة.</small>` : S.sel >= 0 ? `<b>${esc(d.assets[S.sel].n)}</b><small>${esc(d.assets[S.sel].t)} · ${d.assets[S.sel].c} ${d.assets[S.sel].c > 10 ? 'تكرارًا' : 'تكرارات'}</small>` : '<small>اختر أصلًا لرؤية موضعه وتكراراته</small>'}</div>`;
    };
    const seg2 = (name, opts, cur) => `<div class="st-seg" data-seg="${name}">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === cur ? 'on' : ''}" aria-pressed="${v === cur}">${t}</button>`).join('')}</div>`;
    const right = () => {
      const d = D(), single = S.rep === 'one';
      const sch = '';
      let ctx = '';
      void single;
      if (S.view === 'd') ctx = mkRight();
      else if (S.view === '2') ctx = `<div class="st-grp"><p class="st-h">العنصر المحدد</p><div id="stInfo"></div></div>
        <div class="st-grp"><p class="st-h">التحديد</p>${seg2('all', [['1', 'كل التكرارات'], ['0', 'نسخة واحدة']], S.all ? '1' : '0')}<small>اسحب العنصر المحدد لتحريكه كما في برامج الرسم المتجه.</small></div>
        <div class="st-grp"><p class="st-h">الأوامر</p><div class="sto-cmd"><button type="button" data-cmd="explode">تفكيك</button><button type="button" data-cmd="reset">إعادة التركيب</button></div></div>`;
      else if (S.view === '3') { const cnt = {}; S.pcs.forEach((p) => { const t = d.assets[p.ai].t; cnt[t] = (cnt[t] || 0) + 1; });
        ctx = `<div class="st-grp"><p class="st-h">التباعد</p><label class="sto-rg">المسافة<input type="range" min="0" max="100" value="${Math.round(S.ex * 100 / 0.6)}" data-r="ex"><output>${Math.round(S.ex * 100 / 0.6)}%</output></label><small>باعد العناصر لترى كيف تُبنى طبقات التكوين.</small></div>
        <div class="st-grp"><p class="st-h">مكونات البنية</p><ul class="sto-leg">${Object.entries(cnt).map(([t, n]) => `<li><i style="background:${TIERC[t]}"></i>${t}<b>${n}</b></li>`).join('')}<li><i class="tot"></i>أصول مستقلة<b>${new Set(S.pcs.map((p) => p.ai)).size}</b></li></ul></div>`; }
      else ctx = `<div class="st-grp"><p class="st-h">سلامة التركيب</p><div id="stLg"></div></div>
        <div class="st-grp"><p class="st-h">الأوامر</p><div class="sto-cmd"><button type="button" data-cmd="shuffle">بعثرة عناصر</button><button type="button" data-cmd="reset">إعادة</button></div><small>اسحب أي عنصر خارج موضعه: يُرصد مخالفًا لقاعدة الموضع. أعده قرب موضعه فيلتصق به.</small></div>`;
      $('#stR').innerHTML = sch + ctx + `<div class="st-grp st-chk"><p class="st-h">التحقق الفوري</p><ul class="sto-vl" id="stVl"></ul></div>`;
      if (S.view === '2') drawSel(); if (S.view === '4') drawLogic();
    };
    const drawChecks = () => {
      const d = D(), moved = S.pcs.filter((p) => Math.hypot(p.dx, p.dy) > 1).length; let v;
      if (S.view === 'd' && mkShowOn()) v = [['rv', 'نموذج عرض للعميل: صورة توضيحية مولّدة'], ['rv', 'زخارفها ليست من مكتبة نَسَق ولا قابلة للتتبع إليها'], ['rv', 'لا تُعد أصلًا تراثيًا ولا مخرجًا من المحرك'], DYN(S.prod) ? ['ok', 'اختر تكوينًا منتقى لرؤية القالب الديناميكي'] : ['ok', 'نموذج عرض فقط: لا قالب ديناميكي لهذا المنتج بعد']];
      else if (S.view === 'd' && mkAll()) v = [['ok', 'خمسة قوالب ديناميكية من أصول مكتبة نَسَق'], ['ok', 'هندسة الأصول دون تعديل'], ['rv', 'ألوان العرض ليست قيمًا صبغية'], ['rv', 'محاكاة بصرية للعرض، وليست ملفًا جاهزًا للتصنيع']];
      else if (S.view === 'd') { const st = mkSt();
        v = [['ok', `الأصول من مكتبة نَسَق: ${st.a1}${st.a2 && st.a2 !== st.a1 ? ' · ' + st.a2 : ''}`], ['ok', 'هندسة الأصل دون تعديل: إزاحة ودوران وتحجيم موحد وانعكاس'],
          st.auto ? ['rv', 'تكوين آلي: لم يُنتقَ لهذه المدرسة بعد'] : st.pi < 0 ? ['rv', 'تكوين معدّل: يحتاج مراجعة قبل الاعتماد'] : ['ok', 'تكوين منتقى ومدروس مسبقًا'],
          [st.col === 'school' ? 'rv' : 'ok', st.col === 'school' ? 'ألوان العرض ليست قيمًا صبغية' : st.col === 'tone' ? 'لون على لون من الخامة' : 'ألوان هوية نَسَق'], ['rv', 'محاكاة بصرية للعرض، وليست ملفًا جاهزًا للتصنيع']]; }
      else if (S.view === '2') v = [['ok', `${S.pcs.length} عنصرًا قابلًا للتحديد`], [moved ? 'rv' : 'ok', moved ? `${moved} عنصرًا محرّكًا في نسخة العمل` : 'التكوين في وضعه المعتمد'], ['ok', 'المرجع المجمد لم يتغير']];
      else if (S.view === '3') v = [['ok', `${new Set(S.pcs.map((p) => p.ai)).size} أصلًا مستقلًا`], ['ok', `${S.pcs.length} موضعًا في البنية`]];
      else v = [[moved ? 'no' : 'ok', moved ? `${moved} مخالفة لقاعدة الموضع` : 'لا مخالفات للموضع'], ['ok', 'الأصول دون تعديل في هندستها']];
      $('#stVl').innerHTML = v.map(([c, t]) => `<li class="${c}"><i aria-hidden="true">${c === 'ok' ? '✓' : '!'}</i>${esc(t)}</li>`).join('');
      const ok = v.every(([c]) => c === 'ok'), st = $('#stState'); st.textContent = ok ? (S.view === 'd' ? 'معتمد' : 'سليم') : S.view === '4' ? 'مخالفة' : 'معاينة'; st.className = 'st-ok' + (ok ? '' : S.view === '4' ? ' no' : ' rv');
    };
    const draw = () => {
      const d = D();
      $('#stFile').textContent = S.view === 'd' ? `${SN[S.k].name} · ${PRODS().find((x) => x[0] === S.prod)[1]} · ${mkSt().pi < 0 ? 'تكوين معدّل' : mkSt().nm}` : `${SN[S.k].name} · ${S.p === 0 ? 'التكوين الأساسي' : 'التنويع ' + S.p} · ${VIEWS.find((x) => x[0] === S.view)[1]}`;
      $('#stZ').textContent = S.zoom + '%';
      $$('.sto-views button', ST).forEach((b) => b.classList.toggle('on', b.dataset.view === S.view));
      $('#stSch').innerHTML = ORD.map((k) => `<button type="button" data-k="${k}" class="${k === S.k ? 'on' : ''}" title="${esc(SN[k].name)}" aria-label="${esc(SN[k].name)}">${sIc(k)}</button>`).join('') + `<b class="sto-sn">${esc(SN[S.k].name)}</b>`;
      $('#stPr').innerHTML = S.view === 'd' ? PRODS().map(([v, t]) => `<button type="button" data-prod="${v}" class="${v === S.prod ? 'on' : ''}">${t}</button>`).join('') : `<span class="sto-hint">${{ 2: 'حدد أي عنصر واسحبه', 3: 'باعد الطبقات لترى البنية', 4: 'حرّك عنصرًا واختبر القواعد' }[S.view]}</span>`;
      const stage = $('#stStage'); stage.style.setProperty('--zoom', S.zoom / 100);
      stage.innerHTML = `<div class="sto-zoom">${S.view === 'd' ? mkScene() : editor()}</div>`;
      stage.classList.toggle('ed', S.view !== 'd');
      $('#stRul').textContent = S.view === 'd' ? RUL[S.prod] : '1000 وحدة';
      $('#stStn').innerHTML = d.steps.map((t, i) => `<button type="button" data-step="${i}" class="${i === S.step ? 'on' : ''}" title="${esc(t)}">${i + 1}</button>`).join('');
      $('#stStx').textContent = d.steps[S.step] || '';
      $('#stPats').classList.toggle('sm-pres', S.view === 'd');
      if (S.view === 'd') $('#stPats').innerHTML = mkPresets(); else $('#stPats').innerHTML = [0, 1, 2, 3, 4].map((p) => `<button type="button" data-p="${p}" class="${p === S.p ? 'on' : ''}"${S.view !== 'd' && p ? ' disabled' : ''} title="${esc(p === 0 ? 'التكوين الأساسي' : d.variants[p - 1])}"><img src="${M()}${p === 0 ? 'design' : 'variant-' + p}-t.jpg" alt=""><span>${p === 0 ? 'الأساس' : p}</span></button>`).join('');
      left(); right(); if (S.view !== 'd') placePieces(); drawChecks();
    };

    /* ---- events ---- */
    ST.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || !ST.contains(b) || b.disabled) return;
      const ds = b.dataset;
      if (ds.k) { S.k = ds.k; S.sel = -1; S.tier = 'all'; S.step = 0; if (!PRODS().some((x) => x[0] === S.prod)) S.prod = PRODS()[0][0]; buildPieces(); }
      else if (ds.p) S.p = +ds.p;
      else if (ds.view) { S.view = ds.view; S.bt = S.view === 'd' ? 'pats' : 'assets'; S.selP = []; if (S.view !== 'd' && S.p) { S.p = 0; toast('التفكيك والبنية والمنطق تعمل على التكوين الأساسي'); } S.pcs.forEach((p) => { p.dx = 0; p.dy = 0; }); S.ex = 0; S.log = []; }
      else if (ds.prod) S.prod = ds.prod;
      else if (ds.bt) { S.bt = ds.bt; $$('.sto-btabs button', ST).forEach((x) => x.classList.toggle('on', x === b)); $$('.sto-bp', ST).forEach((x) => { x.hidden = x.dataset.bp !== S.bt; }); return; }
      else if (ds.tier) S.tier = ds.tier;
      else if (ds.step) { S.step = +ds.step; $$('#stStn button', ST).forEach((x) => x.classList.toggle('on', x === b)); $('#stStx').textContent = D().steps[S.step]; return; }
      else if (ds.z) { S.zoom = Math.max(60, Math.min(200, S.zoom + (ds.z === '+' ? 20 : -20))); $('#stStage').style.setProperty('--zoom', S.zoom / 100); $('#stZ').textContent = S.zoom + '%'; return; }
      else if (ds.pre === 'show') { S.shi[shKey()] = +(ds.i || 0); S.show[shKey()] = true; }
      else if (ds.pre === 'dyn') { S.show[shKey()] = false; }
      else if (ds.pre) { S.show[S.k + ':' + S.prod] = false; const p = MK.presets(S.k, D().assets, S.prod)[+ds.pre]; S.mk[S.k + ':' + S.prod] = { ...p, pi: +ds.pre }; }
      else if (ds.slot) S.slot = ds.slot;
      else if (ds.mat) { const st = mkSt(); st.mat = ds.mat; st.pi = -1; }
      else if (b.closest('[data-mkseg]')) { const st = mkSt(), g = b.closest('[data-mkseg]').dataset.mkseg; st[g] = g === 'pres' ? +ds.v : ds.v; st.pi = -1; }
      else if (ds.a) {
        const i = +ds.a;
        if (S.view === 'd') { const st = mkSt(), a = D().assets[i]; if (a.t === 'أرضية') return; st[S.slot] = a.n; st.pi = -1; }
        else { S.sel = S.sel === i ? -1 : i; S.selP = S.sel >= 0 ? S.pcs.map((p, k) => [p, k]).filter(([p]) => p.ai === S.sel).map(([, k]) => k) : []; left(); drawSel(); if (S.sel >= 0 && !S.selP.length) toast('هذا الأصل تجميع من أصول أخرى'); return; }
      }
      else if (ds.cmd) {
        if (ds.cmd === 'explode') tween(explodeT(0.42));
        else if (ds.cmd === 'reset') { S.log.push(['ok', 'أعيد التكوين إلى وضعه المعتمد']); tween(S.pcs.map(() => [0, 0])); }
        else if (ds.cmd === 'shuffle') {
          const big = S.pcs.map((p, i) => [p, i]).filter(([p]) => p.w * p.h > 900).sort(() => Math.random() - 0.5).slice(0, 5);
          const tg = S.pcs.map((p) => [p.dx, p.dy]); big.forEach(([p, i]) => { tg[i] = [(Math.random() - 0.5) * 360, (Math.random() - 0.5) * 360]; });
          S.log.push(['no', `بُعثرت ${big.length} عناصر: مخالفة لقاعدة الموضع`]); tween(tg);
        }
        return;
      }
      else if (ds.x) { toast(`ملف ${ds.x} يُصدَّر من الاستوديو بعد التحقق من التكوين`); return; }
      else if (b.closest('[data-seg]')) { const g = b.closest('[data-seg]').dataset.seg; if (g === 'all') { S.all = ds.v === '1'; right(); drawChecks(); return; } S[g] = ds.v; }
      else return;
      draw();
    });
    ST.addEventListener('input', (e) => {
      const r = e.target.dataset.r; if (!r) return; const v = +e.target.value;
      if (r === 'ex') { S.ex = v / 100 * 0.6; e.target.nextElementSibling.textContent = v + '%'; const t = explodeT(S.ex); S.pcs.forEach((p, i) => { p.dx = t[i][0]; p.dy = t[i][1]; }); placePieces(); return; }
      if (r === 'mksize' || r === 'mkdens') { const st = mkSt(); st[r === 'mksize' ? 'size' : 'dens'] = v; st.pi = -1; e.target.nextElementSibling.textContent = r === 'mksize' ? v + '%' : v;
        $('#stStage .sto-zoom').innerHTML = mkScene(); $('#stPats').innerHTML = mkPresets(); $('#stFile').textContent = `${SN[S.k].name} · ${PRODS().find((x) => x[0] === S.prod)[1]} · تكوين معدّل`; drawChecks(); return; }
      S[r] = v; e.target.nextElementSibling.textContent = r === 'n' ? `${v} × ${v}` : v + '%';
      $('#stStage .sto-zoom').innerHTML = mkScene(); drawChecks();
    });
    // drag pieces
    let drag = null;
    ST.addEventListener('pointerdown', (e) => {
      const el = e.target.closest('#stPcs > svg'); if (!el || S.view === '3') return;
      e.preventDefault(); const i = +el.dataset.i, p = S.pcs[i];
      if (!S.selP.includes(i)) { S.sel = p.ai; S.selP = S.view === '2' && S.all ? S.pcs.map((q, k) => [q, k]).filter(([q]) => q.ai === p.ai).map(([, k]) => k) : [i]; if (S.view === '4') S.selP = [i]; left(); }
      const svg = $('#stEd'), r = svg.getBoundingClientRect();
      drag = { x0: e.clientX, y0: e.clientY, k: 1000 / r.width, st: S.selP.map((k) => [S.pcs[k].dx, S.pcs[k].dy]) };
      svg.setPointerCapture(e.pointerId); drawSel();
    });
    ST.addEventListener('pointermove', (e) => {
      if (!drag) return; const dx = (e.clientX - drag.x0) * drag.k, dy = (e.clientY - drag.y0) * drag.k;
      S.selP.forEach((k, n) => { S.pcs[k].dx = drag.st[n][0] + dx; S.pcs[k].dy = drag.st[n][1] + dy; }); placePieces();
    });
    const end = () => {
      if (!drag) return; drag = null;
      if (S.view === '4') S.selP.forEach((k) => { const p = S.pcs[k], a = D().assets[p.ai];
        if (Math.hypot(p.dx, p.dy) < 22) { const was = Math.hypot(p.dx, p.dy) > 1; p.dx = 0; p.dy = 0; if (was) S.log.push(['ok', `«${a.n}» عاد إلى موضعه`]); }
        else S.log.push(['no', `«${a.n}» خارج موضعه في البنية`]); });
      placePieces(); drawChecks();
    };
    ST.addEventListener('pointerup', end); ST.addEventListener('pointercancel', end);
    buildPieces(); draw();
  }

  /* ---------------- API console ---------------- */
  const AP = $('#apic');
  if (AP) {
    const EP = [
      ['الأصول', 'GET', '/v1/schools', 'قائمة المدارس'], ['الأصول', 'GET', '/v1/schools/{school}/assets', 'أصول مدرسة'],
      ['الأصول', 'GET', '/v1/schools/{school}/structure', 'بنية التكوين'], ['الأصول', 'GET', '/v1/tracks', 'المسارات'],
      ['التوليد', 'POST', '/v1/compositions', 'توليد تكوين'], ['التوليد', 'POST', '/v1/adapt', 'تكييف لمنتج'], ['التحقق', 'POST', '/v1/verify', 'فحص تصميم']];
    const A = { e: 4, k: 'sadu', tab: 'req', busy: false, res: null };
    const hid = () => Math.random().toString(16).slice(2, 10);
    const body = () => {
      const p = EP[A.e][2];
      if (p === '/v1/compositions') return { school: A.k, base: 'approved-reference', variant: 2, constraints: { symmetry: 'rotation', density: 0.62, palette: 'school' }, target: { product: 'cover', width_cm: 21 }, output: ['svg', 'pdf'] };
      if (p === '/v1/adapt') return { composition: 'cmp_…', product: 'wall', size: { width_cm: 300, height_cm: 240 }, material: 'gypsum' };
      if (p === '/v1/verify') return { school: A.k, design: 'upload.svg', report: 'full' };
      return null;
    };
    const respond = () => {
      const p = EP[A.e][2], d = DATA.schools[A.k];
      if (p === '/v1/schools') return { count: ORD.length, data: ORD.map((k) => ({ id: k, name: SN[k].name, assets: DATA.schools[k].assets.length, variants: DATA.schools[k].variants.length })) };
      if (p.endsWith('/assets')) return { school: A.k, total: d.assets.length, data: d.assets.slice(0, 4).map((a, i) => ({ index: i, name: a.n, type: a.t, instances: a.c, formats: ['svg', 'pdf'] })), next: '?offset=4' };
      if (p.endsWith('/structure')) return { school: A.k, layers: d.layers, steps: d.steps };
      if (p === '/v1/tracks') return { count: TRACKS.length, data: TRACKS.map((t) => ({ id: t.key, name: t.name })) };
      if (p === '/v1/compositions') return { id: 'cmp_' + hid(), status: 'completed', school: A.k, variant: 2, assets_used: d.assets.length, verification: { result: 'compliant', score: 94, human_review: 'not_required' }, provenance: { reference: 'frozen', sources: 'documented' }, files: { svg: '…', pdf: '…' } };
      if (p === '/v1/adapt') return { id: 'adp_' + hid(), product: 'wall', tiles: { columns: 6, rows: 5 }, scale: 1.4, verification: { result: 'compliant' }, files: { dxf: '…', pdf: '…' } };
      return { school: A.k, score: 89, class: 'generated_compliant', dimensions: { assets: 100, geometry: 96, composition: 88, color: 92, context: 70 }, human_review: ['context'], note: 'rule compliance is not proof of historical authenticity' };
    };
    const hl = (o) => esc(JSON.stringify(o, null, 2)).replace(/(&quot;[^&]*?&quot;)(\s*:)/g, '<b class="k">$1</b>$2').replace(/:\s(&quot;.*?&quot;)/g, ': <s>$1</s>').replace(/:\s(-?\d+\.?\d*)/g, ': <u>$1</u>');
    const path = () => EP[A.e][2].replace('{school}', A.k);
    const code = (lang) => {
      const [, m] = EP[A.e], b = body(), u = '{BASE_URL}' + path();
      if (lang === 'curl') return `curl -X ${m} "${u}" \\\n  -H "Authorization: Bearer $NASAQ_KEY"` + (b ? ` \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(b)}'` : '');
      if (lang === 'js') return `const res = await fetch("${u}", {\n  method: "${m}",\n  headers: { Authorization: \`Bearer \${NASAQ_KEY}\`${b ? ', "Content-Type": "application/json"' : ''} }${b ? ',\n  body: JSON.stringify(' + JSON.stringify(b, null, 2).replace(/\n/g, '\n  ') + ')' : ''}\n});\nconst data = JSON.parse(await res.text());`;
      return `import json, requests\n\nres = requests.${m.toLowerCase()}(\n    "${u}",\n    headers={"Authorization": f"Bearer {NASAQ_KEY}"}${b ? ',\n    json=' + JSON.stringify(b) : ''}\n)\ndata = json.loads(res.text)`;
    };
    AP.innerHTML = `<div class="ap-top"><b>NASAQ API</b><span>v1</span><i class="ap-env">بيئة تجريبية</i><em>مثال توضيحي</em></div>
      <div class="ap-body"><aside class="ap-ep" id="apEp"></aside><div class="ap-main2">
        <div class="ap-line"><span class="ap-m" id="apM"></span><code id="apP" dir="ltr"></code><select id="apK" aria-label="المدرسة">${ORD.map((k) => `<option value="${k}">${esc(SN[k].name)}</option>`).join('')}</select><button type="button" class="ap-send" id="apSend">إرسال</button></div>
        <div class="ap-tabs" role="tablist">${[['req', 'الطلب'], ['curl', 'cURL'], ['js', 'JavaScript'], ['py', 'Python']].map(([v, t]) => `<button type="button" role="tab" data-t="${v}">${t}</button>`).join('')}</div>
        <div class="ap-panes"><pre dir="ltr" id="apReq"></pre><div class="ap-res"><div class="ap-st" id="apSt"></div><pre dir="ltr" id="apRes"></pre></div></div></div></div>`;
    const drawA = () => {
      let g = ''; $('#apEp').innerHTML = EP.map(([gr, m, p, d], i) => (gr !== g ? `<p>${(g = gr)}</p>` : '') + `<button type="button" data-e="${i}" class="${i === A.e ? 'on' : ''}"><i class="${m === 'GET' ? 'g' : 'p'}">${m}</i><span dir="ltr">${p.replace('/v1', '')}</span><small>${d}</small></button>`).join('');
      $('#apM').textContent = EP[A.e][1]; $('#apM').className = 'ap-m ' + (EP[A.e][1] === 'GET' ? 'g' : 'p');
      $('#apP').textContent = path(); $('#apK').value = A.k;
      $('#apK').hidden = !(EP[A.e][2].includes('{school}') || ['/v1/compositions', '/v1/verify'].includes(EP[A.e][2]));
      $$('.ap-tabs button', AP).forEach((b) => b.classList.toggle('on', b.dataset.t === A.tab));
      const b = body();
      $('#apReq').innerHTML = A.tab === 'req' ? `<b class="k">${EP[A.e][1]}</b> ${esc(path())}\n<s>Authorization:</s> Bearer ••••••••${b ? '\n<s>Content-Type:</s> application/json\n\n' + hl(b) : ''}` : esc(code(A.tab));
      if (A.busy) { $('#apSt').innerHTML = '<span class="ap-spin"></span> جارٍ الإرسال…'; $('#apRes').innerHTML = ''; }
      else if (A.res) { $('#apSt').innerHTML = `<b class="ok">${A.res.code}</b><span>${A.res.ms} ms</span><span>${A.res.kb} KB</span>`; $('#apRes').innerHTML = hl(A.res.o); }
      else { $('#apSt').innerHTML = '<span>اضغط «إرسال» لتنفيذ الطلب</span>'; $('#apRes').innerHTML = ''; }
    };
    const send = () => {
      if (A.busy) return; A.busy = true; drawA();
      const ms = 120 + Math.round(Math.random() * 360);
      setTimeout(() => { const o = respond(); A.busy = false; A.res = { o, ms, kb: (JSON.stringify(o).length / 1024).toFixed(1), code: EP[A.e][1] === 'POST' && EP[A.e][2] !== '/v1/verify' ? '201 Created' : '200 OK' }; drawA(); }, ms);
    };
    AP.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.e) { A.e = +b.dataset.e; A.res = null; drawA(); send(); }
      else if (b.dataset.t) { A.tab = b.dataset.t; drawA(); }
      else if (b.id === 'apSend') send();
    });
    $('#apK').addEventListener('change', (e) => { A.k = e.target.value; A.res = null; drawA(); send(); });
    drawA(); send();
  }

  /* ---------------- verification card ---------------- */
  const VF = $('#vfy');
  if (VF) {
    const CLS = ['أصل تراثي موثق', 'إعادة إنتاج رقمية لأصل موثق', 'تصميم مولّد متوافق مع قواعد موثقة', 'تصميم معاصر مستوحى من التراث', 'تصميم غير متوافق', 'أدلة غير كافية للتحقق'];
    const DIM = [['الأصول', 'العناصر من المكتبة المعتمدة دون تعديل في هندستها'], ['الهندسة', 'النسب والزوايا والتناظر ضمن القواعد الإلزامية'], ['التركيب', 'ترتيب الحقول والحواشي والإيقاع ضمن القواعد الشائعة'], ['اللون', 'الألوان ضمن مفتاح المدرسة، والتباين ضمن الحد'], ['السياق', 'الاستخدام المقترح مقابل الضوابط الثقافية الموثقة']];
    const SMP = [
      { t: 'تصميم مستورد', img: (k) => `media/${k}/design-t.jpg`, f: 'hue-rotate(150deg) saturate(1.5)', d: [100, 86, 70, 28, 55], cls: 3, ev: ['الأصول معروفة لكن الألوان خارج مفتاح المدرسة', 'الإيقاع مخالف لقاعدة الحواشي', 'يُصنف تصميمًا معاصرًا مستوحى، لا تكوينًا متوافقًا'] },
      { t: 'تكوين مولّد', img: (k) => `media/${k}/variant-2-t.jpg`, f: '', d: [100, 96, 90, 94, 72], cls: 2, ev: ['تنويع ضمن المعاملات المعتمدة للمدرسة', 'التركيب ضمن القواعد الشائعة', 'بُعد السياق يُحال إلى خبير قبل الاستخدام التجاري'] },
      { t: 'إعادة إنتاج للمرجع', img: (k) => `media/${k}/design-t.jpg`, f: '', d: [100, 100, 100, 100, 100], cls: 1, ev: ['كل العناصر مطابقة للمرجع المجمد', 'لا تعديل في الهندسة أو الألوان', 'المصدر موثق برقم الصفحة والشكل'] }
    ];
    const V = { k: 'sadu', s: 1 };
    const x2 = (k, m) => m.img(k).replace('-t.jpg', '.jpg');
    const score = (d) => Math.round(d[0] * 0.2 + d[1] * 0.25 + d[2] * 0.2 + d[3] * 0.2 + d[4] * 0.15);
    const lvl = (v) => v >= 90 ? ['ok', 'متوافق'] : v >= 65 ? ['rv', 'يحتاج مراجعة'] : ['no', 'مخالف'];
    const drawV = () => {
      const m = SMP[V.s], sc = score(m.d), [gc, gt] = sc >= 95 ? ['ok', 'متوافق'] : sc >= 80 ? ['rv', 'متوافق مع ملاحظات'] : ['no', 'غير متوافق مع القواعد'], C = 2 * Math.PI * 70;
      VF.innerHTML = `<div class="vf-top"><div class="vf-tl"><p class="st-h">بطاقة تحقق رقمية</p><div class="vf-row1"><div class="vf-sch">${ORD.map((k) => `<button type="button" data-k="${k}" class="${k === V.k ? 'on' : ''}" title="${esc(SN[k].name)}" aria-label="${esc(SN[k].name)}">${sIc(k)}</button>`).join('')}</div><b class="vf-cur">${esc(SN[V.k].name)} · ${m.t}</b></div></div><em class="vf-demo">مثال توضيحي · الأرقام للعرض</em></div>
      <div class="vf-pick"><div class="vf-smp">${SMP.map((x, i) => `<button type="button" data-s="${i}" class="${i === V.s ? 'on' : ''}"><b class="vf-sn">${i + 1}</b><img src="${x.img(V.k)}" alt="" style="filter:${x.f || 'none'}"><span>${x.t}</span></button>`).join('<i class="vf-ar" aria-hidden="true"></i>')}</div>
        </div>
      <div class="vf-main"><div class="vf-gauge ${gc}"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="70" class="tr"/><circle cx="80" cy="80" r="70" class="vl" style="stroke-dasharray:${C};stroke-dashoffset:${C}" data-off="${C * (1 - sc / 100)}"/>${Array.from({ length: 40 }, (_, i) => `<line x1="80" y1="4" x2="80" y2="${i % 5 ? 8 : 12}" transform="rotate(${i * 9} 80 80)"/>`).join('')}</svg>
          <div class="vf-num"><b data-to="${sc}">0</b><small>من 100</small></div><p class="vf-gt">${gt}</p></div>
        <div class="vf-dims">${DIM.map(([a, b], i) => { const [c, t] = lvl(m.d[i]); return `<div class="vf-d"><div class="vf-dt"><b>${a}</b><span class="${c}">${t}</span><em>${m.d[i]}</em></div><small>${b}</small><i style="--v:0%" data-v="${m.d[i]}%"></i></div>`; }).join('')}</div>
        <div class="vf-art"><div class="vf-img"><img src="${x2(V.k, m)}" alt="" style="filter:${m.f || 'none'};transform:${m.tf || 'none'}"></div><p class="vf-cls1"><span>تصنيف المخرج</span><b>${CLS[m.cls]}</b></p></div></div>
      <p class="vf-note">لا يُعد التوافق مع القواعد إثباتًا للأصالة التاريخية.</p>`;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const c = $('.vl', VF); c.style.strokeDashoffset = c.dataset.off;
        $$('.vf-d i', VF).forEach((x) => x.style.setProperty('--v', x.dataset.v));
        const n = $('.vf-num b', VF), to = +n.dataset.to, t0 = performance.now();
        const step = (t) => { const p = Math.min(1, (t - t0) / 900); n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      }));
    };
    VF.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) V.k = b.dataset.k; else if (b.dataset.s) V.s = +b.dataset.s; else return; drawV(); });
    let seen = false; const io = new IntersectionObserver((es) => { if (es[0].isIntersecting && !seen) { seen = true; drawV(); } }, { threshold: 0.25 }); io.observe(VF);
    drawV();
  }

  /* ---------------- education examples (v5, founder 08:07) ----------------
     Five schools × five sectors. Fixed popup: header (title, school switcher, the example's options), right pane (a third, fixed, no scrolling),
     view (two thirds) with a footer bar for actions. Curriculum references are as listed in the published curriculum index (sahl.io) and
     still need confirming against the official books. All measurements come from the schools' published asset data. */
  const DL = $('#lnDlg');
  if (DL) {
    const SD = (k) => DATA.schools[k];
    const asset = (k, n) => SD(k).assets.find((a) => a.n === n);
    const inner = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    const vb = (svg) => (svg.match(/viewBox="([^"]+)"/) || [])[1];
    const f1 = (v) => (+v).toFixed(1), f2 = (v) => (+v).toFixed(2);
    const qa = (q, a) => `<div class="lx-q1"><p>${q}</p><details><summary>الحل</summary><p>${a}</p></details></div>`;
    const piece = (k, [x, y, w, h], cls = '', tf = '') => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" class="${cls}"${tf ? ` style="${tf}"` : ''}><use href="#lxB_${k}"/></svg>`;
    const baseDef = (k) => `<defs><image id="lxB_${k}" href="media/${k}/design-e.jpg" width="1000" height="1000" preserveAspectRatio="none"/></defs>`;
    const ORDX = ['qatt', 'sadu', 'hijazi', 'najdi', 'ahsa'];
    let ctx = null; // current example state

    const shell = (ic, sec, title) => `<header class="ln-h lx-h"><span class="svi">${IC(ic)}</span><div class="lx-ht0"><p class="st-h">${sec} · مثال تطبيقي</p><h3 id="lnT">${esc(title)}</h3></div>
      <div class="lx-hc"><div class="lx-sch" id="lxSch"></div><div class="lx-ht" id="lxOpt" role="tablist"></div></div><button type="button" class="ln-x" aria-label="إغلاق">×</button></header>
      <div class="lx-frame"><aside class="lx-pane" id="lxPane"></aside><div class="lx-view"><div class="lx-vbox" id="lxV"></div><div class="lx-vbar" id="lxF"></div></div></div>`;
    const render = () => {
      const c = ctx, it = c.items[c.k];
      $('#lxSch').innerHTML = c.order.map((k) => `<button type="button" data-sk="${k}" class="${k === c.k ? 'on' : ''}" title="${esc(SN[k].name)}">${sIc(k)}<span>${esc(c.items[k].tag || SN[k].name)}</span></button>`).join('');
      const opts = it.opts || [];
      $('#lxOpt').innerHTML = opts.map((t, i) => `<button type="button" data-o="${i}" class="${i === c.o ? 'on' : ''}">${t}</button>`).join('');
      $('#lxOpt').hidden = !opts.length;
      $('#lnT').textContent = it.title;
      const r = it.draw(c.o, c);
      $('#lxPane').innerHTML = r.pane; $('#lxV').innerHTML = r.view; $('#lxF').innerHTML = r.foot || '';
      const NS = 'http://www.w3.org/2000/svg';
      $$('#lxV .lx-pl > svg[viewBox]', DL).forEach((sv, n) => { const [x, y, w, h] = sv.getAttribute('viewBox').split(/[\s,]+/); const cp = document.createElementNS(NS, 'clipPath'); cp.id = 'lxc' + n; const r0 = document.createElementNS(NS, 'rect'); Object.entries({ x, y, width: w, height: h }).forEach(([a, b]) => r0.setAttribute(a, b)); cp.append(r0); const g = document.createElementNS(NS, 'g'); g.setAttribute('clip-path', `url(#lxc${n})`); [...sv.childNodes].forEach((c) => g.append(c)); const df = document.createElementNS(NS, 'defs'); df.append(cp); sv.append(df, g); });
      if (r.after) r.after();
    };
    const open = (cfg) => {
      ctx = { ...cfg, k: cfg.start || cfg.order[0], o: 0 };
      $('#lnBody').innerHTML = shell(cfg.ic, cfg.sec, '');
      DL.showModal(); render();
    };
    const playBtn = (label = 'طبّق') => `<button type="button" class="lx-play" id="lxPlay">${label}</button>`;
    const bindPlay = (on1 = 'طبّق', on2 = 'إعادة', sel = '#lxV .lx-stage') => { const b = $('#lxPlay'); if (!b) return; let on = false; b.addEventListener('click', () => { on = !on; $$(sel, DL).forEach((s) => s.classList.toggle('on', on)); b.textContent = on ? on2 : on1; }); };
    const lab = (x, y, t, W, H, x0 = 0, y0 = 0, c = '') => `<span class="lx-lb ${c}" style="left:${(x - x0) / W * 100}%;top:${(y - y0) / H * 100}%">${t}</span>`;
    const refBox = (grade, book, ch) => `<div class="lx-ref2"><span>الدرس في المنهج</span><b>${book} · ${grade}</b><small>${ch}</small></div>`;

    /* ======================= 1. GENERAL EDUCATION: five grades, five schools ======================= */
    const MATH = {};
    { // qatt · grade 8 · transformations
      const bint = asset('qatt', 'البنت (مثلث بشجرته)'), side = asset('qatt', 'خطوط المثالث (جانب)'), B = bint.b.slice(0, 7), dx = +(B[1][0] - B[0][0]).toFixed(1), apex = +(B[0][0] + B[0][2] / 2).toFixed(1), gB = inner(bint.th), gS = inner(side.th), gR = inner(asset('qatt', 'معين النقاط الأربع').th);
      const L = [
        ['5-5', 'التماثل', 'للشكل محور تماثل إذا انطبق نصفاه عند طيّه حول مستقيم.', `محور تماثل البنت رأسي يمر بقمتها عند x = ${apex}.`, `(x , y) → (${f1(2 * apex)} − x , y)`, 'كم محور تماثل للبنت؟', 'محور واحد رأسي يمر بقمتها.'],
        ['5-6', 'الانعكاس', 'صورة مرآة للشكل حول مستقيم، والمسافة من المستقيم محفوظة.', `انعكاس البنت الأولى حول x = 500 يقع عند ${f1(1000 - apex)}، موضع البنت السابعة.`, '(x , y) → (1000 − x , y)', `أين صورة قمة البنت الثانية (${f1(apex + dx)})؟`, `${f1(1000 - apex - dx)}، قمة البنت السادسة.`],
        ['5-7', 'الانسحاب', 'نقل الشكل مسافة ثابتة في اتجاه ثابت دون تدوير أو قلب.', `كل بنت هي الأولى بعد انسحاب أفقي ${dx} وحدة.`, `(x , y) → (x + ${dx} , y)`, `قمة الأولى ${apex}. أين قمة الرابعة؟`, `${apex} + 3 × ${dx} = ${f1(apex + 3 * dx)}`],
        ['5-8', 'الدوران', 'تدوير الشكل بزاوية ثابتة حول نقطة ثابتة.', 'خطوط الإطار العلوية ومعين الركن تدور 90° حول مركز التصميم (500، 500) فتنطبق على خطوط الجانب ومعين الركن المقابل.', '(x , y) → (1000 − y , x)', 'كم دورانًا بزاوية 90° يعيد الخط إلى موضعه؟', '4 دورانات (360°).']];
      MATH.qatt = { tag: 'ثاني متوسط', title: 'التحويلات الهندسية على القط العسيري', opts: L.map((l) => `<b>${l[0]}</b>${l[1]}`), draw: (o) => {
        const l = L[o]; let fx = '';
        if (o === 0) fx = `<g class="lx-ghost">${gB}</g><g class="lx-anim" style="transform-origin:${apex}px 0;--to:scaleX(-1)">${gB}</g><path d="M${apex} 60V330" class="ax"/>`;
        if (o === 1) fx = `<g class="lx-hl1">${gB}</g><g class="lx-anim" style="transform-origin:500px 0;--to:scaleX(-1)">${gB}</g><path d="M500 30V370" class="ax2"/>`;
        if (o === 2) fx = B.map((b, j) => `<g class="lx-anim${j ? ' c' : ''}" style="--to:translateX(${b[0] - B[0][0]}px);transition-delay:${j * 0.15}s">${gB}</g>`).join('');
        if (o === 3) fx = `<g class="lx-hl1">${gS}${gR}</g><g class="lx-anim lx-rot" style="transform-origin:500px 500px;--to:rotate(90deg)">${gS}${gR}</g><path d="M31 31L500 300L969 31" class="ax2" fill="none"/>`;
        return { pane: refBox('الصف الثاني المتوسط', 'الرياضيات 1', 'الفصل 5: الهندسة والاستدلال المكاني') + `<p class="lx-lid">الدرس ${l[0]} · ${l[1]}</p><div class="lx-two"><div><p class="st-h">في الكتاب</p><p>${l[2]}</p></div><div><p class="st-h">في القط العسيري</p><p>${l[3]}</p></div></div>${qa(l[5], l[6])}`,
          view: `<div class="lx-pl"><svg viewBox="0 0 1000 318" class="lx-stage"><image href="media/qatt/design.jpg" width="1000" height="1000" class="lx-bg"/>${fx}</svg></div>`,
          foot: playBtn('طبّق التحويل') + `<span class="lx-rule" dir="ltr">${l[4]}</span>`, after: () => bindPlay('طبّق التحويل') };
      } };
    }
    { // sadu · grade 9 · Pythagoras
      const T = [['السن متساوي الساقين', 'سن متساوي الساقين'], ['مثلث الهرم', 'مثلث الهرم']].map(([t, n]) => { const a = asset('sadu', n), pts = (a.th.match(/points="([^"]+)"/) || [])[1].trim().split(/\s+/).map((p) => p.split(',').map(Number)); return { t, a, pts }; });
      MATH.sadu = { tag: 'ثالث متوسط', title: 'نظرية فيثاغورس في أسنان السدو', opts: T.map((x, i) => `<b>${i + 1}</b>${x.t}`), draw: (o) => {
        const { a, pts } = T[o], [P1, P2, A] = pts, M = [P1[0], (P1[1] + P2[1]) / 2], av = A[0] - M[0], bv = M[1] - P1[1], cv = Math.hypot(av, bv);
        const n = [A[1] - P1[1], -(A[0] - P1[0])];
        const pad = Math.max(av, bv) * 1.25, x0 = M[0] - bv - pad * 0.4, y0 = P1[1] - av - pad * 0.4, W = av + bv * 2 + pad * 1.2, H = (P2[1] - P1[1]) + av + pad * 1.2;
        const sq = `<g class="lx-sq"><polygon points="${M[0] - bv},${P1[1]} ${M[0]},${P1[1]} ${M[0]},${M[1]} ${M[0] - bv},${M[1]}" class="s1"/><polygon points="${M[0]},${M[1]} ${A[0]},${A[1]} ${A[0]},${A[1] + av} ${M[0]},${M[1] + av}" class="s2"/><polygon points="${P1[0]},${P1[1]} ${A[0]},${A[1]} ${A[0] + n[0]},${A[1] + n[1]} ${P1[0] + n[0]},${P1[1] + n[1]}" class="s3"/></g>`;
        const view = `<div class="lx-pl"><svg viewBox="${x0} ${y0} ${W} ${H}" class="lx-stage lx-tri"><g class="lx-th">${inner(a.th)}</g><path d="M${M[0]} ${M[1]}H${A[0]}" class="ax"/><path d="M${P1[0]} ${P1[1]}V${M[1]}" class="ax3"/><path d="M${P1[0]} ${P1[1]}L${A[0]} ${A[1]}" class="ax4"/><path d="M${M[0] + 1.6} ${M[1]}v-1.6h-1.6" class="ra"/>${sq}</svg>${lab((M[0] + A[0]) / 2, M[1] + 2, `a = ${f2(av)}`, W, H, x0, y0)}${lab(M[0] - 3, (P1[1] + M[1]) / 2, `b = ${f2(bv)}`, W, H, x0, y0)}${lab((P1[0] + A[0]) / 2 + 3, (P1[1] + A[1]) / 2 - 3, `c = ${f2(cv)}`, W, H, x0, y0, 'v')}
          <div class="lx-inset"><img src="media/sadu/design-t.jpg" alt=""><svg viewBox="0 0 1000 1000" preserveAspectRatio="none">${a.b.slice(0, 40).map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</svg></div></div>`;
        return { pane: refBox('الصف الثالث المتوسط', 'الرياضيات 2', 'الفصل 9: المعادلات الجذرية والمثلثات · نظرية فيثاغورس') + `<p class="lx-lid">${T[o].t}</p><div class="lx-two"><div><p class="st-h">في الكتاب</p><p>في المثلث القائم: مربع الوتر يساوي مجموع مربعي الضلعين الآخرين.</p></div><div><p class="st-h">في السدو</p><p>الارتفاع من الرأس إلى منتصف القاعدة يقسم «${esc(a.n)}» إلى مثلثين قائمين. يتكرر ${a.c} مرة في التكوين.</p></div></div>${qa('احسب طول الضلع المائل c.', `√(${f2(av)}² + ${f2(bv)}²) = ${f2(cv)}`)}`,
          view, foot: playBtn('أظهر المربعات') + `<span class="lx-rule" dir="ltr">${f2(av)}² + ${f2(bv)}² = ${f2(cv)}²</span>`, after: () => bindPlay('أظهر المربعات', 'إخفاء') };
      } };
    }
    { // hijazi · grade 10 · similarity
      const st = asset('hijazi', 'البلاطة النجمية'), dl = asset('hijazi', 'الدلاية'), s30 = st.b.find((b) => b[2] === 30), s40 = st.b.find((b) => b[2] === 40), d1 = dl.b[0], d2 = dl.b[1];
      MATH.hijazi = { tag: 'أول ثانوي', title: 'التشابه في الرواشين الحجازية', opts: ['<b>1</b>معامل التشابه', '<b>2</b>اختبار التشابه'], draw: (o) => {
        if (o === 0) { const k = s40[2] / s30[2], v = vb(st.th), g = inner(st.th);
          return { pane: refBox('الصف الأول الثانوي', 'رياضيات 1-2', 'الفصل 6: التشابه · 6-1 المضلعات المتشابهة') + `<p class="lx-lid">معامل التشابه</p><div class="lx-two"><div><p class="st-h">في الكتاب</p><p>المضلعان متشابهان إذا تطابقت زواياهما وتناسبت أضلاعهما المتناظرة.</p></div><div><p class="st-h">في الروشن</p><p>«${esc(st.n)}» نفسها بمقاسين: ${s30[2]} وحدة في الأركان و${s40[2]} وحدة في الأشرطة.</p></div></div>${qa('ما معامل التشابه من الصغرى إلى الكبرى؟', `${s40[2]} ÷ ${s30[2]} = ${f2(k)}`)}`,
            view: `<div class="lx-pl"><svg viewBox="0 0 140 70" class="lx-stage lx-sim"><svg x="12" y="22" width="30" height="30" viewBox="${v}">${g}</svg><g class="lx-anim" style="transform-origin:12px 22px;--to:translate(76px,-6px) scale(${k})"><svg x="12" y="22" width="30" height="30" viewBox="${v}" opacity=".85">${g}</svg><rect x="12" y="22" width="30" height="30" class="ol"/></g><svg x="88" y="16" width="40" height="40" viewBox="${v}">${g}</svg><rect x="88" y="16" width="40" height="40" class="ol2"/></svg>${lab(27, 60, `${s30[2]}`, 140, 70)}${lab(108, 63, `${s40[2]}`, 140, 70)}</div>`,
            foot: playBtn('كبّر بمعامل التشابه') + `<span class="lx-rule" dir="ltr">k = ${s40[2]} ÷ ${s30[2]} = ${f2(k)}</span>`, after: () => bindPlay('كبّر بمعامل التشابه') }; }
        const r1 = d1[2] / d2[2], r2 = d1[3] / d2[3];
        return { pane: refBox('الصف الأول الثانوي', 'رياضيات 1-2', 'الفصل 6: التشابه · 6-1 المضلعات المتشابهة') + `<p class="lx-lid">اختبار التشابه</p><div class="lx-two"><div><p class="st-h">في الكتاب</p><p>نختبر التشابه بمقارنة نسب الأضلاع المتناظرة: يجب أن تكون متساوية.</p></div><div><p class="st-h">في الروشن</p><p>مستطيلا إحاطة «${esc(dl.n)}» الكبرى (${d1[2]}×${d1[3]}) والصغرى (${d2[2]}×${d2[3]}).</p></div></div>${qa('هل المستطيلان متشابهان؟', `لا: ${f2(r1)} ≠ ${f2(r2)}`)}`,
          view: `<div class="lx-pl"><svg viewBox="0 0 60 30" class="lx-stage lx-sim"><rect x="8" y="9" width="${d2[2]}" height="${d2[3]}" class="ol"/><g class="lx-anim" style="transform-origin:8px 9px;--to:translate(26px,-2px) scale(${r1})"><rect x="8" y="9" width="${d2[2]}" height="${d2[3]}" class="ol3"/></g><rect x="34" y="7" width="${d1[2]}" height="${d1[3]}" class="ol2"/></svg></div>`,
          foot: playBtn('كبّر الصغرى بنسبة العرض') + `<span class="lx-rule" dir="ltr">${d1[2]}/${d2[2]} = ${f2(r1)}  ≠  ${d1[3]}/${d2[3]} = ${f2(r2)}</span>`, after: () => bindPlay('كبّر الصغرى بنسبة العرض') };
      } };
    }
    { // najdi · grade 11 · graph transformations
      const s = asset('najdi', 'السن'), top = s.b.filter((b) => b[1] < 500 && b[2] > 30).sort((a, b) => a[0] - b[0]), bot = s.b.filter((b) => b[1] > 500 && b[2] > 30), p = +(top[1][0] - top[0][0]).toFixed(1), g = inner(s.th), y0 = top[0][1], y1 = top[0][1] + top[0][3];
      MATH.najdi = { tag: 'ثاني ثانوي', title: 'تحويلات منحنيات الدوال في الأبواب النجدية', opts: ['<b>1</b>الانسحاب الأفقي', '<b>2</b>الانعكاس حول مستقيم أفقي'], draw: (o) => {
        const pane0 = refBox('الصف الثاني الثانوي', 'الرياضيات العامة 1', 'التمثيل البياني للدوال والتحويلات الهندسية');
        if (o === 0) { const sh = asset('najdi', 'الشرفة المدرجة'), T = sh.b.filter((b) => b[1] < 100), q = +(T[1][0] - T[0][0]).toFixed(1), gs = inner(sh.th);
          return { pane: pane0 + `<p class="lx-lid">الانسحاب الأفقي والدالة الدورية</p><div class="lx-two"><div><p class="st-h">في الكتاب</p><p>منحنى f(x − h) هو منحنى f(x) مزاحًا أفقيًا h وحدة.</p></div><div><p class="st-h">في الباب النجدي</p><p>صف «${esc(sh.n)}» العلوي منحنى دوري: إزاحته ${q} وحدة تطابقه، أي f(x − ${q}) = f(x).</p></div></div>${qa(`بداية الشرفة الأولى ${T[0][0]}. أين تبدأ الخامسة؟`, `${T[0][0]} + 4 × ${q} = ${f1(T[0][0] + 4 * q)}`)}`,
          view: `<div class="lx-pl"><svg viewBox="40 30 920 110" class="lx-stage"><image href="media/najdi/design.jpg" width="1000" height="1000" class="lx-bg"/>${T.map((b, j) => `<g class="lx-anim${j ? ' c' : ''}" style="--to:translateX(${b[0] - T[0][0]}px);transition-delay:${j * 0.12}s">${gs}</g>`).join('')}<path d="M40 101H960" class="axis"/></svg></div>`,
          foot: playBtn('أزح المنحنى') + `<span class="lx-rule" dir="ltr">f(x − ${q}) = f(x)</span>`, after: () => bindPlay('أزح المنحنى') }; }
        if (false) return {
          foot: playBtn('أزح المنحنى') + `<span class="lx-rule" dir="ltr">f(x − ${p}) = f(x)</span>`, after: () => bindPlay('أزح المنحنى') };
        return { pane: pane0 + `<p class="lx-lid">الانعكاس حول مستقيم أفقي</p><div class="lx-two"><div><p class="st-h">في الكتاب</p><p>الانعكاس حول مستقيم أفقي يقلب المنحنى رأسيًا، فتصبح y صورتها المعكوسة.</p></div><div><p class="st-h">في الباب النجدي</p><p>الصف العلوي (${y0}–${f1(y1)}) ينعكس حول y = 500 فيطابق الصف السفلي. ${top.length} سنًا في كل صف.</p></div></div>${qa(`الصف العلوي بين ${y0} و${f1(y1)}. أين صورته؟`, `بين ${f1(1000 - y1)} و${f1(1000 - y0)}، وهو الصف السفلي (${bot[0][1]}).`)}`,
          view: `<div class="lx-pl"><svg viewBox="0 0 1000 1000" class="lx-stage"><image href="media/najdi/design.jpg" width="1000" height="1000" class="lx-bg"/><g class="lx-hl1">${top.map((b) => `<g transform="translate(${b[0] - top[0][0]} 0)">${g}</g>`).join('')}</g><g class="lx-anim" style="transform-origin:0 500px;--to:scaleY(-1)">${top.map((b) => `<g transform="translate(${b[0] - top[0][0]} 0)">${g}</g>`).join('')}</g><path d="M0 500H1000" class="ax2"/></svg></div>`,
          foot: playBtn('اعكس حول y = 500') + '<span class="lx-rule" dir="ltr">y → 1000 − y</span>', after: () => bindPlay('اعكس حول y = 500') };
      } };
    }
    { // ahsa · grade 12 · polar coordinates
      const w = asset('ahsa', 'نافذة الشعاع'), C = w.b.map(([x, y, ww, h]) => { const cx = x + ww / 2, cy = y + h / 2, r = Math.hypot(cx - 500, cy - 500); let t = Math.atan2(500 - cy, cx - 500) * 180 / Math.PI; if (t < 0) t += 360; return { cx, cy, r, t, b: [x, y, ww, h] }; }).sort((a, b) => a.t - b.t);
      MATH.ahsa = { tag: 'ثالث ثانوي', title: 'الإحداثيات القطبية في وردة جص الأحساء', opts: ['<b>1</b>الإحداثيات القطبية', '<b>2</b>التحويل إلى الديكارتية'], draw: (o, c) => {
        const i = c.sel || 0, P = C[i], step = 360 / C.length;
        const grid = [60, 120, 180].map((r) => `<circle cx="500" cy="500" r="${r}" class="pg"/>`).join('') + C.map((q) => `<path d="M500 500L${500 + 220 * Math.cos(q.t * Math.PI / 180)} ${500 - 220 * Math.sin(q.t * Math.PI / 180)}" class="pr"/>`).join('');
        const view = `<div class="lx-pl"><svg viewBox="280 280 440 440" class="lx-stage"><image href="media/ahsa/design.jpg" width="1000" height="1000" class="lx-bg2"/>${grid}${C.map((q, j) => `<rect x="${q.b[0]}" y="${q.b[1]}" width="${q.b[2]}" height="${q.b[3]}" class="pw${j === i ? ' on' : ''}"/>`).join('')}<path d="M500 500L${P.cx} ${P.cy}" class="vec"/><circle cx="500" cy="500" r="4" class="ctr"/></svg></div>`;
        const pane0 = refBox('الصف الثالث الثانوي', 'رياضيات 2-3', 'الفصل السادس: الإحداثيات القطبية والأعداد المركبة');
        const x = P.r * Math.cos(P.t * Math.PI / 180), y = P.r * Math.sin(P.t * Math.PI / 180);
        const pane = o === 0 ? pane0 + `<p class="lx-lid">الإحداثيات القطبية</p><div class="lx-two"><div><p class="st-h">في الكتاب</p><p>نحدد النقطة بالبعد r عن القطب والزاوية θ مع المحور القطبي: (r ، θ).</p></div><div><p class="st-h">في الوردة</p><p>${C.length} نافذة «${esc(w.n)}» على بعد ثابت من المركز، بين كل نافذتين ${f1(step)}°.</p></div></div>${qa('إذا كانت النافذة الأولى عند 0°، فأين الخامسة؟', `4 × ${f1(step)}° = ${f1(4 * step)}°`)}`
          : pane0 + `<p class="lx-lid">التحويل إلى الإحداثيات الديكارتية</p><div class="lx-two"><div><p class="st-h">في الكتاب</p><p>x = r cos θ ، y = r sin θ</p></div><div><p class="st-h">في الوردة</p><p>النافذة ${i + 1}: r = ${f1(P.r)} ، θ = ${f1(P.t)}°.</p></div></div>${qa('احسب x و y للنافذة المحددة.', `x = ${f1(x)} ، y = ${f1(y)} (من المركز)`)}`;
        return { pane, view, foot: `<label class="lx-rg2">النافذة<input type="range" min="1" max="${C.length}" value="${i + 1}" id="lxSel"><output>${i + 1}</output></label><span class="lx-rule" dir="ltr">${o === 0 ? `(r , θ) = (${f1(P.r)} , ${f1(P.t)}°)` : `(x , y) = (${f1(x)} , ${f1(y)})`}</span>`,
          after: () => $('#lxSel').addEventListener('input', (e) => { c.sel = +e.target.value - 1; render(); const s = $('#lxSel'); s.focus(); }) };
      } };
    }

    /* ======================= 2. UNIVERSITY: a research test per school ======================= */
    const UNI = {};
    const test = (pane, rows, ok, verdict) => pane + `<div class="lx-card ${ok ? 'ok' : 'no'}"><p class="st-h">الاختبار على البيانات</p><ul class="lx-spec">${rows.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul><p>${ok ? `<span class="lx-pass">${verdict}</span>` : `<span class="lx-fail">${verdict}</span>`}</p></div>`;
    const hlView = (k, boxes, cls = '') => `<div class="lx-hl ${cls}"><img src="media/${k}/design.jpg" alt=""><svg viewBox="0 0 1000 1000" preserveAspectRatio="none">${boxes.map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="animation-delay:${(i % 40) * 0.04}s"/>`).join('')}</svg></div>`;
    const hyp = (q, obs, h) => `<div class="lx-ref2"><span>سؤال البحث</span><b>${q}</b></div><div class="lx-card"><p class="st-h">الملاحظة</p><p>«${esc(obs)}»</p></div><div class="lx-card"><p class="st-h">الفرضية</p><p>${h}</p></div>`;
    { const a = asset('qatt', 'البنت (مثلث بشجرته)'), B = a.b.slice(0, 7), sp = B.slice(1).map((b, i) => b[0] - B[i][0]), mn = Math.min(...sp), mx = Math.max(...sp);
      UNI.qatt = { title: 'هل الانسحاب في صف البنات ثابت؟', draw: () => ({ pane: test(hyp('هل المسافة بين البنات المتتالية ثابتة؟', SD('qatt').steps[1], 'المسافة ثابتة، فالصف ناتج انسحاب واحد مكرر.'), [['عدد الفروق', sp.length], ['أصغر فرق', f1(mn)], ['أكبر فرق', f1(mx)], ['المدى', f2(mx - mn)]], mx - mn < 0.5, 'الفرضية مدعومة: المدى أقل من نصف وحدة'), view: hlView('qatt', B), foot: `<span>«${esc(a.n)}»: ${B.length} مواضع في صف البنات</span>` }) }; }
    { const d = SD('sadu'), R = [{ t: 'العويرجان', a: 'معين العويرجان المتحد المركز', s: 2 }, { t: 'الأهرام', a: 'مثلث الهرم', s: 4 }, { t: 'الأسنان', a: 'سن متساوي الساقين', s: 5 }, { t: 'الشيفرون', a: 'ذراع الشيفرون بالأسنان', s: 3 }];
      UNI.sadu = { title: 'مختبر القواعد: عدّ المواضع', opts: R.map((r, i) => `<b>${i + 1}</b>${r.t}`), draw: (o, c) => {
        const P = c.P || (c.P = { n: 1, k: 1, m1: false, m2: false }), r = R[o], a = asset('sadu', r.a);
        const res = () => { const pred = P.n * P.k * (P.m1 ? 2 : 1) * (P.m2 ? 2 : 1), ok = pred === a.c; return `<div class="lx-card ${ok ? 'ok' : 'no'}"><p class="lx-eq" dir="ltr">${P.n} × ${P.k}${P.m1 ? ' × 2' : ''}${P.m2 ? ' × 2' : ''} = <b>${pred}</b></p><p>البيانات: <b>${a.c}</b> ${ok ? '<span class="lx-pass">تطابق</span>' : `<span class="lx-fail">لا تطابق</span>`}</p></div>`; };
        return { pane: `<div class="lx-ref2"><span>سؤال البحث</span><b>هل تتنبأ القاعدة بعدد مواضع العنصر في البيانات؟</b></div><div class="lx-card"><p class="st-h">الملاحظة</p><p>«${esc(d.steps[r.s])}»</p></div>
            <div class="lx-card"><p class="st-h">صِغ القاعدة</p><label class="lx-rg">التكرارات n<input type="range" min="1" max="40" value="${P.n}" data-p="n"><output>${P.n}</output></label><label class="lx-rg">عناصر الوحدة k<input type="range" min="1" max="6" value="${P.k}" data-p="k"><output>${P.k}</output></label><div class="lx-tg"><button type="button" data-t="m1" aria-pressed="${P.m1}">انعكاس أوسط ×2</button><button type="button" data-t="m2" aria-pressed="${P.m2}">علوي وسفلي ×2</button></div></div><div id="lxRes">${res()}</div>`,
          view: hlView('sadu', a.b), foot: `<span>«${esc(a.n)}»: ${a.c} موضعًا في البيانات المنشورة</span>`,
          after: () => { const pn = $('#lxPane'); pn.oninput = (e) => { const k = e.target.dataset.p; if (!k) return; P[k] = +e.target.value; e.target.nextElementSibling.textContent = P[k]; $('#lxRes').innerHTML = res(); }; pn.onclick = (e) => { const b = e.target.closest('[data-t]'); if (!b) return; P[b.dataset.t] = !P[b.dataset.t]; b.setAttribute('aria-pressed', P[b.dataset.t]); $('#lxRes').innerHTML = res(); }; } };
      } }; }
    { const a = asset('hijazi', 'البلاطة النجمية'), by = {}; a.b.forEach((b) => { by[b[2]] = (by[b[2]] || 0) + 1; });
      UNI.hijazi = { title: 'هل يتغير مقاس البلاطة النجمية بحسب موضعها؟', draw: () => ({ pane: test(hyp('هل يرتبط مقاس البلاطة النجمية بموضعها في التكوين؟', SD('hijazi').steps[0], 'البلاطات الركنية أصغر من بلاطات الأشرطة.'), Object.entries(by).map(([s, n]) => [`مقاس ${s}`, `${n} بلاطة`]), true, 'الفرضية مدعومة: مقاسان مرتبطان بالموضع'), view: hlView('hijazi', a.b), foot: `<span>«${esc(a.n)}»: ${a.c} موضعًا</span>` }) }; }
    { const a = asset('najdi', 'السن'), top = a.b.filter((b) => b[1] < 500 && b[2] > 30), bot = a.b.filter((b) => b[1] > 500 && b[2] > 30), m = top.filter((t) => bot.some((b) => Math.abs(b[0] - t[0]) < 0.5 && Math.abs((1000 - b[1] - b[3]) - t[1]) < 0.5)).length;
      UNI.najdi = { title: 'هل صفا السن انعكاس أحدهما للآخر؟', draw: () => ({ pane: test(hyp('هل الصف السفلي انعكاس للعلوي حول y = 500؟', SD('najdi').steps[0], 'لكل سن علوي سن سفلي عند الموضع المعكوس.'), [['أسنان علوية', top.length], ['أسنان سفلية', bot.length], ['أزواج متطابقة', m]], m === top.length && top.length === bot.length, `الفرضية مدعومة: ${m} من ${top.length} زوجًا`), view: hlView('najdi', a.b), foot: `<span>«${esc(a.n)}»: ${a.c} موضعًا</span>` }) }; }
    { const a = asset('ahsa', 'نافذة الشعاع'), C = a.b.map(([x, y, w, h]) => { const cx = x + w / 2, cy = y + h / 2; let t = Math.atan2(500 - cy, cx - 500) * 180 / Math.PI; if (t < 0) t += 360; return { r: Math.hypot(cx - 500, cy - 500), t }; }).sort((p, q) => p.t - q.t), st = C.map((p, i) => ((C[(i + 1) % C.length].t - p.t + 360) % 360)), rr = C.map((p) => p.r);
      UNI.ahsa = { title: 'هل للوردة تماثل دوراني منتظم؟', draw: () => ({ pane: test(hyp(`هل نوافذ الوردة الـ ${C.length} موزعة بانتظام حول المركز؟`, SD('ahsa').steps[0], `أبعاد متساوية وزوايا ${f1(360 / C.length)}° بين كل نافذتين.`), [['أصغر بعد', f1(Math.min(...rr))], ['أكبر بعد', f1(Math.max(...rr))], ['أصغر زاوية', `${f1(Math.min(...st))}°`], ['أكبر زاوية', `${f1(Math.max(...st))}°`]], Math.max(...rr) - Math.min(...rr) < 2 && Math.max(...st) - Math.min(...st) < 2, 'الفرضية مدعومة: تماثل دوراني من الرتبة ' + C.length), view: hlView('ahsa', a.b, 'zoom'), foot: `<span>«${esc(a.n)}»: ${a.c} موضعًا</span>` }) }; }

    /* ======================= 3. VOCATIONAL: a craft per school ======================= */
    const CR = {};
    const crafts = {
      qatt: { tech: 'قالب طباعة جدارية (استنسل)', assets: ['البنت (مثلث بشجرته)', 'معين الحظية', 'شريط المحاريب المتعرج'], file: 'SVG · PDF', mat: 'ورق القالب أو البلاستيك المرن', fin: 'wall' },
      sadu: { tech: 'مخطط نسج على شبكة', assets: ['الساعة الرملية', 'معين العويرجان المتحد المركز', 'هرم الست (3-2-1)'], file: 'PDF · PNG', mat: 'خيوط الصوف على النول', fin: 'weave' },
      hijazi: { tech: 'تفريز CNC لشبك خشبي', assets: ['البلاطة النجمية', 'النجمة الثمانية الصغيرة', 'العقد بالمروحة'], file: 'DXF · STEP', mat: 'خشب صلب أو MDF', fin: 'cnc' },
      najdi: { tech: 'قص وحفر بالليزر', assets: ['الوردة المنقطة', 'المعين المتداخل', 'رمز الشمس', 'مثلث النقاط'], file: 'DXF · SVG', mat: 'لوح خشبي', fin: 'wood' },
      ahsa: { tech: 'قالب صب جصي', assets: ['الزهرة الثمانية', 'المعين المتداخل', 'مربع الورقات الأربع'], file: 'STL · STEP', mat: 'سيليكون للقالب، وجص للصب', fin: 'gypsum' } };
    const STG = { qatt: ['الأصل', 'القالب', 'الطباعة على الجدار'], sadu: ['الأصل', 'مخطط الشبكة', 'القطعة المنسوجة'], hijazi: ['الأصل', 'مسار الأداة', 'اللوح المفرّز'], najdi: ['الأصل', 'ملف القص', 'القطعة المحفورة'], ahsa: ['الأصل', 'القالب', 'القطعة المصبوبة'] };
    ORDX.forEach((k) => { const cf = crafts[k];
      CR[k] = { title: cf.tech, opts: STG[k].map((t, i) => `<b>${i + 1}</b>${t}`), draw: (o, c) => {
        const list = cf.assets.map((n) => asset(k, n)).filter(Boolean), ai = Math.min(c.ai || 0, list.length - 1), a = list[ai], v = vb(a.th), g = inner(a.th);
        let body;
        if (o === 0) body = `<div class="lx-f"><svg viewBox="${v}">${g}</svg></div>`;
        else if (o === 1) body = `<div class="lx-f lx-m-${cf.fin}"><svg viewBox="${v}">${g}</svg></div>`;
        else body = `<div class="lx-f lx-p-${cf.fin}"><svg viewBox="${v}"><defs><filter id="lxEmb"><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/><feSpecularLighting in="b" surfaceScale="4" specularConstant=".8" specularExponent="18" lighting-color="#fff" result="s"><fePointLight x="-200" y="-300" z="300"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="l"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="l"/></feMerge></filter></defs><g class="lx-fin">${g}</g></svg></div>`;
        return { pane: `<div class="lx-ref2"><span>التقنية</span><b>${cf.tech}</b><small>${esc(SN[k].name)}</small></div><p class="st-h">اختر العنصر</p><div class="lx-apick">${list.map((x, i) => `<button type="button" data-ca="${i}" class="${i === ai ? 'on' : ''}" title="${esc(x.n)}"><svg viewBox="${vb(x.th)}">${inner(x.th)}</svg><span>${esc(x.n)}</span></button>`).join('')}</div>
            <div class="lx-card"><ul class="lx-spec"><li><span>الملفات</span><b dir="ltr">${cf.file}</b></li><li><span>المادة</span><b>${cf.mat}</b></li><li><span>المسارات</span><b>مغلقة، بنسب الأصل</b></li></ul></div>
            <div class="lx-card"><p class="st-h">خطوات التدريب</p><ol class="lx-ol"><li>اختيار أصل معتمد</li><li>تجهيز ${STG[k][1]}</li><li>ضبط الإعدادات حسب المادة</li><li>تنفيذ عينة ومطابقتها بالأصل</li></ol></div>`,
          view: body, foot: `<span><b>${o + 1} · ${STG[k][o]}</b> · «${esc(a.n)}» (${a.c} موضعًا في التكوين)</span>`,
          after: () => { $('#lxPane').onclick = (e) => { const b = e.target.closest('[data-ca]'); if (!b) return; c.ai = +b.dataset.ca; render(); }; } };
      } }; });

    /* ======================= 4. PROGRAMMING: a generator per school ======================= */
    const PG = {};
    const loops = {
      qatt: { a: 'البنت (مثلث بشجرته)', n: 7, idea: 'حلقة انسحاب', code: (a, b) => `bint = nasaq.asset("qatt", "${a.n}")\nfor i in range(${b.length}):\n    place(bint, x = ${b[0][0]} + ${f1(b[1][0] - b[0][0])} * i)` },
      sadu: { a: 'مثلث الهرم', n: 132, idea: 'حلقات متداخلة', code: (a) => `tri = nasaq.asset("sadu", "${a.n}")\nfor col in pyramids:          # 11 هرمًا\n    for row, k in enumerate([3, 2, 1]):\n        for j in range(k):\n            place(tri, col, row, j)\nmirror(axis="center")         # النصف الأيسر` },
      najdi: { a: 'السن', n: 88, idea: 'حلقة دورية مع انعكاس', code: (a, b) => `tooth = nasaq.asset("najdi", "${a.n}")\nfor i in range(${b.filter((x) => x[1] < 500 && x[2] > 30).length}):\n    t = place(tooth, x = ${b[0][0]} + ${f1(b[2][0] - b[0][0])} * i)\n    reflect(t, y = 500)        # الصف السفلي` },
      ahsa: { a: 'نافذة الشعاع', n: 16, idea: 'حلقة قطبية', code: (a, b) => `win = nasaq.asset("ahsa", "${a.n}")\nfor i in range(${b.length}):\n    theta = i * ${f1(360 / b.length)}\n    place_polar(win, r = 126, angle = theta)` } };
    ['qatt', 'sadu', 'najdi', 'ahsa'].forEach((k) => { const L0 = loops[k];
      PG[k] = { title: `مولّد ${SN[k].name}: ${L0.idea}`, draw: (o, c) => {
        const a = asset(k, L0.a), B = a.b, N = B.length, i = c.i == null ? N : c.i;
        return { pane: `<div class="lx-ref2"><span>المطلوب من المتعلم</span><b>كتابة ${L0.idea} تعيد بناء «${esc(a.n)}» من أصل واحد معتمد</b></div><pre dir="ltr" class="lx-code">${esc(L0.code(a, B))}</pre>
            <div class="lx-card"><ul class="lx-spec"><li><span>الأصل</span><b>«${esc(a.n)}»</b></li><li><span>المواضع</span><b>${N} في البيانات</b></li><li><span>المرسوم الآن</span><b id="lxN">${i}</b></li></ul></div><p class="lx-mini">كل موضع يُرسم في مكانه من بيانات المدرسة المنشورة.</p>`,
          view: `<svg viewBox="0 0 1000 1000" class="lx-gstage">${baseDef(k)}<rect width="1000" height="1000" fill="#F5F1E8"/><use href="#lxB_${k}" opacity=".12"/>${B.map((b, j) => piece(k, b, j < i ? 'gp on' : 'gp')).join('')}</svg>`,
          foot: `<button type="button" class="lx-play" id="lxRunL">تشغيل الحلقة</button><label class="lx-rg2">التكرار<input type="range" min="0" max="${N}" value="${i}" id="lxI"><output>${i}</output></label>`,
          after: () => {
            const set = (v) => { c.i = v; $$('.lx-gstage .gp', DL).forEach((e, j) => e.classList.toggle('on', j < v)); $('#lxI').value = v; $('#lxI').nextElementSibling.textContent = v; $('#lxN').textContent = v; };
            $('#lxI').addEventListener('input', (e) => set(+e.target.value));
            $('#lxRunL').addEventListener('click', () => { let v = 0; set(0); const dt = Math.max(12, 1600 / N); const t = setInterval(() => { v++; set(v); if (v >= N) clearInterval(t); }, dt); });
          } };
      } }; });
    { // API workflow in five runnable steps; the school picked in step 1 drives every later step
      const S5 = [
        ['اختر المدرسة', 'GET', () => '/v1/schools', (c) => `res = nasaq.get("/v1/schools")\nschool = "${c.sk}"`, (c) => ({ count: ORDX.length, selected: c.sk, data: ORDX.map((k) => ({ id: k, name: SN[k].name })) })],
        ['اقرأ الأصول', 'GET', (c) => `/v1/schools/${c.sk}/assets`, () => 'assets = nasaq.get(f"/v1/schools/{school}/assets")', (c) => ({ school: c.sk, total: SD(c.sk).assets.length, data: SD(c.sk).assets.slice(0, 2).map((a) => ({ name: a.n, instances: a.c })) })],
        ['حدد القيود', '', () => '', (c) => `constraints = {"variant": ${c.v}, "palette": "school"}`, null],
        ['ولّد', 'POST', () => '/v1/compositions', () => 'comp = nasaq.post("/v1/compositions",\n    json={"school": school, **constraints})', (c) => ({ status: 'completed', school: c.sk, variant: c.v })],
        ['تحقق واستلم', 'POST', () => '/v1/verify', () => 'report = nasaq.post("/v1/verify", json={"composition": comp["id"]})\n# upload a design or an image instead:\nnasaq.post("/v1/verify", files={"design": open("my.svg", "rb")})', (c) => ({ school: c.sk, result: 'compliant', score: 95, files: ['svg', 'pdf', 'dxf'] })]];
      PG.hijazi = { title: 'مولّد عبر الواجهة البرمجية', opts: S5.map(([t], i) => `<b>${i + 1}</b>${t}`), draw: (o, c) => {
        c.v = c.v || 2; c.sk = c.sk || 'hijazi'; const s = S5[o], K = c.sk, d = SD(K);
        let v = '';
        if (o === 0) v = `<div class="lx-chips lx-chips-pick">${ORDX.map((k) => `<button type="button" data-pk="${k}" class="${k === K ? 'on' : ''}">${sIc(k)}<small>${esc(SN[k].name)}</small></button>`).join('')}</div>`;
        if (o === 1) v = `<div class="lx-ath">${d.assets.slice(0, 18).map((a) => `<span title="${esc(a.n)}">${a.th}</span>`).join('')}</div>`;
        if (o === 2) v = `<div class="lx-vpick">${d.variants.map((t, j) => `<button type="button" data-v="${j + 1}" class="${c.v === j + 1 ? 'on' : ''}"><img src="media/${K}/variant-${j + 1}-t.jpg" alt=""><span>${esc(t)}</span></button>`).join('')}</div>`;
        if (o === 3) v = `<img class="lx-genimg" src="media/${K}/variant-${c.v}.jpg" alt="">`;
        if (o === 4) v = `<div class="lx-done"><img src="media/${K}/variant-${c.v}.jpg" alt=""><div><span class="lx-pass">متوافق · 95</span><p>تصميم مولّد متوافق مع قواعد موثقة</p></div></div>`;
        return { pane: `<div class="lx-ref2"><span>المطلوب من المتعلم</span><b>مولّد يستخدم أصول مدرسة حقيقية عبر الواجهة البرمجية ويتحقق قبل التسليم</b><small>المدرسة المختارة: ${esc(SN[K].name)}</small></div><div class="lx-wh">${s[1] ? `<span class="ap-m ${s[1] === 'GET' ? 'g' : 'p'}">${s[1]}</span><code dir="ltr">${s[2](c)}</code>` : '<span class="lx-mini">إعداد محلي</span>'}</div><pre dir="ltr" class="lx-code">${esc(s[3](c))}</pre>${s[4] ? `<pre dir="ltr" class="lx-code lx-out">${esc(JSON.stringify(s[4](c), null, 2))}</pre>` : ''}${o === 0 ? '<p class="lx-mini">اختر المدرسة من العرض، ثم شغّل الخطوة وانتقل إلى التالية.</p>' : ''}${o === 4 ? '<p class="lx-mini">لإدخال صورة أو تصميم جاهز يُرفع الملف إلى واجهة التحقق مباشرة.</p>' : ''}`,
          view: v, foot: `<button type="button" class="lx-play" id="lxRunS">تشغيل الخطوة</button>${o < 4 ? '<button type="button" class="lx-next" id="lxNext">الخطوة التالية ←</button>' : '<button type="button" class="lx-next" id="lxNext">من البداية</button>'}<span class="lx-mini">الخطوة ${o + 1} من 5 · ${esc(SN[K].name)} · النتائج توضيحية</span>`,
          after: () => {
            $('#lxRunS').addEventListener('click', () => { const V = $('#lxV'); V.classList.add('lx-running'); const out = $('#lxPane .lx-out'); if (out) out.classList.add('lx-running'); setTimeout(() => { V.classList.remove('lx-running'); if (out) out.classList.remove('lx-running'); V.classList.add('lx-flash'); setTimeout(() => V.classList.remove('lx-flash'), 600); }, 700); });
            $('#lxNext').addEventListener('click', () => { c.o = o < 4 ? o + 1 : 0; render(); });
            $('#lxV').onclick = (e) => { const pk = e.target.closest('[data-pk]'); if (pk) { c.sk = pk.dataset.pk; c.v = 2; render(); return; } const b = e.target.closest('[data-v]'); if (!b) return; c.v = +b.dataset.v; render(); }; } };
      } };
    }

    /* ======================= 5. MUSEUMS: a station per school ======================= */
    const MU = {};
    const stations = {
      qatt: ['جدار إسقاط ضوئي', 'wall', 'يُعرض القط العسيري على جدار بالحجم الطبيعي، ويبنيه الزائر طبقة بعد طبقة.'],
      sadu: ['طاولة نول رقمية', 'table', 'طاولة لمس أفقية يرى عليها الزائر كيف يُنسج السدو صفًا بعد صف.'],
      hijazi: ['نافذة روشن تفاعلية', 'window', 'شاشة في إطار نافذة روشن، يفتح الزائر طبقاتها ويختار تكوينها.'],
      najdi: ['باب تفاعلي', 'door', 'شاشة طولية بحجم الباب النجدي، يفككه الزائر ويعيد تركيبه.'],
      ahsa: ['شاشة لمس بجانب القطعة', 'kiosk', 'محطة بجانب لوح الجص الأصلي، تعرض بنيته وتتيح التجربة.'] };
    const LXD = ['التصميم كما اعتُمد، مرسومًا بأشكال هندسية دقيقة يمكن تكبيرها دون فقد.', 'كل عنصر قطعة مستقلة: حدده واسحبه كما في برامج الرسم المتجه.', 'المقاسات والمسافات والمحاور التي يقوم عليها التكوين، بالأرقام.', 'الخوارزمية التي تبني التكوين: كل سطر أصل وعدد تكراراته.', 'كل أصل معتمد ببطاقته: نوعه، وعدد تكراراته، ومواضعه.'];
    const LIC = ['mk-vector', 'p-decompose', 'mk-check', 'ex-gen', 'sv-assets'];
    const TOOLS = [['sel', 'تحديد', '<path d="M6 3l12 9-6 1-3 6z"/>'], ['dir', 'تحديد مباشر', '<path d="M6 3l12 9-6 1-3 6z" fill="none" stroke="currentColor" stroke-width="1.6"/>'], ['pen', 'قلم', '<path d="M4 20l4-1 10-10-3-3L5 16zM14 5l3 3"/>'], ['rect', 'شكل', '<rect x="4" y="6" width="16" height="12" fill="none" stroke="currentColor" stroke-width="1.8"/>'], ['rot', 'تدوير 15°', '<path d="M12 4a8 8 0 1 1-7 4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 3v6h6"/>'], ['zoom', 'تكبير', '<circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2"/>']];
    const ODIM = (k, d) => { // dimensions from the published boxes: the most repeated row of one asset
      const out = []; d.assets.filter((a) => a.t !== 'تجميع' && a.c >= 3).sort((a, b) => b.c - a.c).some((a) => {
        const rows = {}; a.b.forEach((b) => { const y = Math.round(b[1]); (rows[y] = rows[y] || []).push(b); });
        const row = Object.values(rows).filter((r) => r.length >= 3).sort((p, q) => q.length - p.length)[0]; if (!row) return false;
        row.sort((p, q) => p[0] - q[0]); out.push({ a, row, pitch: +(row[1][0] - row[0][0]).toFixed(1) }); return out.length >= 2; });
      return out; };
    const muPanel = (k, i, c) => {
      const d = SD(k), M = `media/${k}/`;
      if (i === 0) return { body: `<div class="lx-ai"><div class="lx-ai-tools">${TOOLS.slice(0, 4).map(([t, n, p], j) => `<button type="button" class="${j ? '' : 'on'}" title="${n}"><svg viewBox="0 0 24 24">${p}</svg></button>`).join('')}</div>
          <div class="lx-ai-art"><img src="${M}layer-1.jpg" alt=""></div>
          <div class="lx-ai-side"><p class="st-h">الطبقات</p><ul>${d.layers.map((n, j) => `<li class="${j ? '' : 'on'}"><i></i>${esc(n)}</li>`).join('')}</ul><p class="st-h">الملف</p><ul class="lx-ai-kv"><li><span>النوع</span><b>متجه</b></li><li><span>الأصول</span><b>${d.assets.length}</b></li><li><span>التكرارات</span><b>${d.assets.reduce((s, a) => s + a.c, 0)}</b></li><li><span>اللوحة</span><b dir="ltr">1000 × 1000</b></li></ul></div></div>`, note: 'التصميم مرسوم بأشكال هندسية دقيقة، يُكبَّر دون أن يفقد حدّته.' };
      if (i === 1) {
        const pcs = []; d.assets.forEach((a, ai) => { if (a.t === 'تجميع') return; a.b.forEach((b) => { if (b[2] * b[3] >= 30) pcs.push({ ai, b, dx: 0, dy: 0, r: 0 }); }); });
        c.pcs = pcs;
        return { body: `<div class="lx-ai"><div class="lx-ai-tools" id="muTools">${TOOLS.map(([t, n, p], j) => `<button type="button" data-tool="${t}" class="${t === 'sel' ? 'on' : ''}" title="${n}"><svg viewBox="0 0 24 24">${p}</svg></button>`).join('')}<button type="button" data-tool="reset" title="إعادة التركيب"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 3v5h5"/></svg></button></div>
          <div class="lx-ai-art"><svg viewBox="0 0 1000 1000" id="muEd" class="mu-ed"><defs><image id="muB" href="${M}design-e.jpg" width="1000" height="1000" preserveAspectRatio="none"/></defs><rect width="1000" height="1000" fill="#F5F1E8"/><use href="#muB" opacity=".1"/>
            <g id="muP">${pcs.map((p, j) => `<svg x="${p.b[0]}" y="${p.b[1]}" width="${p.b[2]}" height="${p.b[3]}" viewBox="${p.b.join(' ')}" data-j="${j}"><use href="#muB"/></svg>`).join('')}</g><g id="muS"></g></svg></div>
          <div class="lx-ai-side"><p class="st-h">العنصر المحدد</p><div id="muInfo"><small>اضغط أي عنصر لتحديده، ثم اسحبه.</small></div><p class="st-h">القطع</p><ul class="lx-ai-kv"><li><span>قابلة للتحديد</span><b>${pcs.length}</b></li><li><span>أصول</span><b>${new Set(pcs.map((p) => p.ai)).size}</b></li></ul></div></div>`, note: 'كل قطعة أصل مستقل من المكتبة المعتمدة. التحريك على نسخة عمل، والمرجع المجمد لا يتغير.', after: () => muEdit(k, c) };
      }
      if (i === 2) {
        const dims = ODIM(k, d), L = []; let g = `<path d="M500 0V1000M0 500H1000" class="mu-ax"/><path d="M20 985H980M20 975v20M980 975v20" class="mu-dm"/><path d="M985 20V980M975 20h20M975 980h20" class="mu-dm"/>`;
        L.push([500, 985, '1000'], [985, 500, '1000'], [516, 16, 'محور x = 500'], [960, 516, 'y = 500']);
        dims.forEach(({ a, row, pitch }, n) => { const [b0, b1] = row, y = b0[1] - 14 - n * 6, x0 = b0[0], x1 = b1[0];
          g += row.map((b) => `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" class="mu-bx${n}"/>`).join('');
          g += `<path d="M${x0} ${y}H${x1}M${x0} ${y - 6}v12M${x1} ${y - 6}v12" class="mu-dm2"/><path d="M${b0[0]} ${b0[1] + b0[3] + 12}h${b0[2]}M${b0[0]} ${b0[1] + b0[3] + 6}v12M${b0[0] + b0[2]} ${b0[1] + b0[3] + 6}v12" class="mu-dm"/>`;
          L.push([(x0 + x1) / 2, y - 10, `الخطوة ${pitch}`, 'p'], [b0[0] + b0[2] / 2, b0[1] + b0[3] + 24, `${+b0[2].toFixed(1)}`]); });
        return { body: `<div class="lx-geo"><div class="lx-geo-art"><div class="mu-sq"><img src="${M}layer-3.jpg" alt=""><svg viewBox="0 0 1000 1000" preserveAspectRatio="none">${g}</svg>${L.map(([x, y, t, cc]) => `<span class="mu-lb ${cc || ''}" style="left:${x / 10}%;top:${y / 10}%">${t}</span>`).join('')}</div></div>
          <div class="lx-ai-side"><p class="st-h">القياسات (وحدات من 1000)</p><ul class="lx-ai-kv"><li><span>اللوحة</span><b dir="ltr">1000 × 1000</b></li><li><span>المحاور</span><b dir="ltr">x = 500 · y = 500</b></li>${dims.map(({ a, row, pitch }) => `<li><span>${esc(a.n)}</span><b>${row.length} × خطوة ${pitch}</b></li><li><span>مقاس العنصر</span><b dir="ltr">${+row[0][2].toFixed(1)} × ${+row[0][3].toFixed(1)}</b></li>`).join('')}</ul></div></div>`, note: 'القياسات محسوبة من مواضع الأصول في بيانات المدرسة.' };
      }
      if (i === 3) {
        const top = d.assets.map((a, j) => [a, j]).filter(([a]) => a.t !== 'تجميع').sort((p, q) => q[0].c - p[0].c).slice(0, 8);
        return { body: `<div class="lx-alg"><div class="lx-alg-art"><div class="mu-sq"><img src="${M}design.jpg" alt=""><svg viewBox="0 0 1000 1000" preserveAspectRatio="none" id="muHl"></svg></div></div>
          <div class="lx-alg-code"><div class="lx-alg-top"><b>compose.${k}</b><button type="button" id="muRun">تشغيل</button></div><pre dir="ltr"><i># ${esc(d.steps[0])}</i>
canvas = Canvas(1000, 1000)
${top.map(([a, j], n) => `<span class="mu-ln" data-a="${j}">repeat(asset("${esc(a.n)}"), n=${a.c})</span>`).join('\n')}
<i># …${d.assets.length - top.length} أصلًا آخر</i>
verify(canvas, rules="${k}")</pre><p class="lx-mini">اضغط أي سطر لترى مواضع أصله، أو «تشغيل» لتنفيذ الأسطر بالترتيب.</p></div></div>`, note: 'كل سطر أصل واحد معتمد وعدد مواضعه في التكوين.', after: () => {
            const hl = (j) => { const a = d.assets[j]; $('#muHl').innerHTML = a.b.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join(''); $$('.mu-ln', DL).forEach((l) => l.classList.toggle('on', +l.dataset.a === j)); };
            $$('.mu-ln', DL).forEach((l) => l.addEventListener('click', () => hl(+l.dataset.a)));
            $('#muRun').addEventListener('click', () => { let n = 0; const t = setInterval(() => { hl(top[n][1]); n++; if (n >= top.length) clearInterval(t); }, 700); });
            hl(top[0][1]); } };
      }
      return { body: `<div class="lx-cat"><div class="lx-cat-grid">${d.assets.map((a, j) => `<button type="button" data-ca="${j}" title="${esc(a.n)}"><span>${a.th}</span><i>${a.c}</i></button>`).join('')}</div><div class="lx-cat-card" id="muCard"></div></div>`, note: `${d.assets.length} أصلًا معتمدًا لهذه المدرسة.`, after: () => {
          const show = (j) => { const a = d.assets[j]; $$('.lx-cat-grid button', DL).forEach((b) => b.classList.toggle('on', +b.dataset.ca === j));
            $('#muCard').innerHTML = `<div class="lx-cat-big">${a.th}</div><b>${esc(a.n)}</b><ul class="lx-ai-kv"><li><span>النوع</span><b>${esc(a.t)}</b></li><li><span>التكرارات</span><b>${a.c}</b></li><li><span>الصيغ</span><b dir="ltr">SVG · PDF</b></li></ul><div class="lx-cat-map"><img src="${M}design-t.jpg" alt=""><svg viewBox="0 0 1000 1000" preserveAspectRatio="none">${a.b.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</svg></div>`; };
          $$('.lx-cat-grid button', DL).forEach((b) => b.addEventListener('click', () => show(+b.dataset.ca))); show(0); } };
    };
    const muEdit = (k, c) => {
      const svg = $('#muEd'), P = c.pcs, els = $$('#muP > svg', DL); let tool = 'sel', sel = -1, drag = null;
      const place = (j) => { const p = P[j], e = els[j]; e.setAttribute('x', p.b[0] + p.dx); e.setAttribute('y', p.b[1] + p.dy); e.style.transform = p.r ? `rotate(${p.r}deg)` : ''; e.style.transformOrigin = `${p.b[0] + p.dx + p.b[2] / 2}px ${p.b[1] + p.dy + p.b[3] / 2}px`; e.style.transformBox = 'view-box'; };
      const info = () => { const box = $('#muS'); if (sel < 0) { box.innerHTML = ''; return; } const p = P[sel], a = SD(k).assets[p.ai], x = p.b[0] + p.dx, y = p.b[1] + p.dy, w = p.b[2], h = p.b[3], hs = 7;
        box.innerHTML = `<rect class="bb" x="${x}" y="${y}" width="${w}" height="${h}"/>` + [[x, y], [x + w, y], [x, y + h], [x + w, y + h], [x + w / 2, y], [x + w / 2, y + h], [x, y + h / 2], [x + w, y + h / 2]].map(([a1, b1]) => `<rect class="hd" x="${a1 - hs / 2}" y="${b1 - hs / 2}" width="${hs}" height="${hs}"/>`).join('');
        $('#muInfo').innerHTML = `<div class="sto-sel1"><span class="sto-th">${a.th}</span><b>${esc(a.n)}</b><small>${esc(a.t)} · ${a.c} موضعًا</small></div><div class="sto-xy"><span>X<b>${Math.round(x)}</b></span><span>Y<b>${Math.round(y)}</b></span><span>W<b>${Math.round(w)}</b></span><span>R<b>${p.r}°</b></span></div>`; };
      $('#muTools').addEventListener('click', (e) => { const b = e.target.closest('[data-tool]'); if (!b) return; const t = b.dataset.tool;
        if (t === 'reset') { P.forEach((p, j) => { p.dx = 0; p.dy = 0; p.r = 0; place(j); }); info(); return; }
        if (t === 'rot' && sel >= 0) { P[sel].r = (P[sel].r + 15) % 360; place(sel); info(); return; }
        if (t === 'zoom') { svg.classList.toggle('z'); return; }
        tool = t; $$('#muTools [data-tool]', DL).forEach((x) => x.classList.toggle('on', x === b)); });
      svg.addEventListener('pointerdown', (e) => { const el = e.target.closest('#muP > svg'); if (!el) { sel = -1; info(); return; } e.preventDefault(); sel = +el.dataset.j; info();
        const r = svg.getBoundingClientRect(); drag = { x: e.clientX, y: e.clientY, k: 1000 / r.width, dx: P[sel].dx, dy: P[sel].dy }; svg.setPointerCapture(e.pointerId); });
      svg.addEventListener('pointermove', (e) => { if (!drag || sel < 0) return; P[sel].dx = drag.dx + (e.clientX - drag.x) * drag.k; P[sel].dy = drag.dy + (e.clientY - drag.y) * drag.k; place(sel); info(); });
      const up = () => { drag = null; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    };
    ORDX.forEach((k) => { const [name, , what] = stations[k];
      MU[k] = { title: `${name}: ${SN[k].name}`, draw: (o, c) => {
        const d = SD(k), names = [...d.layers, 'الأصول وخطوات البناء'], open = c.lay == null ? -1 : c.lay;
        const card = `<div class="lx-dcard"><div class="lx-dth">${d.assets.slice(0, 15).map((a) => `<span>${a.th}</span>`).join('')}</div></div>`;
        const sheets = names.map((n, i) => `<div class="lx-sh" data-ly="${i}" style="--i:${i}">${i < 4 ? `<img src="media/${k}/layer-${i + 1}.jpg" alt="${esc(n)}">` : card}</div>`).join('');
        const calls = names.map((n, i) => `<button type="button" class="lx-call" data-ly="${i}" style="--i:${i}"><i class="lx-ln"></i><span class="svi">${IC(LIC[i])}</span><b>${i + 1} · ${esc(n)}</b></button>`).join('');
        let panel = '';
        if (open >= 0) { const r = muPanel(k, open, c); c._after = r.after;
          panel = `<div class="lx-open"><div class="lx-open-h"><span class="svi">${IC(LIC[open])}</span><b>الطبقة ${open + 1} · ${esc(names[open])}</b><small>${r.note}</small><button type="button" class="lx-close" aria-label="رجوع إلى الطبقات">×</button></div>${r.body}</div>`; } else c._after = null;
        return { pane: `<div class="lx-ref2"><span>المحطة</span><b>${name}</b><small>${what} يرى الزائر طبقات بناء الزخرفة واحدة بعد أخرى.</small></div>
            <div class="lx-lrows">${names.map((n, i) => `<button type="button" data-ly="${i}" class="${open === i ? 'on' : ''}"><i>${i + 1}</i><span><b>${esc(n)}</b><small>${LXD[i]}</small></span></button>`).join('')}</div>`,
          view: `<div class="lx-stack${open >= 0 ? ' has-open' : ''}" id="lxStack"><div class="lx-pile">${sheets}</div><div class="lx-calls">${calls}</div>${panel}</div>`,
          foot: `<span>${open >= 0 ? `<b>الطبقة ${open + 1} · ${esc(names[open])}</b> · اضغط × أو خارج اللوحة لتعود الطبقة إلى مكانها` : 'اضغط أي طبقة أو اسمها لتظهر بتفاصيلها كاملة'}</span>`,
          after: () => {
            const set = (v) => { c.lay = v; render(); };
            $('#lxPane').onclick = (e) => { const b = e.target.closest('[data-ly]'); if (b) set(+b.dataset.ly === open ? null : +b.dataset.ly); };
            $('#lxV').onclick = (e) => { if (e.target.closest('.lx-close')) { set(null); return; } if (open >= 0) { if (!e.target.closest('.lx-open')) set(null); return; } const s = e.target.closest('[data-ly]'); if (s) set(+s.dataset.ly); };
            if (c._after) c._after();
          } };
      } }; });

    const CFG = [
      { ic: 'ex-math', sec: 'التعليم العام', items: MATH, order: ORDX },
      { ic: 'ex-lab', sec: 'التعليم الجامعي والبحث', items: UNI, order: ORDX },
      { ic: 'ex-laser', sec: 'التدريب المهني والحرفي', items: CR, order: ORDX },
      { ic: 'ex-gen', sec: 'البرمجة والذكاء الاصطناعي', items: PG, order: ORDX },
      { ic: 'ex-kiosk', sec: 'المتاحف والمعارض', items: MU, order: ORDX }];
    $$('.ln-ex').forEach((b) => b.addEventListener('click', () => open(CFG[+b.dataset.ex])));
    DL.addEventListener('click', (e) => {
      if (e.target === DL || e.target.closest('.ln-x')) { DL.close(); return; }
      const s = e.target.closest('[data-sk]'); if (s) { ctx.k = s.dataset.sk; ctx.o = 0; ctx.sel = 0; ctx.ai = 0; ctx.i = null; ctx.P = null; ctx.done = -1; ctx.lay = null; render(); return; }
      const o = e.target.closest('#lxOpt [data-o]'); if (o) { ctx.o = +o.dataset.o; if (ctx.P) ctx.P = null; render(); }
    });
  }
};


/* ---------- city template v1 (founder 2026-12-09 05:17): placeholders until sources are registered ---------- */
function cityPage() {
  const seen = (el, f, th = 0.3) => { if (!el) return; if (reduce) return f(); const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); f(); } }, { threshold: th }); io.observe(el); };
  /* gate: an expressive skyline built from NASAQ shapes (not real buildings) */
  const sky = $('#cySky');
  if (sky) { let o = '', x = 0, k = 0; const r = (n) => { k = (k * 9301 + 49297 + n) % 233280; return k / 233280; };
    while (x < 1600) { const w = 60 + r(1) * 110, h = 90 + r(2) * 170, y = 360 - h, c = ['#2E2F2F', '#343434', '#3B3936'][Math.floor(r(3) * 3)];
      o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
      const tn = Math.floor(w / 14); for (let i = 0; i < tn; i++) o += `<path d="M${x + i * 14 + 2} ${y}l5 -9l5 9z" fill="${c}"/>`;
      const rows = Math.floor(h / 46); for (let rr = 0; rr < rows; rr++) for (let cc = 0; cc < Math.floor(w / 34); cc++) if (r(4) > .45) o += `<rect x="${x + 12 + cc * 34}" y="${y + 22 + rr * 46}" width="8" height="${r(5) > .5 ? 14 : 8}" fill="#A48A65" opacity="${(.18 + r(6) * .3).toFixed(2)}"/>`;
      x += w + 2 + r(7) * 18; }
    sky.innerHTML = o + '<rect y="352" width="1600" height="8" fill="#A48A65" opacity=".35"/>'; }
  /* sites: schematic map, pins and card */
  const map = $('#cyMap');
  if (map) { let g = ''; for (let i = 0; i <= 1000; i += 50) g += `<path d="M${i} 0V560" class="g${i % 250 ? '' : ' m'}"/>`; for (let i = 0; i <= 560; i += 50) g += `<path d="M0 ${i}H1000" class="g${i % 250 ? '' : ' m'}"/>`;
    g += '<path d="M470 -20C520 90 450 180 500 280S470 470 520 580" class="wd"/><path d="M470 -20C520 90 450 180 500 280S470 470 520 580" class="wdl"/>';
    g += '<path d="M380 360C420 420 470 470 600 470S640 540 560 580L360 580C330 500 330 420 380 360Z" class="oa"/>';
    g += '<path d="M160 160H380V360H160Z" class="zn"/>';
    g += '<g transform="translate(930 70)"><path d="M0 -26L8 0L0 26L-8 0Z" class="cp"/><path d="M0 -26L8 0L-8 0Z" class="cpn"/></g>';
    map.innerHTML = g; }
  const card = $('#cyCard'), pins = $$('.cy-pin');
  const CDATA = JSON.parse($('#city-data')?.textContent || '[]'), RL = { A: 'موثوقية مرتفعة', B: 'موثوقية جيدة', C: 'موثوقية متوسطة', D: 'استكشافية', U: 'غير متحقق' };
  const show = (i) => { pins.forEach((p, j) => p.classList.toggle('on', j === i)); const q = CDATA[i] || {};
    card.innerHTML = `<p class="cy-cn">${String(i + 1).padStart(2, '0')}</p><h3>${esc(q.n || '')}</h3><p class="cy-ct">${esc(q.t || '')}</p><dl><dt>الوصف</dt><dd>${esc(q.d || '')}</dd><dt>العناصر البصرية</dt><dd>${esc(q.v || '—')}</dd><dt>المصدر</dt><dd><a href="#status">${esc(q.s || '')}</a></dd><dt>مستوى الموثوقية</dt><dd><span class="cy-tag">${q.r} · ${RL[q.r] || ''}</span></dd></dl>`; };
  pins.forEach((p, i) => p.addEventListener('click', () => show(i)));
  if (pins.length) { show(0); seen($('.cy-map'), () => $('.cy-map').classList.add('in')); }
  /* architecture: the six axes, one opened at a time, cycling while on screen */
  const AC = $$('.cy-ac'); let ai = 0, at = 0, user = 0;
  const open = (i) => AC.forEach((c, j) => c.classList.toggle('on', j === i));
  AC.forEach((c, i) => c.addEventListener('click', () => { user = Date.now(); ai = i; open(i); }));
  if (AC.length) { open(0); if (!reduce) new IntersectionObserver((es) => { const v = es.some((x) => x.isIntersecting); clearInterval(at); if (v) at = setInterval(() => { if (Date.now() - user < 8000) return; ai = (ai + 1) % AC.length; open(ai); }, 2800); }, { threshold: .3 }).observe($('#cyArch')); }
  /* graph: nodes on an ellipse around the city, lines drawn on arrival */
  const G = $('#cyGraph');
  if (G) { const N = $$('.cy-gn', G), L = $('.cy-gl', G); const lay = () => { const n = N.length; let s = '';
      N.forEach((el, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n, x = 50 + 38 * Math.cos(a), y = 50 + 36 * Math.sin(a); el.style.left = x + '%'; el.style.top = y + '%';
        s += `<path d="M500 280L${x * 10} ${y * 5.6}" style="--d:${i * .12}s"/>`; }); L.innerHTML = s; };
    lay(); seen(G, () => G.classList.add('in')); }
  /* editorial model (founder 23:02): site rows open one at a time */
  $$('.cx-rh').forEach((b) => b.addEventListener('click', () => { const li = b.closest('.cx-row'), was = li.classList.contains('on');
    $$('.cx-row').forEach((r) => { r.classList.remove('on'); $('.cx-rh', r).setAttribute('aria-expanded', 'false'); }); if (!was) { li.classList.add('on'); b.setAttribute('aria-expanded', 'true'); } }));
  seen($('.cx-stages'), () => $('.cx-stages').classList.add('in'));
  /* sites: list on the right, one detail panel on the left (founder 23:39) */
  const SL = $$('.cx-sl'), PN = $$('.cx-pn');
  SL.forEach((b) => b.addEventListener('click', () => { const k = +b.dataset.p;
    SL.forEach((x) => { const on = +x.dataset.p === k; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    PN.forEach((x) => { const on = +x.dataset.p === k; x.classList.toggle('on', on); x.setAttribute('aria-hidden', !on); }); }));
  /* status: bars fill on arrival (all 0 until research begins) */
  seen($('.cy-cover'), () => $('.cy-cover').classList.add('in'));
}

/* ---------- identity page (founder 2026-12-10): editions rail ---------- */
function identityPage() {
  const ED = $$('.idn-ed'), DD = $$('.idn-edd');
  ED.forEach((b) => b.addEventListener('click', () => { const k = +b.dataset.e;
    ED.forEach((x) => { const on = +x.dataset.e === k; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    DD.forEach((x) => { const on = +x.dataset.e === k; x.classList.toggle('on', on); x.setAttribute('aria-hidden', !on); }); }));
}

/* ---------- domain pages (founder 2026-12-10): typology tabs, dallah anatomy ---------- */
function domainPage() {
  const TB = $$('.ark-tb'), PN = $$('.ark-pn');
  TB.forEach((b) => b.addEventListener('click', () => { const k = +b.dataset.t;
    TB.forEach((x) => { const on = +x.dataset.t === k; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    PN.forEach((x) => { const on = +x.dataset.t === k; x.classList.toggle('on', on); x.setAttribute('aria-hidden', !on); }); }));
  const PT = $$('.obj-pt'), DR = $('.obj-dr');
  const pick = (p) => { if (DR) { DR.dataset.on = p; DR.querySelectorAll('[data-part],[data-co]').forEach((n) => n.classList.toggle('hl', (n.dataset.part || n.dataset.co) === p)); } PT.forEach((x) => { const on = x.dataset.part === p; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); };
  PT.forEach((b) => b.addEventListener('click', () => pick(b.dataset.part)));
  if (PT.length) pick(PT[0].dataset.part);
}
/* School page v2 (founder 2026-12-07 09:02): one-sided curtain and new compositions from the school's approved assets. */
function layerKit(D, M) { // shared by the layers motion (section 3) and the curtain (section 5)
  /* peel stack (founder 09:15): layer 1 (vector) on top; dragging it left→right peels it away to reveal the layer behind, and so on.
     Each layer carries an overlay computed from the published asset boxes: elements (2), measurements (3), equations and code (4). */
  const A = D.assets.filter((a) => a.boxes && a.boxes.length), NM = [...D.layers, 'التمثيل البرمجي'], N = NM.length;
  const rows = []; A.filter((a) => a.tier !== 'ground').forEach((a) => { const g = {}; a.boxes.forEach((b) => { (g[Math.round(b[1])] = g[Math.round(b[1])] || []).push(b); });
    Object.values(g).forEach((r) => { if (r.length < 3) return; r.sort((p, q) => p[0] - q[0]); const p = +(r[1][0] - r[0][0]).toFixed(1); if (p < 4) return; if (r.slice(1).some((b, i) => Math.abs(b[0] - r[i][0] - p) > 1.5)) return; rows.push({ a, r, p }); }); });
  const R = []; rows.sort((x, y) => y.r.length * y.r[0][2] - x.r.length * x.r[0][2]).forEach((x) => { if (R.length < 4 && !R.some((y) => y.a.n === x.a.n || Math.abs(y.r[0][1] - x.r[0][1]) < 40)) R.push(x); });
  const mirrored = (a) => a.boxes.length > 1 && a.boxes.every((b) => a.boxes.some((c) => Math.abs(1000 - c[0] - c[2] - b[0]) < 1.5 && Math.abs(c[1] - b[1]) < 1.5));
  const MIR = A.filter((a) => a.tier !== 'ground' && mirrored(a)).length;
  const lb = (x, y, t, c = '') => `<span class="cl-lb ${c}" style="left:${x / 10}%;top:${y / 10}%">${t}</span>`;
  const HUE = ['#2B7FD8', '#A3432E', '#5E7B4C', '#B5782F', '#7A4FA0', '#1F8A8A', '#C2417C', '#6B6B2E'];
  const over = (i) => {
    if (i === 1) { let s = '', t = '', n = 0; A.forEach((a, ai) => { if (a.tier === 'ground') return; const c = HUE[n++ % HUE.length];
        a.boxes.slice(0, 60).forEach(([x, y, w, h], j) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="stroke:${c}"/>`; if (!j && w * h > 300) t += lb(x + w / 2, y + h / 2, n, 'n'); }); });
      return `<svg viewBox="0 0 1000 1000" preserveAspectRatio="none" class="cl-o2">${s}</svg>${t}`; }
    if (i === 2) { let s = '<path d="M500 0V1000M0 500H1000" class="ax"/>', t = lb(500, 3, 'x = 500', 'a') + lb(4, 500, 'y = 500', 'a');
      for (let v = 0; v <= 1000; v += 25) { const L = v % 100 ? 6 : 14; s += `<path d="M${v} 0v${L}M0 ${v}h${L}" class="tk"/>`; if (!(v % 100) && v && v < 1000) t += lb(v, 2.6, v, 'r') + lb(2.4, v, v, 'r'); }
      s += '<path d="M0 0H1000M0 0V1000" class="rl"/>';
      R.forEach(({ a, r, p }, k) => { const [b0, b1] = r, y = b0[1] - 10, last = r[r.length - 1]; s += `<path d="M${b0[0]} ${y}H${b1[0]}M${b0[0]} ${y - 5}v10M${b1[0]} ${y - 5}v10" class="dm"/><path d="M${b0[0]} ${b0[1] + b0[3] + 8}h${b0[2]}" class="dm2"/><path d="M${b0[0]} ${b0[1]}H${last[0] + last[2]}" class="sp"/>`;
        t += lb((b0[0] + b1[0]) / 2, y - 14, `خطوة ${p}`, 'd') + lb(b0[0] + b0[2] / 2, b0[1] + b0[3] + 18, `${+b0[2].toFixed(1)}`, 'w'); });
      return `<svg viewBox="0 0 1000 1000" preserveAspectRatio="none" class="cl-o3">${s}</svg>${t}`; }
    if (i === 3) { let s = '', t = '';
      R.forEach(({ a, r, p }) => { const x0 = +r[0][0].toFixed(1), y = r[0][1] + r[0][3] / 2; s += r.map((b) => `<circle cx="${b[0]}" cy="${y}" r="4"/>`).join('') + `<path d="M${r[0][0]} ${y}H${r[r.length - 1][0]}" class="ln"/>`;
        t += lb(500, r[0][1] - 4, `x<sub>i</sub> = ${x0} + ${p}·i ، i = 0…${r.length - 1}`, 'eq'); });
      s += '<path d="M500 0V1000" class="mx"/>';
      t += lb(500, 965, `x′ = 1000 − x · ${MIR} أصلًا متناظرًا حول المحور`, 'eq2');
      const top = [...A].filter((a) => a.tier !== 'ground').sort((p, q) => q.copies - p.copies).slice(0, 4);
      t += `<pre class="cl-code" dir="ltr">${top.map((a) => `repeat("${esc(a.name)}", n=${a.copies})`).join('\n')}\nΣ n = ${A.reduce((s2, a) => s2 + a.copies, 0)}</pre>`;
      return `<svg viewBox="0 0 1000 1000" preserveAspectRatio="none" class="cl-o4">${s}</svg>${t}`; }
    return '';
  };
  const codeL = () => { // illustrative program view: one call per instance, written where the instance sits (not the engine's code)
    let bg = ''; const lines = [`# ${esc(D.key)}.compose — تمثيل توضيحي`, 'from nasaq import Canvas, asset, place, mirror', 'canvas = Canvas(1000, 1000)', ...A.filter((a) => a.tier !== 'ground').map((a) => `${'a' + A.indexOf(a)} = asset("${esc(a.name)}")  # ×${a.copies}`)];
    for (let i = 0; i < 70; i++) bg += `<span>${lines[i % lines.length]}</span>`;
    let fg = ''; A.filter((a) => a.tier !== 'ground').forEach((a) => a.boxes.slice(0, 24).forEach(([x, y, w, h]) => { if (w * h < 120 || w * h > 40000) return;
      fg += `<span class="cp" style="left:${x / 10}%;top:${y / 10}%;width:${w / 10}%;height:${h / 10}%"><i>place(a${A.indexOf(a)}, ${Math.round(x)}, ${Math.round(y)})</i></span>`; }));
    return `<div class="cl-cbg" dir="ltr">${bg}</div><div class="cl-cfg" dir="ltr">${fg}</div><pre class="cl-cmain" dir="ltr">for i in range(n):\n    x = x0 + step * i\n    place(el, x, y)\nmirror(axis=500)\nverify(canvas)</pre>`; };
  const art = (i) => (i < 4 ? `<img src="${M}layer-${i + 1}.jpg" alt="${esc(NM[i])}">${over(i)}` : codeL());
  return { NM, N, art };
}
function curtainV2(C, D, M) {
  /* robust reveal (founder 2026-12-09 03:48: "still not working"): the vector layer is a box whose left edge follows the handle,
     with its content pinned to the full width; no clip-path or custom properties, and mouse/touch fall-backs beside pointer events. */
  const { NM, N, art } = layerKit(D, M);
  C.innerHTML = NM.map((n, i) => i === 0
    ? `<div class="cl-l cl-top" data-i="0"><div class="cl-in">${art(0)}<span class="lab">1 · ${esc(n)}</span></div></div>`
    : `<div class="cl-l cl-und${i === 4 ? ' cl-prog' : ''}" data-i="${i}">${art(i)}<span class="lab">${i + 1} · ${esc(n)}</span></div>`).join('') + '<span class="bar"><i>⟷</i></span>';
  const L = $$('.cl-l', C), top = L[0], inn = $('.cl-in', top), bar = $('.bar', C); let under = 1, X = 50;
  const size = () => { inn.style.width = C.clientWidth + 'px'; inn.style.height = C.clientHeight + 'px'; };
  const draw = (anim) => { C.classList.toggle('anim', !!anim);
    L.forEach((l, i) => { if (i) l.style.display = i === under ? 'block' : 'none'; });
    top.style.left = X + '%'; bar.style.left = X + '%';
    $$('#pickB .s2-lp').forEach((b) => { const on = +b.dataset.k === under; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
  $('#pickB').innerHTML = NM.map((n, k) => k ? `<button type="button" class="s2-lp" data-k="${k}">${k < 4 ? `<img src="${M}layer-${k + 1}.jpg" alt="">` : '<span class="s2-codeic">{ }</span>'}<span><b>${k + 1}</b>${esc(n)}</span></button>` : '').join('');
  let on = false; const at = (x) => { const r = C.getBoundingClientRect(); X = Math.min(100, Math.max(0, (x - r.left) / r.width * 100)); draw(false); };
  if (window.PointerEvent) {
    C.addEventListener('pointerdown', (e) => { on = true; try { C.setPointerCapture(e.pointerId); } catch (_) {} at(e.clientX); e.preventDefault(); });
    C.addEventListener('pointermove', (e) => { if (on) at(e.clientX); });
    const end = () => { on = false; }; C.addEventListener('pointerup', end); C.addEventListener('pointercancel', end); C.addEventListener('lostpointercapture', end);
  } else {
    C.addEventListener('mousedown', (e) => { on = true; at(e.clientX); e.preventDefault(); }); addEventListener('mousemove', (e) => { if (on) at(e.clientX); }); addEventListener('mouseup', () => { on = false; });
    C.addEventListener('touchstart', (e) => { on = true; at(e.touches[0].clientX); }, { passive: true }); C.addEventListener('touchmove', (e) => { if (on) { at(e.touches[0].clientX); e.preventDefault(); } }, { passive: false }); C.addEventListener('touchend', () => { on = false; });
  }
  C.tabIndex = 0; C.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') X = Math.max(0, X - 5); else if (e.key === 'ArrowRight') X = Math.min(100, X + 5); else return; e.preventDefault(); draw(false); });
  $('#pickB').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; under = +b.dataset.k; X = 50; draw(true); });
  $('#cOpen').addEventListener('click', () => { under = under < N - 1 ? under + 1 : 1; X = 50; draw(true); });
  $('#cClose').addEventListener('click', () => { X = 0; draw(true); });
  // images inside must never start a native drag: that cancels the pointer and the handle stops (likely cause of «لا تتحرك»)
  $$('img', C).forEach((im) => { im.draggable = false; }); C.addEventListener('dragstart', (e) => e.preventDefault()); C.addEventListener('selectstart', (e) => e.preventDefault());
  size(); addEventListener('resize', size); if (window.ResizeObserver) new ResizeObserver(size).observe(C);
  draw(false);
}

function genV2(D, M) {
  if ($('#genList')?.dataset.static) { // curated patterns (recomposition methodology v1)
    const P = JSON.parse($('#gen-data').textContent), V = $('#genView'), L = $('#genList'), AN = Object.fromEntries(D.assets.map((a) => [a.name, a]));
    const show = (i) => { const p = P[i]; $$('.s2-gb', L).forEach((b) => b.classList.toggle('on', +b.dataset.p === i));
      V.innerHTML = `<div class="s2-pat"><img src="${M}recompose/${p.id}.svg" alt="${esc(p.t)}"><span class="s2-gtag">${esc(p.t)}</span></div>
        <div class="s2-pinfo"><div><p class="st-h">الفكرة</p><p>${esc(p.idea)}</p><p class="st-h">منطق إعادة التكوين</p><p>${esc(p.logic)}</p></div>
          <div><p class="st-h">الأصول المستخدمة</p><div class="s2-pa">${p.assets.map((n) => `<span title="${esc(n)}">${AN[n] ? AN[n].thumb : ''}<small>${esc(n)}</small></span>`).join('')}</div>
          <p class="st-h">العمليات</p><p>${p.ops.map(esc).join(' · ')}</p><p class="st-h">وحدة التكرار</p><p dir="ltr" class="s2-u">${esc(p.unit)}</p>
          <p class="st-h">الاستخدامات</p><p>${p.uses.map(esc).join(' · ')}</p><a class="btn" href="${M}recompose/${p.id}.svg" download>تنزيل SVG</a></div></div>`; };
    L.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b) show(+b.dataset.p); }); show(0); return; }
  const A = D.assets.filter((a) => a.tier !== 'ground' && a.boxes && a.boxes.length);
  const box0 = (a) => a.boxes[0];
  const bands = [];
  A.forEach((a) => { const rows = {}; a.boxes.forEach((b) => { (rows[Math.round(b[1])] = rows[Math.round(b[1])] || []).push(b); });
    Object.values(rows).forEach((r) => { if (r.length < 3) return; r.sort((p, q) => p[0] - q[0]); const p = r[1][0] - r[0][0], w = r[0][2]; if (p < w * 0.7 || p > w * 3) return;
      bands.push({ a, cell: [r[0][0] - (p - w) / 2, r[0][1], p, r[0][3]] }); }); });
  const uniq = (arr, f) => { const s = new Set(); return arr.filter((x) => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };
  const B = uniq(bands.sort((p, q) => q.cell[3] * q.cell[2] - p.cell[3] * p.cell[2]), (b) => b.a.n).filter((b) => b.cell[3] > 8).slice(0, 5);
  const sq = A.filter((a) => { const b = box0(a), r = b[2] / b[3]; return a.copies >= 2 && r > 0.6 && r < 1.6 && b[2] * b[3] > 900 && b[2] * b[3] < 200000; }).sort((p, q) => box0(q)[2] * box0(q)[3] - box0(p)[2] * box0(p)[3]);
  const tall = A.filter((a) => { const b = box0(a); return b[3] > b[2] * 1.2 && b[3] > 40; }).sort((p, q) => box0(q)[3] - box0(p)[3]);
  const big = sq[0], mid = sq[Math.min(1, sq.length - 1)], small = sq[Math.min(4, sq.length - 1)] || mid;
  const cr = (b, X, Y, W, H, tf) => `<g${tf ? ` transform="${tf}"` : ''}><svg x="${X}" y="${Y}" width="${W}" height="${H}" viewBox="${b.join(' ')}" preserveAspectRatio="xMidYMid meet"><use href="#gI"/></svg></g>`;
  const band = (bd, x, y, L, t, tf = '') => { const cw = t * bd.cell[2] / bd.cell[3], n = Math.ceil(L / cw); let o = ''; for (let i = 0; i < n; i++) o += `<svg x="${x + i * cw}" y="${y}" width="${cw}" height="${t}" viewBox="${bd.cell.join(' ')}" preserveAspectRatio="none"><use href="#gI"/></svg>`; return `<g${tf ? ` transform="${tf}"` : ''}><svg x="${x}" y="${y}" width="${L}" height="${t}" viewBox="${x} ${y} ${L} ${t}" overflow="hidden">${o}</svg></g>`; };
  const frame = (bd, t) => band(bd, 0, 0, 1000, t) + band(bd, 0, 1000 - t, 1000, t, 'rotate(180 500 500)') + band(bd, 0, 0, 1000, t, 'rotate(90 500 500)') + band(bd, 0, 0, 1000, t, 'rotate(-90 500 500)');
  const BG = '#FBF8F1';
  const G = [];
  if (B.length) G.push({ t: 'شرائط متناوبة', d: 'شرائط المدرسة مكدسة، وكل شريط يعكس سابقه.', svg: () => { const n = 7, h = 1000 / n; let o = ''; for (let i = 0; i < n; i++) { const bd = B[i % B.length]; o += band(bd, 0, i * h + h * 0.12, 1000, h * 0.76, i % 2 ? `scale(-1 1) translate(-1000 0)` : ''); } return o + `<path d="${Array.from({ length: n + 1 }, (_, i) => `M0 ${i * h}H1000`).join('')}" stroke="#252626" stroke-opacity=".25" stroke-width="2"/>`; } });
  if (big && mid) G.push({ t: 'ميدالية مركزية', d: 'عنصر رئيسي في المركز، تدور حوله ثمانية عناصر، ويحيط بالكل إطار من شريط المدرسة.', svg: () => { let o = B[0] ? frame(B[0], 70) : ''; o += `<circle cx="500" cy="500" r="300" fill="none" stroke="#252626" stroke-opacity=".25" stroke-width="2"/>`; for (let i = 0; i < 8; i++) o += cr(box0(mid), 500 - 55, 500 - 300 - 55, 110, 110, `rotate(${i * 45} 500 500)`); return o + cr(box0(big), 330, 330, 340, 340); } });
  if (sq.length >= 2) G.push({ t: 'تبليط متناوب', d: 'عنصران يتناوبان في شبكة، والثاني مدار ربع دورة.', svg: () => { const n = 5, s = 1000 / n, a1 = box0(sq[0]), a2 = box0(sq[Math.min(1, sq.length - 1)] === sq[0] ? mid : sq[1]); let o = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const odd = (r + c) % 2; o += cr(odd ? a2 : a1, c * s + s * 0.1, r * s + s * 0.1, s * 0.8, s * 0.8, odd ? `rotate(90 ${c * s + s / 2} ${r * s + s / 2})` : ''); } return o + `<path d="${Array.from({ length: n + 1 }, (_, i) => `M0 ${i * s}H1000M${i * s} 0V1000`).join('')}" stroke="#252626" stroke-opacity=".18" stroke-width="2"/>`; } });
  if (B.length && small) G.push({ t: 'إطار وحقل', d: 'إطار عريض من شريط المدرسة، وحقل من عنصر صغير بإزاحة نصفية.', svg: () => { const t = 110; let o = frame(B[Math.min(1, B.length - 1)], t) + band(B[0], t, t + 8, 1000 - 2 * t, 40) + band(B[0], t, 1000 - t - 48, 1000 - 2 * t, 40); const n = 5, s = (1000 - 2 * t) / n; for (let r = 0; r < n - 1; r++) for (let c = 0; c < n; c++) { const off = r % 2 ? s / 2 : 0; if (off && c === n - 1) continue; o += cr(box0(small), t + c * s + off + s * 0.2, t + 60 + r * s * 0.95 + s * 0.15, s * 0.6, s * 0.6); } return o; } });
  if (tall.length) G.push({ t: 'مروحة دورانية', d: 'عنصر واحد يدور اثنتي عشرة مرة حول المركز، فيصنع وردة جديدة.', svg: () => { const b = box0(tall[0]), h = 330, w = h * b[2] / b[3]; let o = `<circle cx="500" cy="500" r="${h + 40}" fill="none" stroke="#252626" stroke-opacity=".2" stroke-width="2"/>`; for (let i = 0; i < 12; i++) o += cr(b, 500 - w / 2, 500 - h - 20, w, h, `rotate(${i * 30} 500 500)`); return o + cr(box0(big), 420, 420, 160, 160); } });
  if (small && B.length) G.push({ t: 'نقشة متكررة', d: 'عنصر واحد بإزاحة نصفية بين شريطين، تصلح للأقمشة والورق.', svg: () => { let o = ''; const s = 125; for (let r = -1; r < 10; r++) for (let c = -1; c < 10; c++) o += cr(box0(mid), c * s + (r % 2 ? s / 2 : 0) + 20, r * s * 0.62 + 130, s * 0.55, s * 0.55); return `<svg x="0" y="120" width="1000" height="760" viewBox="0 120 1000 760">${o}</svg>` + band(B[0], 0, 30, 1000, 80) + band(B[0], 0, 890, 1000, 80, 'rotate(180 500 930)'); } });
  const wrap = (g, cls) => `<svg viewBox="0 0 1000 1000" class="${cls}" role="img" aria-label="${esc(g.t)}"><defs><image id="gI" href="${M}design-e.jpg" width="1000" height="1000" preserveAspectRatio="none"/></defs><rect width="1000" height="1000" fill="${BG}"/>${g.svg()}</svg>`;
  const L = $('#genList'), V = $('#genView');
  L.innerHTML = G.map((g, i) => `<button type="button" class="s2-gb" data-g="${i}"><span class="s2-gt">${wrap(g, 'mini')}</span><span><b>${i + 1} · ${esc(g.t)}</b><small>${esc(g.d)}</small></span></button>`).join('');
  const show = (i) => { V.innerHTML = wrap(G[i], 'big') + `<span class="s2-gtag">تكوين عرض · ${esc(G[i].t)}</span>`; $$('.s2-gb', L).forEach((b) => b.classList.toggle('on', +b.dataset.g === i)); };
  L.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (b) show(+b.dataset.g); });
  if (G.length) show(0);
}

const SV = [['assets', 'الأصول الرقمية'], ['studio', 'الاستوديو'], ['api', 'الواجهة البرمجية'], ['verify', 'التحقق'], ['make', 'التصنيع'], ['learn', 'التعليم']];
const servicesPage = () => {
  svcInteractive();
  const from = (location.hash.match(/^#from-([a-z]+)$/) || [])[1];
  const src = SCHOOLS.find((x) => x.key === from) || TRACKS.find((x) => x.key === from);
  if (src) { const f = $('#svcFrom'); f.hidden = false; f.textContent = `قادم من صفحة ${src.name}: الخدمات أدناه كلها تعمل على ${SCHOOLS.includes(src) ? 'هذه المدرسة' : 'هذا المسار'}.`; }
  const rows = [...SCHOOLS.map((x) => ({ k: x.key, n: x.name, ic: 'step-s-' + x.key, href: x.key + '.html' })), ...TRACKS.slice(1).map((x) => ({ k: x.key, n: x.name, ic: x.key, href: x.page }))];
  if (!$('#cov')) return;
  $('#cov').innerHTML = `<div class="cov-t" role="table" aria-label="الخدمات عبر المدارس والمسارات"><div class="cov-r cov-h" role="row"><span role="columnheader"></span>${SV.map(([k, n]) => `<span role="columnheader"><img class="lg-l" src="assets/icons/step-sv-${k}.svg" alt=""><img class="lg-d" src="assets/icons/step-sv-${k}-dark.svg" alt=""><small>${esc(n)}</small></span>`).join('')}</div>` +
    rows.map((r) => `<div class="cov-r${r.k === from ? ' on' : ''}" role="row"><a role="rowheader" href="${r.href}"><img class="lg-l" src="assets/icons/${r.ic}.svg" alt=""><img class="lg-d" src="assets/icons/${r.ic}-dark.svg" alt="">${esc(r.n)}</a>${SV.map(() => '<span role="cell" aria-label="متاح"><i></i></span>').join('')}</div>`).join('') + '</div>';
};
const sl = $('#svcLink'); if (sl) { const k = String(PAGE).replace(/^track-/, ''); if (k !== 'schools') sl.href = 'services.html#from-' + k; }
if (PAGE === 'identity') identityPage(); else if (PAGE === 'domain') domainPage(); else if (PAGE === 'city') cityPage(); else if (PAGE === 'services') servicesPage(); else if (PAGE === 'home') home(); else if (PAGE === 'track-schools') schoolsPage(); else if (String(PAGE).startsWith('track-')) trackPage(); else school();
}
