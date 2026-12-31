/**
 * Titles and introductions for /notes/bachelor, written in the voice of the MSSD
 * notes. One volume per semester studied, in order.
 */
export const root = {
  en: {
    title: "The Apprentice's Ledger",
    body: `**This Ledger of First Lessons is the Property of Ali M. Al-Ghanay.**

Before the mastery, there was the apprenticeship. These are the chronicles of a Bachelor's degree in Information Technology, majoring in Software Engineering, at the University of Tripoli: eight semesters, set down in the order they were lived.

It opens with logic, language and electricity, and closes with a working system built for a hospital. Each volume names the arts studied that semester, and each course page tells you what was learned there.

> *“To the curious observer: no one is born knowing the craft. Turn these pages in order, and watch an apprentice pick up the tools one by one.”*`,
    list: "The Eight Volumes",
  },
  ar: {
    title: "دفتر البدايات",
    body: `**دفتر الدروس الأولى هذا مِلكٌ لعلي محمد الغناي.**

قبل الإتقان كان التعلّم. هذه يوميات دراستي لبكالوريوس تقنية المعلومات، قسم هندسة البرمجيات، بجامعة طرابلس: ثمانية فصول مدوّنة بالترتيب الذي عشتها به.

يبدأ الدفتر بالمنطق واللغة والكهرباء، وينتهي بنظام متكامل بُني لمستشفى. يعرض كل مجلد علوم فصله، وتخبرك صفحة كل مقرر بما تعلمته فيه.

> *«إلى القارئ الفضولي: لا أحد يولد عارفًا بالصنعة. اقلب هذه الصفحات بالترتيب، وشاهد متعلمًا يلتقط أدواته واحدة تلو الأخرى.»*`,
    list: "المجلدات الثمانية",
  },
};

const v = (slug, enTitle, arTitle, en, ar) => ({
  slug, en: { title: enTitle, intro: en }, ar: { title: arTitle, intro: ar },
});

