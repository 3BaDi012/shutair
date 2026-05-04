(function () {
  "use strict";

  const VALUES_AR = [
    "الجودة والابتكار",
    "السرية التامة",
    "الشفافية والنزاهة",
    "السرعة والدقة",
  ];
  const VALUES_EN = [
    "Quality and innovation",
    "Strict confidentiality",
    "Transparency and integrity",
    "Speed and precision",
  ];

  const GOALS_AR = [
    "توفير أفضل الحلول القانونية لمجموعة واسعة من المستفيدين داخل المملكة العربية السعودية وخارجها.",
    "الالتزام بالأخلاقيات السامية لمهنة المحاماة.",
    "خدمة الشركات والمؤسسات التجارية والمصانع والأفراد الراغبين في الاستثمار داخل المملكة.",
    "العمل الجاد المخلص لتحقيق أهدافنا وأهداف عملائنا.",
  ];
  const GOALS_EN = [
    "Deliver sound legal solutions to a wide range of beneficiaries inside and outside the Kingdom of Saudi Arabia.",
    "Uphold the high ethics of the legal profession.",
    "Serve companies, commercial establishments, factories, and individuals seeking to invest within the Kingdom.",
    "Work diligently and in good faith toward our objectives and our clients’ objectives.",
  ];

  const BRANCHES_AR = ["الرياض", "جدة", "القصيم", "حائل", "ينبع"];
  const BRANCHES_EN = ["Riyadh", "Jeddah", "Al-Qassim", "Ha'il", "Yanbu"];

  const CLIENTS_AR = [
    "فرع شركة شاينا هوانكيو كونتراكتنج آند إنجينيرينغ كوربوريشن",
    "شركة عبدالرحمن النملة للمقاولات",
    "شركة فورميلا وان للمقاولات",
    "شركة الكمال العربية المحدودة",
    "شركة سمات العربية للخدمات اللوجستية",
    "شركة بروز العربية",
    "شركة نجم الثريا",
    "شركة ركن الأصيل",
    "شركة فارس القصيم",
    "شركة الجذور المتكاملة",
  ];
  const CLIENTS_EN = [
    "China Huanqiu Contracting & Engineering Corporation (branch)",
    "Abdulrahman Al-Namlah Contracting Company",
    "Formula One Contracting Company",
    "Al Kamal Arabia Limited Company",
    "Simat Arabia Logistics Services Company",
    "Brooz Arabia Company",
    "Najm Al Thuraya Company",
    "Rukn Al Aseel Company",
    "Faris Al Qassim Company",
    "Integrated Roots Company",
  ];

  const DOC_ITEMS_AR = [
    "الوكالات للأفراد والمؤسسات والشركات",
    "الإفراغات العقارية",
    "الرهن",
    "فك الرهن",
    "توثيق عقود الشركات",
    "الإفراغ والرهن",
    "الإقرار المالي",
  ];
  const DOC_ITEMS_EN = [
    "Powers of attorney for individuals, establishments, and companies",
    "Real estate conveyancing",
    "Mortgages",
    "Mortgage release",
    "Notarization of company contracts",
    "Conveyancing and mortgages",
    "Financial acknowledgments",
  ];

  const SERVICE_SECTIONS = [
    {
      titleAr: "الترافع والتقاضي",
      titleEn: "Litigation and pleading",
      bodyAr:
        "تمثيل العملاء في جميع إجراءات التقاضي لكافة أنواع القضايا (التجارية، العمالية، الجنائية، الحقوقية، العقارية، الأحوال الشخصية وغيرها) لدى المحاكم والجهات العدلية وأمام اللجان القضائية وشبه القضائية وعلى اختلاف أنواعها ودرجاتها القضائية.",
      bodyEn:
        "Representing clients across litigation for commercial, labor, criminal, civil, real estate, personal status, and other matters before courts, justice bodies, judicial and quasi-judicial committees, at all levels.",
    },
    {
      titleAr: "الاستشارات القانونية والشرعية",
      titleEn: "Legal and Sharia consultations",
      bodyAr:
        "تقديم الاستشارات القانونية والشرعية بشكل احترافي مع الامتثال الكامل للقوانين والأنظمة المحلية والاتفاقيات الدولية.",
      bodyEn:
        "Professional legal and Sharia-compliant consultations with full adherence to local laws, regulations, and international agreements.",
    },
    {
      titleAr: "صياغة العقود",
      titleEn: "Contract drafting",
      bodyAr: "إعداد ومراجعة العقود والاتفاقيات ومذكرات التفاهم على اختلاف أنواعها.",
      bodyEn: "Preparing and reviewing contracts, agreements, and memoranda of understanding across their various types.",
    },
    {
      titleAr: "التحكيم",
      titleEn: "Arbitration",
      bodyAr:
        "توفير وسائل بديلة لتسوية المنازعات تشمل التحكيم والصلح والوساطة القانونية والتسويات الودية، مع تمثيل الأطراف أثناء المفاوضات.",
      bodyEn:
        "Alternative dispute resolution including arbitration, conciliation, legal mediation, and amicable settlements, with representation during negotiations.",
    },
    {
      titleAr: "التركات والأوقاف والوصايا",
      titleEn: "Estates, endowments, and wills",
      bodyAr:
        "قسمة التركات وصياغة الوصايا وتنفيذها وإدارة الأوقاف والأصول والمسائل القانونية المرتبطة بالميراث والكيانات العائلية.",
      bodyEn:
        "Estate division, drafting and executing wills, managing endowments and assets, and legal matters related to inheritance and family entities.",
      subs: [
        {
          titleAr: "القضايا العقارية",
          titleEn: "Real estate matters",
          bodyAr: "خدمات قانونية في أنظمة العقار واللوائح والرهن العقاري.",
          bodyEn: "Legal services on real estate laws, regulations, and mortgages.",
        },
        {
          titleAr: "خدمة التسجيل العيني للعقار",
          titleEn: "In-kind real estate registration",
          bodyAr: "خدمة مخصصة للتسجيل العيني للعقار وفق ما نشر عن المكتب.",
          bodyEn: "In-kind property registration services as published by the firm.",
        },
      ],
    },
    {
      titleAr: "المنازعات التأمينية والمصرفية",
      titleEn: "Insurance and banking disputes",
      bodyAr:
        "تقديم استشارات قانونية وتمثيل للموكلين أمام الجهات القضائية واللجان شبه القضائية في المنازعات التأمينية والمصرفية.",
      bodyEn:
        "Legal consultations and representation before judicial and quasi-judicial committees in insurance and banking disputes.",
    },
    {
      titleAr: "قطاع الأعمال",
      titleEn: "Business sector",
      bodyAr:
        "ما يتعلق بالنظام التجاري، كتأسيس وتسجيل الشركات والوكالات التجارية والعلامات التجارية، وإعادة هيكلة الشركات بما يشمل تشكيل الكيانات وحلها وعمليات الدمج والاستحواذ، إضافة إلى حوكمة الشركات وتصفية الشركات والإفلاس.",
      bodyEn:
        "Commercial law including company formation, registration of agencies and trademarks, restructuring, entity formation and dissolution, mergers and acquisitions, corporate governance, liquidation, and bankruptcy matters.",
    },
    {
      titleAr: "الاستثمار الأجنبي",
      titleEn: "Foreign investment",
      bodyAr:
        "خدمات قانونية للاستثمار الأجنبي مثل إصدار التراخيص والسجلات التجارية والتمثيل أمام الجهات في المملكة العربية السعودية.",
      bodyEn:
        "Legal services for foreign investment such as licenses and commercial registrations, and representation before authorities in Saudi Arabia.",
    },
    {
      titleAr: "أنظمة العمل والتوظيف",
      titleEn: "Labor and employment",
      bodyAr:
        "خدمات قانونية في أنظمة العمل والمنازعات العمالية ولوائح العمل وما يتصل بها.",
      bodyEn: "Legal services on labor law, employment disputes, and work regulations.",
      subs: [
        {
          titleAr: "خدمة تنظيم لوائح العمل",
          titleEn: "Work regulations drafting and approval",
          bodyAr: "إعداد اللوائح الخاصة بالمنشآت لتنظيم العمل واعتمادها لدى وزارة الموارد البشرية.",
          bodyEn:
            "Drafting establishments’ internal work regulations for organizing employment and obtaining approval from the Ministry of Human Resources.",
        },
      ],
    },
  ];

  const STRINGS = {
    ar: {
      skip: "تخطي إلى المحتوى",
      brand: "الشطير",
      brandSub: "للمحاماة والاستشارات القانونية",
      navAbout: "من نحن",
      navServices: "خدماتنا القانونية",
      navClients: "عملاؤنا",
      navTeam: "الفريق",
      navReviews: "آراء العملاء",
      navContact: "تواصل",
      langLabel: "English",
      ctaHeader: "055&nbsp;222&nbsp;1597",
      heroEyebrow: "منشأة قانونية — مرخصة من وزارة العدل",
      heroTitle: "الشطير للمحاماة والاستشارات القانونية",
      heroLead:
        "نقدّم خدمات قانونية للمنشآت والأفراد وفق ما نشرته المؤسسة عن نفسها: تأسيس 2017م، وفريق يجمع الشهادات في المجالين الشرعي والقانوني مع خبرة عملية.",
      heroCtaSecondary: "مقتطفات من Google Maps",
      heroCtaMail: "alshutair.law@gmail.com",
      telCaption: "اتصال مباشر",
      statFounded: "سنة التأسيس",
      statFoundedNote: "وفق النشر الرسمي للمكتب",
      statBranches: "فروع بالمملكة",
      statBranchesNote: "الرياض، جدة، القصيم، حائل، ينبع",
      statMojValue: "وزارة العدل",
      statMoj: "الترخيص",
      statMojNote: "منشأة قانونية مرخصة",
      heroCaption: "صورة من النشر الرسمي للمكتب — قسم «من نحن»",
      aboutTitle: "من نحن",
      aboutP1:
        "<strong>الشطير للمحاماة والاستشارات القانونية</strong> منشأة قانونية <strong>مرخصة من وزارة العدل</strong>، <strong>تأسست في عام 2017م</strong>، وتقدّم الخدمات القانونية للمنشآت والأفراد. يعتمد المكتب على فريق متخصص يجمع بين الشهادات العلمية والفنية في المجالين الشرعي والقانوني والخبرات العملية.",
      aboutP2:
        "النص أعلاه مستخرج من النشر الرسمي للمكتب (مواد تعريفية) وليس توصية خارجية.",
      missionTitle: "رسالتنا",
      missionText:
        "نسعى بشكل دؤوب لتقديم أفضل الخدمات لعملائنا على أكمل وجه والمحافظة على سمعتنا والارتقاء بها دائماً والمساهمة في رفع الوعي القانوني لدى كافة أفراد المجتمع.",
      valuesTitle: "قيمنا",
      goalsTitle: "أهدافنا",
      aboutCardKicker: "بيانات الاتصال المنشورة",
      aboutBranchesTitle: "الفروع (حسب البطاقة المنشورة)",
      servicesTitle: "خدماتنا القانونية",
      servicesSub: "استخراج النصوص كما وردت في النشر الرسمي للمكتب",
      docSectionTitle: "خدمات التوثيق",
      teamTitle: "الفريق",
      teamIntro:
        "الأسماء والوصف أدناه مأخوذة من قائمة داخلية مرفقة بالمشروع (team.txt) ولم تُستخرج من صور النشر الرسمي؛ يُنصح بالتحقق مع المكتب.",
      teamClosing: "الادّعاءات التفصيلية عن الخبرة أو الترتيب تُثبت بالمستندات والاتصال المباشر.",
      teamGridLabel: "أعضاء الفريق",
      clientsTitle: "أبرز عملائنا",
      clientsSub: "كما ورد في النشر الرسمي للمكتب",
      reviewsTitle: "آراء العملاء",
      reviewsSub: "مقتطفات من نسخة مؤرشفة من تقييمات Google Maps",
      contactTitle: "تواصل",
      contactLead: "للاستشارة أو المتابعة، يُرجى استخدام البريد أو الهاتف المنشورين رسمياً.",
      contactNote:
        "مقتطفات آراء العملاء أدناه مأخوذة من نسخة مؤرشفة من مراجعات Google Maps ولا تغني عن الاطلاع على المصدر.",
      locationHint: "مراجعات Google Maps تشير إلى تعامل في بريدة وغيرها — راجع الخرائط للتفاصيل",
      reviewStars: "تقييم 5 من 5",
      reviewSource: "Google Maps (أرشيف)",
      footerBrand: "الشطير للمحاماة والاستشارات القانونية",
      footerTag: "AL SHUTAIR LAW FIRM",
      footerRights: "جميع الحقوق محفوظة",
      reviewPrev: "السابق",
      reviewNext: "التالي",
    },
    en: {
      skip: "Skip to content",
      brand: "Al-Shutair",
      brandSub: "Attorneys & legal consultancy",
      navAbout: "About",
      navServices: "Legal services",
      navClients: "Clients",
      navTeam: "Team",
      navReviews: "Client reviews",
      navContact: "Contact",
      langLabel: "العربية",
      ctaHeader: "055&nbsp;222&nbsp;1597",
      heroEyebrow: "Licensed legal entity — Ministry of Justice",
      heroTitle: "Al-Shutair Law and Legal Consultations",
      heroLead:
        "Legal services for organizations and individuals, as stated in the firm’s own published materials: established in 2017, with a team combining qualifications in Sharia and law and practical experience.",
      heroCtaSecondary: "Excerpts from Google Maps",
      heroCtaMail: "alshutair.law@gmail.com",
      telCaption: "Direct call",
      statFounded: "Year established",
      statFoundedNote: "Per the firm’s published materials",
      statBranches: "Branches in the Kingdom",
      statBranchesNote: "Riyadh, Jeddah, Al-Qassim, Ha'il, Yanbu",
      statMojValue: "Ministry of Justice",
      statMoj: "Licensing",
      statMojNote: "Licensed legal entity",
      heroCaption: "Image from the firm’s published “About” materials",
      aboutTitle: "About",
      aboutP1:
        "<strong>Al-Shutair Law and Legal Consultations</strong> is a <strong>legal entity licensed by the Ministry of Justice</strong>, <strong>established in 2017</strong>, providing legal services to establishments and individuals. The firm relies on a specialized team combining academic and technical qualifications in Sharia and law with practical experience.",
      aboutP2:
        "The paragraph above is taken from the firm’s own published brochure text, not an independent endorsement.",
      missionTitle: "Mission",
      missionText:
        "We work diligently to serve our clients to the fullest, maintain and enhance our reputation, and help raise legal awareness across society.",
      valuesTitle: "Values",
      goalsTitle: "Goals",
      aboutCardKicker: "Published contact details",
      aboutBranchesTitle: "Branches (per published card)",
      servicesTitle: "Legal services",
      servicesSub: "Wording taken from the firm’s published materials",
      docSectionTitle: "Documentation services",
      teamTitle: "Team",
      teamIntro:
        "Names and descriptions below come from an internal list bundled with this project (team.txt) and were not transcribed from the brochure images; please confirm with the firm.",
      teamClosing: "Specific experience claims should be verified with the firm and supporting documents.",
      teamGridLabel: "Team members",
      clientsTitle: "Selected clients",
      clientsSub: "As listed in the firm’s published materials",
      reviewsTitle: "Client reviews",
      reviewsSub: "Excerpts from an archived copy of Google Maps reviews",
      contactTitle: "Contact",
      contactLead: "For consultation or follow-up, please use the officially published phone and email.",
      contactNote:
        "Review excerpts below come from an archived Google Maps export and should be verified at the source.",
      locationHint: "Archived Google Maps reviews mention Buraidah and other locations — see Maps for details.",
      reviewStars: "5 out of 5 stars",
      reviewSource: "Google Maps (archive)",
      footerBrand: "Al-Shutair Law and Legal Consultations",
      footerTag: "AL SHUTAIR LAW FIRM",
      footerRights: "All rights reserved",
      reviewPrev: "Previous",
      reviewNext: "Next",
    },
  };

  /** Quotes shortened from an archived Google Maps export (`resources/reviews.txt`). */
  const REVIEWS = [
    {
      nameAr: "سليمان مصطفى",
      nameEn: "Soliman Mostafa",
      quoteAr:
        "حضرت إلى مجموعة الشطير عندي قضية عمالية… تم رفع القضية وكانوا معي بكل الخطوات ولله الحمد جابوا لي حقي كامل. مهما أتكلم عن الاحترام وحسن الضيافة ورحابة الصدر ما أوفيهم حقهم.",
      quoteEn:
        "I came to Al-Shutair with a labor case. They filed it and stayed with me at every step — thanks to God I received my full rights. Words fall short for the respect, hospitality, and patience.",
    },
    {
      nameAr: "سلمان الحربي",
      nameEn: "Salman Al-Harbi",
      quoteAr: "مكتب محاماة يعطي القضية حقها وكأنها قضيته الشخصية. أشكره من القلب على جهده معي في إنهاء قضيتي.",
      quoteEn:
        "A firm that treats your case as if it were their own. I thank them from the heart for the effort that closed my file.",
    },
    {
      nameAr: "يوسف",
      nameEn: "Yousef",
      quoteAr: "أفضل مكتب محاماة في بريدة للأمانة — تعامل راقٍ ومحامون فاهمون جداً. شكراً شكراً.",
      quoteEn: "Frankly the best law office in Buraidah — refined conduct and very capable lawyers. Thank you, thank you.",
    },
    {
      nameAr: "علي الوصيدي",
      nameEn: "Ali Alwusidy",
      quoteAr: "أفضل مكتب محاماة… ثقة، خبرة، ونجاح في القضايا.",
      quoteEn: "The best law office I have worked with — trust, experience, and results in cases.",
    },
    {
      nameAr: "حمودي",
      nameEn: "Hamoudy",
      quoteAr:
        "يشهد الله أنه أحسن محامٍ تعاملت معه — قمة في الأخلاق ومتقن لعمله. والحمد لله كسبت قضيتي بعد جهد. أنصح بالتعامل معه.",
      quoteEn:
        "The finest lawyer I have dealt with — outstanding ethics and mastery. Praise God, my case was won after real effort. I strongly recommend them.",
    },
    {
      nameAr: "غال لين",
      nameEn: "Gal Llen",
      quoteAr: "أشكر مكتب محاماة الشطير على مصداقيتهم وحسن تعاملهم وحرصهم الدائم.",
      quoteEn: "I thank Al-Shutair Law for credibility, excellent conduct, and constant diligence.",
    },
    {
      nameAr: "عبدالعزيز العتيبي",
      nameEn: "Abdulaziz Al-Otaibi",
      quoteAr: "أشكرهم على حسن الاستقبال والاجتهاد لصالح الموكل وعمل احترافي. أنصح بهم.",
      quoteEn: "Warm reception, hard work for the client, and professional service. I recommend them.",
    },
    {
      nameAr: "عبدو سلامة",
      nameEn: "Abdo Salama",
      quoteAr:
        "ما شاء الله — مكتب الشطير والعاملون فيه أشخاص يخدمونك بأقصى استطاعتهم وما يبخلون بشيء. أخص بالذكر الأستاذ صالح العتيبي — قمة الذوق والأخلاق.",
      quoteEn:
        "The team serves you to the fullest and holds nothing back. In particular, Mr. Saleh Al-Otaibi stands out for grace and character.",
    },
  ];

  /** Team roster — names/descriptions from `resources/team.txt` (not from brochure images). */
  const TEAM = [
    {
      nameAr: "فيحان بن نقاء الشطير",
      nameEn: "Fayhan bin Naqaa Al-Shutair",
      tagAr: "محامٍ",
      tagEn: "Lawyer",
      roleAr: "الاستشارات القانونية والعمل مع الشركات الاستشارية والمؤسسات المرتبطة بخدمات الاستشارات القانونية.",
      roleEn:
        "Legal consultancy and work with advisory companies and institutions related to legal advisory services.",
    },
    {
      nameAr: "أحمد بن رجاء الجهني",
      nameEn: "Ahmed bin Rajaa Al-Juhani",
      tagAr: "محامٍ",
      tagEn: "Lawyer",
      roleAr: "الشؤون الشرعية والتطبيقات المعاصرة للقضايا القانونية.",
      roleEn: "Sharia matters and contemporary applications of legal issues.",
    },
    {
      nameAr: "بدر بن عبدالله المحمادي",
      nameEn: "Badr bin Abdullah Al-Mahmadi",
      tagAr: "محامٍ",
      tagEn: "Lawyer",
      roleAr: "التمثيل أمام القضاء والمنازعات والدعاوى وتصفية العلاقات.",
      roleEn: "Court representation, disputes, lawsuits, and winding-up of relationships.",
    },
    {
      nameAr: "فخر الدين محمد",
      nameEn: "Fakhr Al-Din Muhammad",
      tagAr: "مستشار قانوني",
      tagEn: "Legal consultant",
      roleAr: "العمل مع الشركات في الميزانيات والاستراتيجيات وقانون الإدارة.",
      roleEn: "Advising companies on budgets, strategy, and management law.",
    },
    {
      nameAr: "أيمن غانم",
      nameEn: "Ayman Ghanem",
      tagAr: "مستشار قانوني",
      tagEn: "Legal consultant",
      roleAr: "قانون العقود؛ مراجعة العقود وإعادة صياغتها.",
      roleEn: "Contract law; contract review and redrafting.",
    },
  ];

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderServiceLongform(rtl) {
    const el = document.getElementById("serviceLongform");
    if (!el) return;
    const blocks = SERVICE_SECTIONS.map(function (sec) {
      const title = escapeHtml(rtl ? sec.titleAr : sec.titleEn);
      const body = escapeHtml(rtl ? sec.bodyAr : sec.bodyEn);
      let inner =
        "<article class=\"service-block\"><h3>" + title + "</h3><p>" + body + "</p>";
      if (sec.subs && sec.subs.length) {
        sec.subs.forEach(function (sub) {
          const st = escapeHtml(rtl ? sub.titleAr : sub.titleEn);
          const sb = escapeHtml(rtl ? sub.bodyAr : sub.bodyEn);
          inner += "<div class=\"service-sub\"><h4>" + st + "</h4><p>" + sb + "</p></div>";
        });
      }
      inner += "</article>";
      return inner;
    }).join("");

    const t = STRINGS[rtl ? "ar" : "en"];
    const docTitle = escapeHtml(t.docSectionTitle || "");
    const docItems = rtl ? DOC_ITEMS_AR : DOC_ITEMS_EN;
    const docList =
      "<article class=\"service-block\"><h3>" +
      docTitle +
      "</h3><ul class=\"doc-bullets\">" +
      docItems.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("") +
      "</ul></article>";

    el.innerHTML = blocks + docList;
  }

  function renderClients(rtl) {
    const el = document.getElementById("clientList");
    if (!el) return;
    const names = rtl ? CLIENTS_AR : CLIENTS_EN;
    el.innerHTML = names.map(function (n) { return "<li>" + escapeHtml(n) + "</li>"; }).join("");
  }

  function renderFactLists(rtl) {
    const vals = rtl ? VALUES_AR : VALUES_EN;
    const goals = rtl ? GOALS_AR : GOALS_EN;
    const branches = rtl ? BRANCHES_AR : BRANCHES_EN;
    document.querySelectorAll("[data-i18n-values]").forEach(function (node) {
      node.innerHTML = vals.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("");
    });
    document.querySelectorAll("[data-i18n-goals]").forEach(function (node) {
      node.innerHTML = goals.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("");
    });
    const branchLis = branches.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("");
    document.querySelectorAll("[data-i18n-branches], [data-i18n-branches-contact]").forEach(function (node) {
      node.innerHTML = branchLis;
    });
  }

  const html = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const reviewDeck = document.getElementById("reviewDeck");
  const reviewPrev = document.getElementById("reviewPrev");
  const reviewNext = document.getElementById("reviewNext");
  const reviewDots = document.getElementById("reviewDots");
  const teamGrid = document.getElementById("teamGrid");
  const yearEl = document.getElementById("year");

  let lang = "ar";
  let reviewIndex = 0;

  function applyLang(next) {
    lang = next;
    const rtl = lang === "ar";
    html.setAttribute("lang", lang);
    html.setAttribute("dir", rtl ? "rtl" : "ltr");
    const t = STRINGS[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key && t[key] != null) {
        el.innerHTML = t[key];
      }
    });
    const skip = document.querySelector(".skip-link");
    if (skip && t.skip) skip.textContent = t.skip;
    if (langToggle) {
      langToggle.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
      const label = langToggle.querySelector(".lang-label");
      if (label) label.textContent = t.langLabel;
    }
    if (reviewPrev) reviewPrev.setAttribute("aria-label", t.reviewPrev);
    if (reviewNext) reviewNext.setAttribute("aria-label", t.reviewNext);
    if (teamGrid && t.teamGridLabel) teamGrid.setAttribute("aria-label", t.teamGridLabel);
    renderFactLists(rtl);
    renderServiceLongform(rtl);
    renderClients(rtl);
    renderTeam();
    renderReviews();
  }

  function renderTeam() {
    if (!teamGrid) return;
    const rtl = lang === "ar";
    teamGrid.innerHTML = TEAM.map(function (m) {
      const name = escapeHtml(rtl ? m.nameAr : m.nameEn);
      const tag = escapeHtml(rtl ? m.tagAr : m.tagEn);
      const role = escapeHtml(rtl ? m.roleAr : m.roleEn);
      return (
        '<article class="team-card">' +
        '<header class="team-card-head">' +
        '<span class="team-tag">' +
        tag +
        "</span>" +
        '<h3 class="team-name">' +
        name +
        "</h3>" +
        "</header>" +
        '<p class="team-role">' +
        role +
        "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderReviews() {
    if (!reviewDeck) return;
    const rtl = lang === "ar";
    const t = STRINGS[lang];
    reviewDeck.innerHTML = REVIEWS.map(function (r, i) {
      const quote = rtl ? r.quoteAr : r.quoteEn;
      const name = rtl ? r.nameAr : r.nameEn;
      const active = i === reviewIndex ? " is-active" : "";
      return (
        '<div class="review-slide' +
        active +
        '" role="group" aria-roledescription="slide" aria-hidden="' +
        (i === reviewIndex ? "false" : "true") +
        '">' +
        '<div class="review-card">' +
        '<div class="review-stars" aria-label="' +
        (t.reviewStars || "5") +
        '">★★★★★</div>' +
        '<blockquote class="review-quote">' +
        quote +
        "</blockquote>" +
        '<div class="review-meta"><span class="review-name">' +
        name +
        '</span><span class="review-source">' +
        (t.reviewSource || "Google Maps") +
        "</span></div>" +
        "</div></div>"
      );
    }).join("");

    if (reviewDots) {
      reviewDots.innerHTML = REVIEWS.map(function (_, i) {
        return (
          '<button type="button" class="review-dot" aria-label="' +
          (lang === "ar" ? "انتقال إلى المراجعة " : "Go to review ") +
          (i + 1) +
          '" aria-current="' +
          (i === reviewIndex ? "true" : "false") +
          '" data-index="' +
          i +
          '"></button>'
        );
      }).join("");
      reviewDots.querySelectorAll(".review-dot").forEach(function (btn) {
        btn.addEventListener("click", function () {
          reviewIndex = Number(btn.getAttribute("data-index"));
          renderReviews();
        });
      });
    }
  }

  function stepReview(delta) {
    reviewIndex = (reviewIndex + delta + REVIEWS.length) % REVIEWS.length;
    renderReviews();
  }

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLang(lang === "ar" ? "en" : "ar");
    });
  }

  if (reviewPrev) reviewPrev.addEventListener("click", function () { stepReview(-1); });
  if (reviewNext) reviewNext.addEventListener("click", function () { stepReview(1); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") stepReview(lang === "ar" ? -1 : 1);
    if (e.key === "ArrowLeft") stepReview(lang === "ar" ? 1 : -1);
  });

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyLang("ar");
})();
