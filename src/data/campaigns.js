export const campaigns = [
  {
    id: 'gaza',
    slug: 'gaza',
    name: { ar: 'حملة أطفال غزة', en: 'Gaza Children Campaign' },
    summary: {
      ar: 'دعم عاجل للغذاء والدواء والتعليم لأكثر من 40,000 طفل في غزة.',
      en: 'Urgent food, medicine and education support for over 40,000 children in Gaza.',
    },
    description: {
      ar: 'يعيش آلاف الأطفال في غزة أوضاعاً إنسانية بالغة الصعوبة نتيجة النزاع المستمر. تعمل حملتنا على توفير الغذاء الآمن، الرعاية الطبية الطارئة، والدعم النفسي، إضافة إلى إعادة تأهيل مساحات تعليمية مؤقتة حتى لا يفقد هؤلاء الأطفال فرصتهم في التعلم والنمو الطبيعي.',
      en: 'Thousands of children in Gaza face extremely difficult humanitarian conditions due to the ongoing conflict. Our campaign provides safe food, emergency medical care, and psychological support, alongside rehabilitating temporary learning spaces so these children don\u2019t lose their chance to learn and grow.',
    },
    image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1400&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=1400&auto=format&fit=crop',
    ],
    goal: 500000,
    raised: 341250,
    donors: 8342,
    daysLeft: 21,
    updates: [
      { ar: 'تم توزيع 3,200 سلة غذائية هذا الأسبوع.', en: '3,200 food baskets distributed this week.' },
      { ar: 'افتتاح مساحة تعليمية مؤقتة جديدة لـ 150 طفلاً.', en: 'New temporary learning space opened for 150 children.' },
    ],
  },
  {
    id: 'ukraine',
    slug: 'ukraine',
    name: { ar: 'حملة أطفال أوكرانيا', en: 'Ukraine Children Campaign' },
    summary: {
      ar: 'مأوى دافئ وتعليم مستمر ودعم نفسي لأطفال المناطق المتضررة من الحرب.',
      en: 'Warm shelter, continued education and psychological support for children in war-affected regions.',
    },
    description: {
      ar: 'أدت الحرب في أوكرانيا إلى نزوح مئات الآلاف من العائلات، تاركة الأطفال دون استقرار أو تعليم منتظم. تركز حملتنا على توفير ملاجئ دافئة خلال الشتاء، مستلزمات مدرسية، وبرامج دعم نفسي متخصصة لمساعدة الأطفال على تجاوز أثر الصدمة.',
      en: 'The war in Ukraine has displaced hundreds of thousands of families, leaving children without stability or regular education. Our campaign focuses on providing warm shelters through winter, school supplies, and specialized psychological support programs to help children overcome trauma.',
    },
    image: 'https://images.unsplash.com/photo-1660406522603-40b5c1979551?q=80&w=1400&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1660406522603-40b5c1979551?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?q=80&w=1400&auto=format&fit=crop',
    ],
    goal: 400000,
    raised: 218900,
    donors: 5109,
    daysLeft: 34,
    updates: [
      { ar: 'تجهيز 900 حقيبة مدرسية للفصل الدراسي الجديد.', en: '900 school kits prepared for the new term.' },
      { ar: 'إطلاق برنامج دعم نفسي لـ 60 عائلة نازحة.', en: 'Psychological support program launched for 60 displaced families.' },
    ],
  },
  {
    id: 'winter-relief',
    slug: 'winter-relief',
    name: { ar: 'حملة الإغاثة الشتوية', en: 'Winter Relief Campaign' },
    summary: {
      ar: 'ملابس شتوية ووقود تدفئة للأطفال في مناطق النزاع.',
      en: 'Winter clothing and heating fuel for children in conflict zones.',
    },
    description: {
      ar: 'مع اقتراب فصل الشتاء، تصبح حاجة الأطفال النازحين للتدفئة والملابس الشتوية أكثر إلحاحاً. تهدف هذه الحملة لتوفير معاطف شتوية، بطانيات، ووقود تدفئة آمن لآلاف العائلات قبل حلول البرد القارس.',
      en: 'As winter approaches, the need for heating and warm clothing among displaced children becomes urgent. This campaign aims to provide winter coats, blankets, and safe heating fuel to thousands of families before the harsh cold sets in.',
    },
    image: 'https://images.unsplash.com/photo-1608889175638-9e0c1e2b1cb3?q=80&w=1400&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1608889175638-9e0c1e2b1cb3?q=80&w=1400&auto=format&fit=crop',
    ],
    goal: 250000,
    raised: 96400,
    donors: 2214,
    daysLeft: 45,
    updates: [
      { ar: 'شراء أول دفعة من 1,000 معطف شتوي.', en: 'First batch of 1,000 winter coats purchased.' },
    ],
  },
]

export const getCampaignBySlug = (slug) => campaigns.find((c) => c.slug === slug)
