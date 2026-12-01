// Lesson exams. These live outside the lesson text on purpose: the lesson page shows the
// lesson only, while the exam, its answer key, the teacher's listening scripts and the scoring
// rubrics are kept here, so a learner can never read the answers inside the lesson.
//
// Nothing in this file is shown in the app yet; an exam page can be built on top of it.

export type ExamSkill = "written" | "listening" | "speaking";
export type ExamQuestionType = "choice" | "match" | "fill" | "trueFalse" | "order" | "speaking";

export interface ExamItem {
  prompt: string;
  /** Answer choices (choice, match, true/false). */
  options?: readonly string[];
  /** Correct answer. Speaking items have none: they are scored with the rubric. */
  answer?: string;
}

export interface RubricCriterion {
  criterion: string;
  points: number;
}

export interface ExamQuestion {
  number: number;
  skill: ExamSkill;
  type: ExamQuestionType;
  title: string;
  points: number;
  instructions: string;
  items: readonly ExamItem[];
  /** Order questions: item indexes in the correct order. */
  answerOrder?: readonly number[];
  /** Listening questions: what the teacher reads aloud. Never shown to the learner. */
  teacherScript?: readonly string[];
  /**
   * Listening questions: "perItem" means script line i belongs to item i (one short phrase per
   * item); "dialogue" means the whole script is one conversation that all items refer to.
   */
  scriptMode?: "perItem" | "dialogue";
  /** Speaking questions: how the answer is scored. */
  rubric?: readonly RubricCriterion[];
  /** Short explanation for the teacher. */
  teacherNote?: string;
}

export interface GeneralRubricRow {
  criterion: string;
  weak: string;
  acceptable: string;
  good: string;
}

export type InterpretationKey = "good" | "written" | "listening" | "speaking";

export interface LessonExam {
  lessonId: string;
  title: string;
  level: "A1";
  suggestedMinutes: string;
  description: string;
  learnerInstructions: readonly string[];
  questions: readonly ExamQuestion[];
  teacherNotes: readonly string[];
  generalSpeakingRubric: readonly GeneralRubricRow[];
  scoringPrinciple: string;
  interpretation: readonly { key: InterpretationKey; heading: string; text: string }[];
  qualityChecklist: readonly { criterion: string; status: string }[];
  scientificNote: string;
}

const trueFalse = ["درست", "نادرست"] as const;

