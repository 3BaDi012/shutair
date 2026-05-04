(function () {
  "use strict";

  const STRINGS = {
    ar: {
      skip: "تخطي إلى المحتوى",
      brand: "مجموعة الشطير",
      brandSub: "للمحاماة والاستشارات القانونية",
      navAbout: "من نحن",
      navServices: "مجالات العمل",
      navTeam: "الفريق",
      navReviews: "آراء العملاء",
      navContact: "تواصل",
      langLabel: "English",
      ctaHeader: "055&nbsp;222&nbsp;1597",
      heroEyebrow: "مكتب محاماة — ممارسة عامة",
      heroTitle: "الحق يُدار بخبرة، والمصلحة تُحمى بإتقان",
      heroLead:
        "نرافقك في مسارك القانوني بجدية واحتراف، من الاستشارة إلى التقاضي، مع التزام بالمصداقية والمتابعة الدقيقة لقضيتك.",
      heroCtaSecondary: "تعرّف على تجارب العملاء",
      telCaption: "اتصال مباشر",
      statRating: "متوسط التقييم",
      statRatingNote: "من ٥ — على Google Maps",
      statReviews: "مراجعة موثّقة",
      statReviewsNote: "مراجعات على Google Maps",
      statYears: "سنوات خبرة ميدانية",
      statYearsNote: "في أروقة العدالة",
      heroCaption: "هوية مهنية — حضور أمام العدالة",
      aboutTitle: "من نحن",
      aboutP1:
        "<strong>مجموعة الشطير للمحاماة والاستشارات القانونية</strong> بقيادة مالك المجموعة، المحامي والموثّق <strong>فيحان بن نقاء الشطير</strong>، يجمع المكتب بين الخبرة الميدانية والالتزام الأخلاقي بخدمة الموكّلين.",
      aboutP2:
        "أكثر من عشر سنوات في أروقة العدالة وحماية المصالح — نعمل بروح الفريق ودقة الإجراءات لنصل بك إلى أفضل مسار قانوني ممكن.",
      pill1: "سرية تامة",
      pill2: "متابعة مرحلية واضحة",
      pill3: "استشارات واستعجالات",
      aboutCardKicker: "تابعنا",
      aboutCardNote: "القنوات الرسمية للمجموعة على X",
      servicesTitle: "مجالات العمل",
      servicesSub: "ممارسة عامة تغطي احتياجات الأفراد والمنشآت",
      svc1t: "القضايا العمالية",
      svc1d: "متابعة المنازعات العمالية والمطالبات والإنهاءات وفق الأنظمة.",
      svc2t: "الدعاوى والمرافعات",
      svc2d: "إعداد المذكرات والمرافعة والدفاع أمام الجهات القضائية.",
      svc3t: "الاستشارات القانونية",
      svc3d: "رأي قانوني واضح، وخطة عمل قبل اتخاذ أي قرار.",
      svc4t: "التوثيق",
      svc4d: "إعداد ومراجعة الوثائق بما يتوافق مع متطلبات التوثيق.",
      teamTitle: "فريقنا القانوني المتميز",
      teamIntro:
        "نفخر في مجموعة الشطير للمحاماة والاستشارات القانونية بمستشارينا؛ فريقٌ يجمع بين الخبرة في تقييم المخاطر والعقود المنظمة، وساهم في مساعدة عدد كبير من الشركات والأفراد في استفساراتهم ضمن مجالات اختصاصنا. إذا كنت تبحث عن استشارة في العقارات أو العقود العامة أو القانون البحري أو التأمين أو أي مسألة قانونية أخرى، فإن مجموعة الشطير خيارٌ لمن يحتاج إلى معلومات دقيقة وسريعة في الشأن القانوني.",
      teamClosing:
        "بوصفتك موكّلاً لدينا، يمكنك توقّع نهجٍ مهنيٍ وشاملٍ لأي استشارة قانونية تقدّمها مجموعة الشطير للمحاماة والاستشارات القانونية. يتحدث فريقنا العربية ويتمتع بمؤهلات قانونية وخبرات عملية واسعة. وكروّاد في مجال الاستشارات القانونية، يساعدك فريقنا على اتخاذ تدابير توازن بين المخاطر والاحتياط في جميع المعاملات التجارية والقانونية.",
      teamGridLabel: "أعضاء الفريق القانوني",
      reviewsTitle: "آراء العملاء",
      reviewsSub: "مقتطفات من تقييمات العملاء على Google Maps",
      contactTitle: "ابدأ بخطوة واضحة",
      contactLead: "للاستشارة أو متابعة قضيتك، يُرجى الاتصال على الرقم الرئيسي أدناه.",
      contactCta: "حساب X — @AlshutairLAW",
      contactNote: "حساب X للمتابعة والأخبار؛ أسرع تعامل للاستعجالات يكون عبر الاتصال.",
      locationHint: "خدماتنا تشمل بريدة والمنطقة — كما يظهر في مراجعات Google Maps",
      reviewStars: "تقييم 5 من 5",
      reviewSource: "Google Maps",
      footerBrand: "مجموعة الشطير للمحاماة",
      footerTag: "الاستشارات القانونية",
      footerRights: "جميع الحقوق محفوظة",
      reviewPrev: "السابق",
      reviewNext: "التالي",
    },
    en: {
      skip: "Skip to content",
      brand: "Al-Shutair Law",
      brandSub: "Attorneys & Legal Consultancy",
      navAbout: "About",
      navServices: "Practice",
      navTeam: "Team",
      navReviews: "Client voices",
      navContact: "Contact",
      langLabel: "العربية",
      ctaHeader: "055&nbsp;222&nbsp;1597",
      heroEyebrow: "Law firm — general practice",
      heroTitle: "Rights handled with experience; interests protected with care",
      heroLead:
        "We guide you from first advice through litigation, with integrity, discretion, and disciplined follow-through on every file.",
      heroCtaSecondary: "Read client experiences",
      telCaption: "Direct call",
      statRating: "Average rating",
      statRatingNote: "Out of 5 — on Google Maps",
      statReviews: "Documented reviews",
      statReviewsNote: "Google Maps reviews",
      statYears: "Years in practice",
      statYearsNote: "In courtrooms and legal forums",
      heroCaption: "Professional presence — before the law",
      aboutTitle: "About the firm",
      aboutP1:
        "<strong>Al-Shutair Law Group</strong> is led by attorney and notary <strong>Fihan bin Niqa' Al-Shutair</strong>, combining field experience with an ethical commitment to every client.",
      aboutP2:
        "More than ten years protecting rights and interests — we work as a team with clear procedures to reach the strongest available legal path.",
      pill1: "Strict confidentiality",
      pill2: "Clear phased updates",
      pill3: "Consultations & urgent matters",
      aboutCardKicker: "Official channel",
      aboutCardNote: "Follow verified updates on X",
      servicesTitle: "Practice areas",
      servicesSub: "General practice for individuals and businesses",
      svc1t: "Labor disputes",
      svc1d: "Claims, terminations, and workplace matters under Saudi regulations.",
      svc2t: "Litigation & advocacy",
      svc2d: "Memoranda, hearings, and defense before judicial bodies.",
      svc3t: "Legal counsel",
      svc3d: "Clear opinions and a practical plan before you decide.",
      svc4t: "Notarization support",
      svc4d: "Drafting and review aligned with notarial requirements.",
      teamTitle: "Meet our elite legal team",
      teamIntro:
        "We take great pride in our legal consultants at Al-Shutair Law. Our team of professionals, experts in risk assessment and defined contractual agreements, have helped numerous companies and individuals with legal inquiries across our areas of expertise. When you need counsel on real estate, general contracts, marine law, insurance, or any other legal matter, Al-Shutair Law is the choice of many who require accurate, expedient guidance.",
      teamClosing:
        "As our client, you can expect a professional, comprehensive approach to every consultation from Al-Shutair Law and Legal Consultations. Our legal team works in Arabic and brings strong qualifications and experience. As leaders in legal consultancy, we help you balance risk and precaution across commercial and legal dealings.",
      teamGridLabel: "Legal team members",
      reviewsTitle: "Client voices",
      reviewsSub: "Excerpts from client reviews on Google Maps",
      contactTitle: "Take the next step",
      contactLead: "For a consultation or to follow up on your matter, please call the main number below.",
      contactCta: "X — @AlshutairLAW",
      contactNote: "Use X for updates and news; urgent matters are usually fastest by phone.",
      locationHint: "Serving Buraidah and the wider region — as reflected on Google Maps",
      reviewStars: "5 out of 5 stars",
      reviewSource: "Google Maps",
      footerBrand: "Al-Shutair Law Group",
      footerTag: "Legal consultancy",
      footerRights: "All rights reserved",
      reviewPrev: "Previous",
      reviewNext: "Next",
    },
  };

  /** Quotes shortened from Google Maps reviews (archived in `reviews.txt`). */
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

  /** Team roster (source: `team.txt`). */
  const TEAM = [
    {
      nameAr: "فيحان بن نقاء الشطير",
      nameEn: "Lawyer Fayhan bin Naqaa Al-Shutair",
      tagAr: "محامٍ",
      tagEn: "Lawyer",
      roleAr:
        "خبرة واسعة في الاستشارات القانونية وأكثر من 7 سنوات تخصصاً؛ يشرف على جوانب الشركات الاستشارية والمؤسسات ذات الصلة بخدمات الاستشارات القانونية.",
      roleEn:
        "Extensive experience in legal consultancy with more than seven years of specialization, covering consultative companies and legal firms tied to advisory services.",
    },
    {
      nameAr: "أحمد بن رجاء الجهني",
      nameEn: "Lawyer Ahmed bin Rajaa Al-Juhani",
      tagAr: "محامٍ",
      tagEn: "Lawyer",
      roleAr: "يتخصص في الشؤون الشرعية وجميع التطبيقات الحديثة للقضايا القانونية المعاصرة والمستجدة.",
      roleEn: "Specializes in Sharia matters and the modern application of ongoing, contemporary legal issues.",
    },
    {
      nameAr: "بدر بن عبدالله المحمادي",
      nameEn: "Lawyer Badr bin Abdullah Al-Mahmadi",
      tagAr: "محامٍ",
      tagEn: "Lawyer",
      roleAr:
        "يتخصص في التمثيل أمام القضاء وحدود الترافع؛ مرجع في المنازعات والفصل والدعاوى وتصفية العلاقات بمختلف أشكالها وأنواعها.",
      roleEn:
        "Specializes in court representation and litigation. Go-to counsel for disputes, dismissals, lawsuits, and dissolution in all forms and types.",
    },
    {
      nameAr: "فخر الدين محمد",
      nameEn: "Fakhr Al-Din Muhammad",
      tagAr: "مستشار قانوني",
      tagEn: "Legal consultant",
      roleAr: "مستشار قانوني مخضرم في العمل مع الشركات — الميزانيات والاستراتيجيات وقانون الإدارة.",
      roleEn: "Seasoned legal consultant with qualifications and experience advising companies on budgets, strategy, and management law.",
    },
    {
      nameAr: "أيمن غانم",
      nameEn: "Ayman Ghanem",
      tagAr: "مستشار قانوني",
      tagEn: "Legal consultant",
      roleAr: "خبير في قانون العقود والمنهجيات الوقائية؛ يراجع العقود ويعيد صياغتها لضمان نتائج تعاقدية ترضي الطرفين.",
      roleEn: "Expert in contract law and preventive legal methodologies; reviews and revises contracts so outcomes serve both parties.",
    },
  ];

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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
