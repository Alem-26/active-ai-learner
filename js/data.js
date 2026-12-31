window.APP_DATA = Object.freeze({
  phases: [
    { id: "before", seconds: 5 * 60, label: { ar: "Before (5m)", en: "Before (5m)" } },
    { id: "try", seconds: 15 * 60, label: { ar: "Try (15m)", en: "Try (15m)" } },
    { id: "ask", seconds: 15 * 60, label: { ar: "Ask (15m)", en: "Ask (15m)" } },
    { id: "check", seconds: 10 * 60, label: { ar: "Check (10m)", en: "Check (10m)" } },
    { id: "apply", seconds: 10 * 60, label: { ar: "Apply (10m)", en: "Apply (10m)" } }
  ],

  i18n: {
    ar: {
      pageTitle: "Active AI Learner — أداة التعلّم النشط",
      subtitle: "توجيه · مراقبة · إصلاح (SRL)",
      themeToggle: "داكن / فاتح",
      tabs: {
        session: "الجلسة",
        prompts: "المطالبات",
        habits: "العادات والفخاخ",
        verify: "المقال والتحقق"
      },
      timerHeading: "مؤقت الروتين (45–60 د)",
      start: "بدء",
      pause: "إيقاف",
      reset: "إعادة",
      phaseDone: "انتهت المرحلة. انتقل للخطوة التالية أو راجع مخرجاتك.",
      paused: "تم إيقاف المؤقت.",
      exampleHeading: "مثال ذكي للجلسة (قابل للتعديل)",
      useExample: "استعادة المثال",
      exampleRestored: "تمت استعادة المثال الذكي.",
      goalLabel: "الهدف (Steering)",
      tryLabel: "المحاولة المستقلة قبل AI",
      repairLabel: "نقطة العثور / الإصلاح (Repair)",
      promptsHeading: "مطالبات تمنع التفويض المعرفي",
      copyPrompt: "نسخ المطالبة",
      copiedPrompt: "تم نسخ المطالبة.",
      copyFailed: "تعذر النسخ التلقائي؛ انسخ النص يدوياً.",
      trapsHeading: "الفخاخ الأربع والبديل النشط",
      badLabel: "مثال سلبي",
      goodLabel: "البديل النشط",
      habitsHeading: "الفحص الذاتي (8 عادات)",
      allHabitsChecked: "جميع العادات مؤشرة",
      nextFocusPrefix: "التركيز التالي",
      verifyHeading: "فحص مخرجات AI قبل الاعتماد",
      copyDisclosure: "نسخ الإقرار",
      copiedDisclosure: "تم نسخ الإقرار.",
      exportMd: "تصدير جلسة (.md)",
      exportedMd: "تم تصدير ملف Markdown.",
      clearData: "مسح البيانات المحلية",
      clearedData: "تم مسح البيانات المحلية.",
      saveFailed: "تعذر الحفظ المحلي.",
      disclosureTemplate: (trackLabel, checked, total) =>
        `استخدمت أداة ذكاء اصطناعي كمساعد تعليمي في محور (${trackLabel}) للحصول على تلميحات ومناقشة المفاهيم. تم التحقق من ${checked}/${total} معايير مراجعة، وأتحمل المسؤولية الكاملة عن المخرجات النهائية.`,
      mdTitle: "جلسة تعلّم نشط",
      mdDate: "التاريخ",
      mdGoal: "الهدف",
      mdTry: "المحاولة المستقلة",
      mdRepair: "الإصلاح والتحقق",
      mdDisclosure: "إقرار الاستخدام"
    },
    en: {
      pageTitle: "Active AI Learner — Active Study Companion",
      subtitle: "Steering · Monitoring · Repair (SRL)",
      themeToggle: "Dark / Light",
      tabs: {
        session: "Session",
        prompts: "Prompts",
        habits: "Habits & Traps",
        verify: "Essay & Verify"
      },
      timerHeading: "Study Routine Timer (45–60m)",
      start: "Start",
      pause: "Pause",
      reset: "Reset",
      phaseDone: "Phase complete. Move to the next step or review your work.",
      paused: "Timer paused.",
      exampleHeading: "Smart Session Example (Editable)",
      useExample: "Restore Example",
      exampleRestored: "Smart example restored.",
      goalLabel: "Goal (Steering)",
      tryLabel: "Independent Attempt Before AI",
      repairLabel: "Repair / Verification Note",
      promptsHeading: "Prompts That Prevent Cognitive Offloading",
      copyPrompt: "Copy Prompt",
      copiedPrompt: "Prompt copied.",
      copyFailed: "Clipboard unavailable; copy manually.",
      trapsHeading: "Four Traps & Active Alternatives",
      badLabel: "Passive trap",
      goodLabel: "Active alternative",
      habitsHeading: "Self-Check (8 Habits)",
      allHabitsChecked: "All habits checked",
      nextFocusPrefix: "Next focus",
      verifyHeading: "Verify AI Output Before Using It",
      copyDisclosure: "Copy Statement",
      copiedDisclosure: "Statement copied.",
      exportMd: "Export Session (.md)",
      exportedMd: "Markdown file exported.",
      clearData: "Clear Local Data",
      clearedData: "Local data cleared.",
      saveFailed: "Local save failed.",
      disclosureTemplate: (trackLabel, checked, total) =>
        `I used an AI tool as a study assistant for ${trackLabel} to get hints and discuss concepts. I verified ${checked}/${total} review criteria and take full responsibility for the final work.`,
      mdTitle: "Active AI Study Session",
      mdDate: "Date",
      mdGoal: "Goal",
      mdTry: "Independent Attempt",
      mdRepair: "Repair & Verification",
      mdDisclosure: "AI-Use Statement"
    }
  },

  article: {
    ar: {
      title: "لماذا يقتل الحل الجاهز التعلّم؟ فيزياء الوهم والتمثيل المعرفي",
      paragraphs: [
        "الطلاقة اللغوية في إجابات الذكاء الاصطناعي تخدع نظام التقييم السريع في الدماغ؛ فسهولة القراءة لا تعني بناء بنية ذهنية قابلة للاستدعاء.",
        "التعلّم يشبه الاستقلاب المعرفي: الجهد الأولي والمحاولة والخطأ هما ما يحوّل المعلومة إلى قدرة، بينما استهلاك الناتج الجاهز يجاوز مرحلة البناء ويترك وهماً مؤقتاً بالكفاءة.",
        "التنظيم الذاتي (توجيه ← مراقبة ← إصلاح) يعيد ترتيب العلاقة: يبدأ عقلك بالاحتكاك، ثم يستخدم النموذج كعدسة كشف لا كبديل عن القرار."
      ],
      disclosureDrawerTitle: "إقرار الاستخدام الأكاديمي والتصدير (مضمّن)"
    },
    en: {
      title: "Why Ready Answers Break Learning: Fluency, Illusions, and Cognitive Effort",
      paragraphs: [
        "Fluent AI output triggers a false sense of mastery; smooth reading is not durable memory encoding.",
        "Think of study as cognitive metabolism: initial struggle, retrieval, and error correction build transferrable skill, whereas outsourcing skips construction.",
        "Self-regulated loops (steer, monitor, repair) keep agency intact: try first, use AI for targeted critique, then verify and apply alone."
      ],
      disclosureDrawerTitle: "Academic Disclosure & Export (Included)"
    }
  },

  tracks: {
    general: {
      label: { ar: "عام / أي مادة", en: "General / Any Subject" },
      goal: {
        ar: "شرح الفكرة الأساسية للدرس وذكر مثالين من الواقع دون النظر إلى الملخص.",
        en: "Explain the core idea of the lesson and give two real-life examples without looking at notes."
      },
      tryAttempt: {
        ar: "حددت النقاط التي فهمتها وكتبت مسودة أولى مختصرة قبل فتح الذكاء الاصطناعي.",
        en: "Listed what I already know and drafted a brief attempt before opening AI."
      },
      repairNote: {
        ar: "قارنت الشرح بالكتاب المقرر وصححت نقطة واحدة لم تكن دقيقة.",
        en: "Checked the explanation against the textbook and fixed one inaccurate point."
      }
    },
    writing: {
      label: { ar: "كتابة وتقارير وبحوث", en: "Writing, Reports & Essays" },
      goal: {
        ar: "بناء مخطط من 3 فقرات لحجة واضحة والدفاع عن الفكرة الرئيسية بأدلة.",
        en: "Outline a 3-paragraph argument and support the main claim with evidence."
      },
      tryAttempt: {
        ar: "كتبت المقدمة والفكرة المحورية بنفسي وحددت أين أحتاج إلى مراجعة.",
        en: "Wrote the introduction and thesis myself and marked where I need feedback."
      },
      repairNote: {
        ar: "تحققت من وجود المصادر فعلياً وأعدت صياغة الجمل بأسلوبي.",
        en: "Verified that cited sources exist and rewrote sentences in my own voice."
      }
    },
    math: {
      label: { ar: "حساب ومنطق ومسائل", en: "Math, Logic & Problem Solving" },
      goal: {
        ar: "فهم متى تُستخدم القاعدة ولماذا، ثم حل مسألة مشابهة دون مساعدة.",
        en: "Understand when and why a rule applies, then solve a similar problem unaided."
      },
      tryAttempt: {
        ar: "كتبت المعطيات والمطلوب وجربت الخطوة الأولى على الورق.",
        en: "Wrote given values, target, and first step on paper."
      },
      repairNote: {
        ar: "راجعت الوحدات والحسابات يدوياً بعد أخذ تلميح واحد فقط.",
        en: "Rechecked units and arithmetic by hand after taking only one hint."
      }
    },
    skills: {
      label: { ar: "لغات ومهارات يومية", en: "Languages & Everyday Skills" },
      goal: {
        ar: "استخدام قاعدة أو مفردة جديدة في 4 جمل قصيرة مرتبطة بحياتي اليومية.",
        en: "Use a new rule or term in 4 short sentences tied to everyday situations."
      },
      tryAttempt: {
        ar: "ركبت الجمل من الذاكرة ووضعت علامة عند الصياغة غير المضمونة.",
        en: "Built the sentences from memory and flagged uncertain phrasing."
      },
      repairNote: {
        ar: "طلبت تعليل خطأ واحد فقط ثم أعدت كتابة الجملة كاملة وحدي.",
        en: "Asked for one error explanation, then rewrote the full sentence alone."
      }
    }
  },

  prompts: [
    {
      title: { ar: "بداية حل بدون تفويض", en: "Guided Start Without Outsourcing" },
      text: {
        ar: "لا تحل المسألة. أعطني تلميحات متدرجة أو سؤالاً موجّهاً واحداً فقط بناءً على محاولتي الحالية، ثم انتظر ردي.",
        en: "Do not solve the problem. Give one hint or guiding question based on my attempt, then wait for my reply."
      }
    },
    {
      title: { ar: "كشف موضع الخطأ", en: "Pinpoint the Reasoning Flaw" },
      text: {
        ar: "هذا استنتاجي خطوة بخطوة. حدد أول خطوة غير دقيقة واشرح سبب الخلل دون إعادة كتابة الحل كاملاً.",
        en: "Here is my reasoning step by step. Identify the first flawed step and explain why without rewriting the full solution."
      }
    },
    {
      title: { ar: "اختبار الاستيعاب العكسي", en: "Teach-Back Check" },
      text: {
        ar: "اشرح المفهوم بإيجاز، ثم اطلب مني إعادة صياغته بأسلوبـي وتقييم دقة فهمي.",
        en: "Explain the concept briefly, then ask me to restate it in my own words and critique my understanding."
      }
    },
    {
      title: { ar: "تحضير امتحان تدريجي", en: "Progressive Exam Drill" },
      text: {
        ar: "اطرح سؤالاً واحداً في كل مرة بمستوى تصاعدي، ولا تكشف الإجابة إلا بعد محاولتي.",
        en: "Ask one progressive question at a time and do not reveal the answer until I try."
      }
    }
  ],

  traps: [
    {
      name: { ar: "1. AI Over-Reliance (الاعتماد المفرط)", en: "1. AI Over-Reliance" },
      bad: { ar: "سؤال الذكاء الاصطناعي عن كل خطوة صغيرة دون محاولة أولية.", en: "Asking AI for every small step before trying independently." },
      good: { ar: "تخصيص 10–15 دقيقة لمحاولة مستقلة وتحديد فترات دراسة بلا AI.", en: "Attempt independently for 10–15 minutes and keep AI-free study blocks." }
    },
    {
      name: { ar: "2. AI Over-Trust (الثقة العمياء)", en: "2. AI Over-Trust" },
      bad: { ar: "قبول شرح أو مرجع لأن صياغته تبدو واثقة ومنظمة.", en: "Accepting an explanation or citation because it sounds confident." },
      good: { ar: "مراجعة التعريفات والحسابات والمصادر مقابل مادة المقرر.", en: "Verify definitions, calculations, and sources against course materials." }
    },
    {
      name: { ar: "3. Cognitive Offloading (التفريغ المعرفي)", en: "3. Cognitive Offloading" },
      bad: { ar: "تفويض التلخيص والاستنتاج والكتابة بالكامل للنموذج.", en: "Letting AI summarize, reason, write, and conclude on your behalf." },
      good: { ar: "إنتاج الفكرة والمسودة أولاً ثم طلب نقد محدد أو تلميح.", en: "Produce your own draft first, then request targeted feedback or hints." }
    },
    {
      name: { ar: "4. Transfer of Authority (نقل السلطة)", en: "4. Transfer of Authority" },
      bad: { ar: "ترك النموذج يقرر ما هو مقبول أو كافٍ أكاديمياً.", en: "Letting AI decide what is correct, relevant, or acceptable." },
      good: { ar: "مقارنة البدائل والاحتفاظ بالقرار والمسؤولية النهائية.", en: "Compare options, justify your stance, and keep final responsibility." }
    }
  ],

  habits: [
    { ar: "أحدد هدفي التعليمي قبل استخدام AI.", en: "I define my learning goal before using AI." },
    { ar: "أحاول التفكير وصياغة محاولة أولية بنفسي.", en: "I try to think and produce an initial attempt independently." },
    { ar: "أطلب تلميحات أو شروحاً بدل الحل الجاهز.", en: "I ask for hints or explanations rather than immediate solutions." },
    { ar: "أتحقق من إجابات AI ولا أعتمدها تلقائياً.", en: "I check AI responses instead of automatically trusting them." },
    { ar: "أستطيع شرح ما تعلمته بكلماتي الخاصة.", en: "I can explain what I learned in my own words." },
    { ar: "أتخذ قراراتي بنفسي حول عملي.", en: "I make my own decisions about my work." },
    { ar: "أستطيع الدراسة بدون AI عند الحاجة.", en: "I can study without AI when necessary." },
    { ar: "أطبق ما تعلمته في مهمة جديدة دون مساعدة.", en: "I can apply what I learned to a new task without assistance." }
  ],

  verifyPoints: [
    { ar: "الدقة: الحقائق والتعريفات والحسابات صحيحة.", en: "Accuracy: facts, definitions, and calculations are correct." },
    { ar: "المنطق: الشرح مترابط ويمكن تتبعه.", en: "Reasoning: the explanation is coherent and traceable." },
    { ar: "المصادر: المراجع موجودة ويمكن التحقق منها.", en: "Sources: references exist and can be consulted." },
    { ar: "الملاءمة: الإجابة تخدم متطلبات المقرر.", en: "Relevance: the answer fits the task and course requirements." },
    { ar: "الحدود: الافتراضات والقيود أو النواقص واضحة.", en: "Limitations: assumptions, uncertainties, or gaps are clear." },
    { ar: "الاستيعاب: أستطيع الدفاع عن النتيجة وشرحها.", en: "Understanding: I can explain and defend the answer myself." }
  ]
});