export const greetingsExam: LessonExam = {
  lessonId: "greetings",
  title: "Greetings Achievement Test",
  level: "A1",
  suggestedMinutes: "۲۵ تا ۳۰ دقیقه",
  description:
    "این آزمون یک آزمون پیشرفت تحصیلی است و هدف آن بررسی میزان یادگیری مطالب همین درس است.",
  learnerInstructions: [
    "سؤال‌ها را به ترتیب انجام دهید. بعضی سؤال‌ها نوشتاری هستند، بعضی را باید گوش دهید و بعضی را باید با صدای بلند پاسخ دهید.",
    "برای سؤال‌های شنیداری، فقط به صدای مدرس یا فایل صوتی گوش دهید. متن صوتی در اختیار شما قرار نمی‌گیرد.",
    "برای سؤال‌های گفتاری، پاسخ خود را با صدای بلند بیان کنید.",
  ],
  questions: [
    {
      number: 1,
      skill: "written",
      type: "choice",
      title: "انتخاب پاسخ مناسب",
      points: 1,
      instructions: "در هر موقعیت، عبارت مناسب را انتخاب کنید.",
      items: [
        {
          prompt: "صبح وارد کلاس می‌شوید.",
          options: ["Good night", "Good morning", "Goodbye"],
          answer: "Good morning",
        },
        {
          prompt: "برای خداحافظی از دوستتان چه می‌گویید؟",
          options: ["Bye", "How are you?", "Nice to meet you"],
          answer: "Bye",
        },
      ],
      teacherNote:
        "Good morning برای سلام کردن در صبح است و Bye برای خداحافظی دوستانه استفاده می‌شود.",
    },
    {
      number: 2,
      skill: "speaking",
      type: "speaking",
      title: "سلام کردن",
      points: 1,
      instructions:
        "مدرس دو موقعیت را برای شما بیان می‌کند. برای هر موقعیت، با صدای بلند سلام کنید.",
      items: [{ prompt: "صبح وارد کلاس شده‌اید." }, { prompt: "عصر دوستتان را ملاقات می‌کنید." }],
      rubric: [
        { criterion: "استفاده از عبارت مناسب در موقعیت اول", points: 0.5 },
        { criterion: "استفاده از عبارت مناسب در موقعیت دوم", points: 0.5 },
      ],
    },
    {
      number: 3,
      skill: "written",
      type: "match",
      title: "تطبیق عبارت و معنی",
      points: 1,
      instructions: "عبارت‌های ستون اول را به معنی مناسب در ستون دوم وصل کنید.",
      items: [
        { prompt: "Hello", options: ["می‌بینمت", "سلام", "خداحافظ", "ممنون"], answer: "سلام" },
        { prompt: "Goodbye", options: ["می‌بینمت", "سلام", "خداحافظ", "ممنون"], answer: "خداحافظ" },
        { prompt: "See you", options: ["می‌بینمت", "سلام", "خداحافظ", "ممنون"], answer: "می‌بینمت" },
        { prompt: "Thanks", options: ["می‌بینمت", "سلام", "خداحافظ", "ممنون"], answer: "ممنون" },
      ],
    },
    {
      number: 4,
      skill: "listening",
      type: "choice",
      title: "تشخیص عبارت",
      points: 1,
      instructions: "به عبارت‌هایی که مدرس می‌خواند گوش دهید. گزینه درست را انتخاب کنید.",
      items: [
        {
          prompt: "کدام عبارت شنیده شد؟",
          options: ["Good morning", "Good evening", "Good night"],
          answer: "Good evening",
        },
        {
          prompt: "کدام عبارت شنیده شد؟",
          options: ["See you", "Thank you", "How are you?"],
          answer: "See you",
        },
      ],
      teacherScript: ["Good evening!", "See you!"],
      scriptMode: "perItem",
    },
    {
      number: 5,
      skill: "written",
      type: "fill",
      title: "کامل کردن مکالمه",
      points: 1,
      instructions:
        "با استفاده از عبارت‌های داخل کادر، مکالمه را کامل کنید. عبارت‌ها: Hello – I'm fine, thanks – And you? – Goodbye",
      items: [
        { prompt: "A: ____!", answer: "Hello" },
        { prompt: "B: Hi! How are you?  A: ____. (جملهٔ اول)", answer: "I'm fine, thanks" },
        { prompt: "A: ____ (جملهٔ دوم؛ B می‌گوید: I'm fine, too.)", answer: "And you?" },
        { prompt: "A: ____!", answer: "Goodbye" },
      ],
    },
    {
      number: 6,
      skill: "speaking",
      type: "speaking",
      title: "پاسخ به احوالپرسی",
      points: 1,
      instructions:
        "مدرس از شما می‌پرسد: Hello! How are you? با یک عبارت مناسب پاسخ دهید و سپس حال مدرس را بپرسید.",
      items: [{ prompt: "Hello! How are you?" }],
      rubric: [
        { criterion: "پاسخ مناسب به How are you?", points: 0.5 },
        { criterion: "پرسیدن حال طرف مقابل", points: 0.5 },
      ],
    },
    {
      number: 7,
      skill: "written",
      type: "trueFalse",
      title: "درست یا نادرست",
      points: 1,
      instructions: "درستی یا نادرستی جمله‌های زیر را مشخص کنید.",
      items: [
        { prompt: "Good morning برای سلام کردن در صبح استفاده می‌شود.", options: trueFalse, answer: "درست" },
        { prompt: "Good night معمولاً برای شروع مکالمه استفاده می‌شود.", options: trueFalse, answer: "نادرست" },
        { prompt: "Hi یک روش دوستانه برای سلام کردن است.", options: trueFalse, answer: "درست" },
        {
          prompt: "Nice to meet you هنگام آشنایی با فرد جدید استفاده می‌شود.",
          options: trueFalse,
          answer: "درست",
        },
      ],
      teacherNote: "Good night معمولاً برای خداحافظی در شب یا پیش از خواب استفاده می‌شود.",
    },
    {
      number: 8,
      skill: "listening",
      type: "choice",
      title: "درک مکالمه",
      points: 2,
      instructions: "به مکالمه‌ای که مدرس می‌خواند گوش دهید و به سؤال‌ها پاسخ دهید.",
      items: [
        {
          prompt: "آیا دو نفر در حال سلام کردن هستند یا خداحافظی؟",
          options: ["سلام کردن", "خداحافظی"],
          answer: "سلام کردن",
        },
        { prompt: "آیا فرد اول می‌گوید حالش خوب است؟", options: ["بله", "خیر"], answer: "بله" },
        {
          prompt: "آیا دو نفر برای اولین بار با یکدیگر آشنا می‌شوند؟",
          options: ["بله", "خیر"],
          answer: "بله",
        },
        { prompt: "آیا مکالمه با خداحافظی پایان می‌یابد؟", options: ["بله", "خیر"], answer: "بله" },
      ],
      teacherScript: [
        "A: Hello! Good morning.",
        "B: Good morning! How are you?",
        "A: I'm fine, thanks.",
        "B: Nice to meet you.",
        "A: Nice to meet you, too.",
        "B: Goodbye!",
      ],
      scriptMode: "dialogue",
    },
    {
      number: 9,
      skill: "speaking",
      type: "speaking",
      title: "آشنایی با فرد جدید",
      points: 2,
      instructions:
        "فرض کنید برای اولین بار با فردی آشنا شده‌اید. با مدرس یک مکالمه کوتاه اجرا کنید. در مکالمه: ۱. سلام کنید. ۲. عبارت Nice to meet you را به کار ببرید. ۳. به پاسخ طرف مقابل واکنش مناسب نشان دهید.",
      items: [{ prompt: "مکالمهٔ کوتاه با مدرس: آشنایی با فرد جدید." }],
      rubric: [
        { criterion: "شروع مناسب مکالمه", points: 0.5 },
        { criterion: "استفاده صحیح از Nice to meet you", points: 0.5 },
        { criterion: "پاسخ مناسب به طرف مقابل", points: 0.5 },
        { criterion: "تلفظ قابل فهم و اجرای مکالمه", points: 0.5 },
      ],
    },
    {
      number: 10,
      skill: "written",
      type: "order",
      title: "مرتب کردن مکالمه",
      points: 1,
      instructions: "جمله‌های زیر را به ترتیب درست مرتب کنید.",
      items: [
        { prompt: "الف) I'm fine, thanks. And you?" },
        { prompt: "ب) Hi!" },
        { prompt: "ج) I'm fine, too." },
        { prompt: "د) Hello! How are you?" },
      ],
      // ب ← د ← الف ← ج
      answerOrder: [1, 3, 0, 2],
    },
    {
      number: 11,
      skill: "listening",
      type: "choice",
      title: "تشخیص موقعیت",
      points: 1,
      instructions: "به عبارت‌های مدرس گوش دهید و موقعیت مناسب را انتخاب کنید.",
      items: [
        {
          prompt: "عبارت شنیده‌شده برای کدام موقعیت مناسب است؟",
          options: ["سلام کردن در صبح", "خداحافظی در شب", "پرسیدن حال یک نفر"],
          answer: "سلام کردن در صبح",
        },
        {
          prompt: "عبارت شنیده‌شده برای کدام موقعیت مناسب است؟",
          options: ["آشنایی با فرد جدید", "خداحافظی", "پاسخ به How are you?"],
          answer: "آشنایی با فرد جدید",
        },
      ],
      teacherScript: ["Good morning!", "Nice to meet you!"],
      scriptMode: "perItem",
    },
    {
      number: 12,
      skill: "written",
      type: "choice",
      title: "انتخاب پاسخ مناسب",
      points: 1,
      instructions: "بهترین پاسخ را انتخاب کنید.",
      items: [
        {
          prompt: "A: Nice to meet you.  B: ...",
          options: ["Nice to meet you, too.", "Goodbye.", "I'm fine, thanks."],
          answer: "Nice to meet you, too.",
        },
        {
          prompt: "A: How are you?  B: ...",
          options: ["See you.", "I'm fine, thanks.", "Nice to meet you."],
          answer: "I'm fine, thanks.",
        },
      ],
    },
    {
      number: 13,
      skill: "speaking",
      type: "speaking",
      title: "خداحافظی",
      points: 1,
      instructions:
        "مدرس می‌گوید: I have to go now. شما باید با یک عبارت مناسب مکالمه را به پایان برسانید.",
      items: [{ prompt: "I have to go now." }],
      rubric: [
        { criterion: "انتخاب عبارت مناسب برای خداحافظی", points: 0.5 },
        { criterion: "بیان قابل فهم عبارت", points: 0.5 },
      ],
    },
    {
      number: 14,
      skill: "written",
      type: "fill",
      title: "کامل کردن عبارت‌ها",
      points: 1,
      instructions: "جاهای خالی را کامل کنید.",
      items: [
        { prompt: "Good ____! (صبح)", answer: "morning" },
        { prompt: "How ____ you?", answer: "are" },
        { prompt: "Nice to ____ you.", answer: "meet" },
        { prompt: "See ____!", answer: "you" },
      ],
    },
    {
      number: 15,
      skill: "listening",
      type: "trueFalse",
      title: "درست یا نادرست",
      points: 1,
      instructions:
        "به مکالمه مدرس گوش دهید. سپس مشخص کنید جمله‌های زیر درست هستند یا نادرست.",
      items: [
        { prompt: "گوینده اول صبح سلام می‌کند.", options: trueFalse, answer: "درست" },
        { prompt: "گوینده دوم می‌گوید حالش خوب نیست.", options: trueFalse, answer: "نادرست" },
        { prompt: "دو نفر در حال خداحافظی هستند.", options: trueFalse, answer: "درست" },
        {
          prompt: "یکی از گویندگان عبارت Nice to meet you را می‌گوید.",
          options: trueFalse,
          answer: "درست",
        },
      ],
      teacherScript: [
        "A: Good morning!",
        "B: Good morning! How are you?",
        "A: I'm fine, thanks.",
        "B: Nice to meet you.",
        "A: Nice to meet you, too.",
        "B: Goodbye!",
      ],
      scriptMode: "dialogue",
    },
    {
      number: 16,
      skill: "speaking",
      type: "speaking",
      title: "مکالمه مستقل",
      points: 2,
      instructions:
        "با مدرس یک مکالمه کوتاه و مستقل اجرا کنید. موقعیت: شما و مدرس در یک روز معمولی یکدیگر را ملاقات می‌کنید. مکالمه شما باید شامل سلام کردن، پرسیدن حال طرف مقابل، پاسخ دادن به احوالپرسی و پایان دادن به مکالمه با خداحافظی مناسب باشد.",
      items: [{ prompt: "مکالمهٔ مستقل با مدرس در یک روز معمولی." }],
      rubric: [
        { criterion: "شروع مناسب مکالمه", points: 0.5 },
        { criterion: "پرسیدن و پاسخ دادن به احوالپرسی", points: 0.5 },
        { criterion: "استفاده مناسب از عبارت‌های درس", points: 0.5 },
        { criterion: "پایان دادن مناسب به مکالمه", points: 0.5 },
      ],
    },
  ],
  teacherNotes: [
    "پیش از آزمون، تمام عبارت‌های اصلی درس باید تدریس شده باشند.",
    "مدرس نباید هنگام اجرای آزمون پاسخ سؤال‌های گفتاری را به زبان‌آموز تلقین کند.",
    "فایل صوتی یا صدای مدرس باید برای همه زبان‌آموزان با شرایط یکسان ارائه شود.",
    "در Listening، متن محرک نباید در اختیار زبان‌آموز قرار گیرد.",
    "زمان مکث و تعداد دفعات پخش باید برای همه یکسان باشد.",
    "سؤال‌های چندگزینه‌ای باید فقط یک پاسخ صحیح داشته باشند.",
    "نمره Speaking باید بر اساس معیارهای مشخص‌شده ثبت شود.",
    "عملکرد هر زبان‌آموز در هر سؤال بهتر است ذخیره شود تا امکان تحلیل کیفیت سؤال‌ها در آینده وجود داشته باشد.",
    "شاخص‌هایی مانند دشواری سؤال، قدرت تمایز و عملکرد گزینه‌های انحرافی فقط پس از اجرای آزمون و جمع‌آوری داده‌های واقعی محاسبه می‌شوند.",
    "نتایج آزمون باید برای تشخیص نقاط قوت و ضعف و تعیین تمرین‌های بعدی استفاده شوند.",
  ],
  generalSpeakingRubric: [
    {
      criterion: "انجام وظیفه",
      weak: "پاسخ نامرتبط یا ناقص",
      acceptable: "انجام بخشی از وظیفه",
      good: "انجام کامل وظیفه",
    },
    {
      criterion: "انتخاب عبارت",
      weak: "عبارت نامناسب",
      acceptable: "عبارت قابل قبول",
      good: "عبارت طبیعی و مناسب",
    },
    {
      criterion: "تلفظ",
      weak: "گفتار به‌سختی قابل فهم",
      acceptable: "گفتار عمدتاً قابل فهم",
      good: "گفتار واضح و قابل فهم",
    },
    {
      criterion: "روانی",
      weak: "مکث‌های بسیار زیاد",
      acceptable: "مکث‌های قابل قبول",
      good: "بیان نسبتاً روان",
    },
  ],
  scoringPrinciple:
    "هدف، سنجش ارتباط مقدماتی است؛ نه تقلید کامل از لهجه گویشور بومی.",
  interpretation: [
    {
      key: "good",
      heading: "عملکرد خوب",
      text: "زبان‌آموز می‌تواند عبارت‌های اصلی سلام و احوالپرسی را تشخیص دهد و در موقعیت‌های ساده از آن‌ها استفاده کند.",
    },
    {
      key: "listening",
      heading: "نیازمند تمرین بیشتر در Listening",
      text: "زبان‌آموز باید بیشتر به مکالمه‌های کوتاه و واضح گوش دهد و عبارت‌های سلام و خداحافظی را تشخیص دهد.",
    },
    {
      key: "speaking",
      heading: "نیازمند تمرین بیشتر در Speaking",
      text: "زبان‌آموز باید مکالمه‌های کوتاه را با صدای بلند تمرین کند و به پرسش How are you? پاسخ دهد.",
    },
    {
      key: "written",
      heading: "نیازمند تمرین بیشتر در بخش کتبی",
      text: "زبان‌آموز باید معنی عبارت‌ها، موقعیت استفاده از آن‌ها و ترتیب مکالمه‌های ساده را مرور کند.",
    },
  ],
  qualityChecklist: [
    { criterion: "هماهنگی آزمون با اهداف درس", status: "رعایت شده" },
    { criterion: "تناسب واژگان با سطح A1", status: "رعایت شده" },
    { criterion: "وجود سؤال‌های عینی و تولیدی", status: "رعایت شده" },
    { criterion: "وجود فعالیت کاربردی و مکالمه واقعی", status: "رعایت شده" },
    { criterion: "وجود آزمون Listening مستقل", status: "رعایت شده" },
    { criterion: "وجود آزمون Speaking مستقل", status: "رعایت شده" },
    { criterion: "مشخص بودن پاسخ‌نامه", status: "رعایت شده" },
    { criterion: "مشخص بودن معیارهای نمره‌دهی", status: "رعایت شده" },
    { criterion: "جدا بودن متن شنیداری مدرس از برگه زبان‌آموز", status: "رعایت شده" },
    { criterion: "امکان تحلیل آماری پس از اجرای واقعی", status: "پیش‌بینی شده" },
  ],
  scientificNote:
    "رعایت اصول طراحی، به‌تنهایی اثبات‌کننده روایی و پایایی تجربی آزمون نیست. برای تأیید این ویژگی‌ها باید آزمون در عمل اجرا و نتایج آن تحلیل شود.",
};

export const exams: readonly LessonExam[] = [greetingsExam];

export const examFor = (lessonId: string): LessonExam | undefined =>
  exams.find((exam) => exam.lessonId === lessonId);

/** Scores are always added up from the questions, never typed in by hand. */
export const examScores = (exam: LessonExam) => {
  const sum = (skill: ExamSkill) =>
    exam.questions.filter((q) => q.skill === skill).reduce((total, q) => total + q.points, 0);
  const written = sum("written");
  const listening = sum("listening");
  const speaking = sum("speaking");
  return { written, listening, speaking, total: written + listening + speaking };
};