export const volumes = [
  v("volume-i-the-first-sparks",
    "Volume I: The First Sparks", "المجلد الأول: الشرارات الأولى",
    "Every craft begins with small fires. Here you learn to break a problem apart before trying to solve it, to trust the rules of calculus, and to follow the electric current that every machine runs on. The two languages of your trade, Arabic and English, are sharpened alongside. No grand spells yet, only the spark that makes them possible.",
    "كل صنعة تبدأ بشرارة صغيرة. هنا تتعلم أن تفكك المشكلة قبل أن تحلها، وأن تثق بقواعد التفاضل، وأن تتتبع التيار الكهربائي الذي تعمل به كل آلة. وإلى جانب ذلك تصقل لغتيك، العربية والإنجليزية. لا إنجازات كبرى بعد، بل الشرارة التي تجعلها ممكنة."),
  v("volume-ii-the-shape-of-systems",
    "Volume II: The Shape of Systems", "المجلد الثاني: ملامح الأنظمة",
    "The apprentice writes the first real programs and finds that code is only half the work. Systems must be studied and drawn before they are built, and beneath every line lie the logic gates that carry it out. In this volume, thought starts to take the shape of a machine.",
    "يكتب المتعلم برامجه الحقيقية الأولى، ويكتشف أن الشيفرة نصف العمل فقط. فالأنظمة تُدرس وتُرسم قبل أن تُبنى، وتحت كل سطر بوابات منطقية تنفذه. في هذا المجلد يبدأ الفكر في اتخاذ شكل الآلة."),
  v("volume-iii-the-order-beneath-the-code",
    "Volume III: The Order Beneath the Code", "المجلد الثالث: النظام الكامن تحت الشيفرة",
    "The busiest volume of the ledger, with seven courses at once. Objects give programs their form, data structures give them memory, and discrete mathematics gives them proof. Probability teaches you to reason with uncertainty, while computer architecture opens the machine itself. Software engineering is met by name for the first time.",
    "أكثر مجلدات الدفتر ازدحامًا: سبعة مقررات في فصل واحد. تمنح الكائنات البرامج شكلها، وتمنحها تراكيب البيانات ذاكرتها، وتمنحها الرياضيات المنفصلة برهانها. وتعلمك الاحتمالات التفكير في ظل عدم اليقين، بينما تكشف لك معمارية الحاسوب باطن الآلة. وهنا أول لقاء مع هندسة البرمجيات باسمها."),
  v("volume-iv-the-threads-of-connection",
    "Volume IV: The Threads of Connection", "المجلد الرابع: خيوط الاتصال",
    "Until now the machine stood alone. In this volume it learns to speak: across networks, through web pages, and with databases that remember what programs forget. Numerical methods teach the art of the good approximation, and scientific writing teaches you to explain your findings to others.",
    "حتى الآن كانت الآلة وحيدة. في هذا المجلد تتعلم الكلام: عبر الشبكات، ومن خلال صفحات الويب، ومع قواعد بيانات تتذكر ما تنساه البرامج. ويعلمك التحليل العددي فن التقريب الجيد، وتعلمك الكتابة العلمية أن تشرح ما توصلت إليه للآخرين."),
  v("volume-v-the-discipline-of-the-craft",
    "Volume V: The Discipline of the Craft", "المجلد الخامس: انضباط الصنعة",
    "Talent is no longer enough; now comes discipline. You learn to ask what people truly need before building it, to plan the work and its risks, and to weigh one algorithm against another. Advanced Java deepens the hand, and operating systems reveal the quiet ruler that every program obeys.",
    "لم تعد الموهبة تكفي، وحان وقت الانضباط. تتعلم أن تسأل عما يحتاجه الناس حقًا قبل أن تبنيه، وأن تخطط للعمل ومخاطره، وأن توازن بين خوارزمية وأخرى. وتزيد جافا المتقدمة يدك مهارة، وتكشف نظم التشغيل الحاكم الهادئ الذي تطيعه كل البرامج."),
  v("volume-vi-the-guard-and-the-maker",
    "Volume VI: The Guard and the Maker", "المجلد السادس: الحارس والصانع",
    "Whoever builds must also protect. Information security trains the guard, while software construction, advanced databases and advanced web programming train the maker. Between them stand two quieter teachers: ethics, which asks whether you should, and human-computer interaction, which asks who it is for.",
    "من يبني عليه أن يحمي. يدرّب أمن المعلومات الحارس، بينما يدرّب بناء البرمجيات وقواعد البيانات المتقدمة وبرمجة الإنترنت المتقدمة الصانع. وبينهما معلمان أكثر هدوءًا: الأخلاقيات التي تسأل هل ينبغي أن تبنيه، والتفاعل بين الإنسان والحاسوب الذي يسأل لمن تبنيه."),
  v("volume-vii-the-architects-table",
    "Volume VII: The Architect's Table", "المجلد السابع: طاولة المعماري",
    "The view widens from the single brick to the whole building. You learn to design systems that last, to reuse what has already been made well, and to test until the cracks show themselves. Then the craft comes alive on the screen, in visual interfaces, mobile apps and a game made from nothing.",
    "يتسع النظر من الحجر الواحد إلى البناء كله. تتعلم تصميم أنظمة تدوم، وإعادة استخدام ما صُنع بإتقان من قبل، والاختبار حتى تظهر الشقوق. ثم تدب الحياة في الصنعة على الشاشة: واجهات مرئية وتطبيقات جوال ولعبة صُنعت من لا شيء."),
  v("volume-viii-the-proving-piece",
    "Volume VIII: The Proving Piece", "المجلد الثامن: عمل الإجازة",
    "In the old guilds, an apprentice earned a place among the makers by presenting one finished work. This volume holds mine: the Comprehensive Pathology System, built for Tripoli Central Hospital. Around it stand the last lessons, in networks, design patterns and artificial intelligence. Here one ledger closes, and another begins.",
    "في نقابات الحرفيين القديمة، كان المتعلم ينال مكانه بين الصنّاع بتقديم عمل واحد مكتمل. وفي هذا المجلد عملي أنا: نظام علم الأمراض الشامل الذي بُني لمستشفى طرابلس المركزي. وحوله الدروس الأخيرة في الشبكات وأنماط التصميم والذكاء الاصطناعي. هنا يُغلق دفتر ويُفتح آخر."),
];
