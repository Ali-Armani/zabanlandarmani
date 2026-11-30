export type Skill = "listening" | "speaking" | "reading" | "writing";
export interface Vocabulary {
  word: string;
  meaning: string;
  example: string;
  chunk: string;
}
export interface Activity {
  kind: "choice" | "writing" | "speaking";
  prompt: string;
  options?: string[];
  answer: string;
  explanation: string;
}
export interface Lesson {
  id: string;
  title: string;
  icon: string;
  skill: Skill;
  explanation: string;
  examples: string[];
  vocabulary: Vocabulary[];
  activities: Activity[];
  task: string;
}
export type Level = "A1" | "A2" | "B1";
export interface Unit {
  id: string;
  level: Level;
  title: string;
  description: string;
  lessons: Lesson[];
}
const v = (word: string, meaning: string, example: string, chunk: string): Vocabulary => ({
  word,
  meaning,
  example,
  chunk,
});
const choice = (
  prompt: string,
  options: string[],
  answer: string,
  explanation: string,
): Activity => ({ kind: "choice", prompt, options, answer, explanation });
const specifications = [
[
    "english-alphabet",
    "الفبای انگلیسی",
    "🔤",
    "reading",
    `LEVEL A1 – BEGINNER
LESSON 01: ENGLISH ALPHABET
درس اول: الفبای انگلیسی

بخش اول: معرفی درس
1. Learning Objectives – اهداف آموزشی
در پایان این درس، زبان‌آموز می‌تواند:
1. با الفبای انگلیسی و تعداد حروف آن آشنا شود.
2. ۲۶ حرف انگلیسی را به ترتیب نام ببرد.
3. شکل بزرگ (Uppercase) و کوچک (Lowercase) حروف را تشخیص دهد.
4. نام و تلفظ حروف الفبا را یاد بگیرد.
5. حروف صدادار و بی‌صدا را از یکدیگر تشخیص دهد.
6. حروفی را که شکل یا نام مشابهی دارند، از یکدیگر تشخیص دهد.
7. حروف جاافتاده در ترتیب الفبا را پیدا کند.
8. حروف بزرگ و کوچک یکدیگر را به هم متصل کند.
نکته: در این درس هدف، یادگیری نام و شکل حروف است؛ نه خواندن کلمات انگلیسی.

بخش دوم: آشنایی با الفبای انگلیسی
2. What Is the English Alphabet?
الفبای انگلیسی از ۲۶ حرف تشکیل شده است.
در زبان انگلیسی، هر حرف معمولاً دو شکل دارد:
Uppercase: حرف بزرگ
Lowercase: حرف کوچک
نمونه‌های تطبیق: A – a؛ B – b؛ C – c؛ D – d؛ E – e.
A و a دو حرف متفاوت نیستند؛ هر دو شکل یک حرف هستند.
نکته مهم: در ابتدای جمله‌ها و برای نوشتن نام افراد، کشورها و بعضی اسم‌های خاص معمولاً از حروف بزرگ استفاده می‌کنیم.
اما فعلاً لازم نیست این قواعد را حفظ کنید؛ در این درس فقط شکل بزرگ و کوچک حروف را یاد بگیرید.

بخش سوم: جدول کامل الفبای انگلیسی
3. The English Alphabet – 26 Letters
1. A – a؛ نام: A؛ تلفظ تقریبی: اِی؛ IPA: /eɪ/.
2. B – b؛ نام: Bee؛ تلفظ تقریبی: بی؛ IPA: /biː/.
3. C – c؛ نام: Cee؛ تلفظ تقریبی: سی؛ IPA: /siː/.
4. D – d؛ نام: Dee؛ تلفظ تقریبی: دی؛ IPA: /diː/.
5. E – e؛ نام: E؛ تلفظ تقریبی: ای؛ IPA: /iː/.
6. F – f؛ نام: Ef؛ تلفظ تقریبی: اِف؛ IPA: /ɛf/.
7. G – g؛ نام: Gee؛ تلفظ تقریبی: جی؛ IPA: /dʒiː/.
8. H – h؛ نام: Aitch؛ تلفظ تقریبی: اِیچ؛ IPA: /eɪtʃ/.
9. I – i؛ نام: I؛ تلفظ تقریبی: آی؛ IPA: /aɪ/.
10. J – j؛ نام: Jay؛ تلفظ تقریبی: جِی؛ IPA: /dʒeɪ/.
11. K – k؛ نام: Kay؛ تلفظ تقریبی: کِی؛ IPA: /keɪ/.
12. L – l؛ نام: El؛ تلفظ تقریبی: اِل؛ IPA: /ɛl/.
13. M – m؛ نام: Em؛ تلفظ تقریبی: اِم؛ IPA: /ɛm/.
14. N – n؛ نام: En؛ تلفظ تقریبی: اِن؛ IPA: /ɛn/.
15. O – o؛ نام: O؛ تلفظ تقریبی: اُو؛ IPA: /oʊ/.
16. P – p؛ نام: Pee؛ تلفظ تقریبی: پی؛ IPA: /piː/.
17. Q – q؛ نام: Cue؛ تلفظ تقریبی: کیو؛ IPA: /kjuː/.
18. R – r؛ نام: Ar؛ تلفظ تقریبی: آر؛ IPA: /ɑːr/.
19. S – s؛ نام: Ess؛ تلفظ تقریبی: اِس؛ IPA: /ɛs/.
20. T – t؛ نام: Tee؛ تلفظ تقریبی: تی؛ IPA: /tiː/.
21. U – u؛ نام: U؛ تلفظ تقریبی: یو؛ IPA: /juː/.
22. V – v؛ نام: Vee؛ تلفظ تقریبی: وی؛ IPA: /viː/.
23. W – w؛ نام: Double U؛ تلفظ تقریبی: دابل‌یو؛ IPA: /ˈdʌbəl.juː/.
24. X – x؛ نام: Ex؛ تلفظ تقریبی: اِکس؛ IPA: /ɛks/.
25. Y – y؛ نام: Why؛ تلفظ تقریبی: وای؛ IPA: /waɪ/.
26. Z – z؛ نام: Zee / Zed؛ تلفظ تقریبی: زی / زِد؛ IPA: /ziː/ – /zed/.
نکات تلفظی:
تلفظ‌های تقریبی فارسی فقط برای کمک به شروع یادگیری هستند؛ تلفظ دقیق را باید با شنیدن و تکرار یاد گرفت.
در انگلیسی آمریکایی، نام حرف Z معمولاً /ziː/ و در انگلیسی بریتانیایی معمولاً /zed/ است.
در این دوره، تلفظ آمریکایی مبنای اصلی آموزش است؛ بنابراین Z را فعلاً «زی» یاد می‌گیریم.
نام حرف H در انگلیسی آمریکایی معمولاً /eɪtʃ/ است؛ شکل دیگری از تلفظ آن نیز در بعضی گونه‌های انگلیسی شنیده می‌شود.

بخش چهارم: حروف بزرگ و کوچک
4. Uppercase and Lowercase Letters
هر حرف انگلیسی دو شکل اصلی دارد.
A – a؛ B – b؛ C – c؛ D – d؛ E – e؛ F – f؛ G – g؛ H – h؛ I – i؛ J – j؛ K – k؛ L – l؛ M – m؛ N – n؛ O – o؛ P – p؛ Q – q؛ R – r؛ S – s؛ T – t؛ U – u؛ V – v؛ W – w؛ X – x؛ Y – y؛ Z – z.
تمرین مشاهده: به نمونه‌های A و a، B و b، C و c، D و d، E و e، F و f، G و g، H و h، I و i، J و j توجه کنید.
تمرین: سعی کنید شکل کوچک هر حرف را کنار شکل بزرگ آن قرار دهید.

بخش پنجم: حروف صدادار و بی‌صدا
5. Vowels and Consonants
در الفبای انگلیسی، پنج حرف اصلی صدادار وجود دارد.
Vowels – حروف صدادار: A – a؛ E – e؛ I – i؛ O – o؛ U – u.
این پنج حرف را باید به‌خوبی به خاطر بسپارید: A – E – I – O – U.
Consonants – حروف بی‌صدا:
B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z.
نکته درباره حرف Y: حرف Y در بعضی کلمات نقش صدادار هم دارد؛ اما برای شروع یادگیری، پنج حرف A, E, I, O, U را به‌عنوان حروف صدادار اصلی حفظ کنید.

بخش ششم: ترتیب حروف الفبا
6. Alphabetical Order
ترتیب حروف الفبای انگلیسی:
A – B – C – D – E – F – G – H – I – J – K – L – M – N – O – P – Q – R – S – T – U – V – W – X – Y – Z.
الفبا را در پنج گروه تمرین کنید:
Group 1: A – B – C – D – E.
Group 2: F – G – H – I – J.
Group 3: K – L – M – N – O.
Group 4: P – Q – R – S – T.
Group 5: U – V – W – X – Y – Z.
روش پیشنهادی یادگیری:
1. ابتدا گروه اول را سه بار با صدای بلند تکرار کنید.
2. سپس گروه دوم را تمرین کنید.
3. گروه‌های بعدی را به همین روش یاد بگیرید.
4. در پایان، تمام حروف را از A تا Z پشت سر هم بگویید.
5. سپس سعی کنید بدون نگاه کردن به جدول، الفبا را تکرار کنید.

بخش هفتم: حروفی که ممکن است اشتباه گرفته شوند
7. Similar-Looking Letters
b و d: جهت قرار گرفتن قسمت گرد متفاوت است.
p و q: جهت قرار گرفتن قسمت گرد متفاوت است.
m و n: تعداد قوس‌ها متفاوت است.
u و v: شکل انتهایی متفاوت است.
i و j: حرف j دارای امتداد رو به پایین است.
c و o: حرف c باز است؛ حرف o بسته است.
حروفی که نام آن‌ها ممکن است اشتباه شنیده شود:
B /biː/؛ P /piː/؛ D /diː/؛ T /tiː/؛ M /ɛm/؛ N /ɛn/؛ G /dʒiː/؛ J /dʒeɪ/.
برای یادگیری بهتر، این حروف را جداگانه و با دقت گوش کنید و تکرار کنید.

بخش هشتم: تمرین تلفظ
8. Pronunciation Practice
تمرین اول: A – B – C – D – E.
تمرین دوم: F – G – H – I – J.
تمرین سوم: K – L – M – N – O.
تمرین چهارم: P – Q – R – S – T.
تمرین پنجم: U – V – W – X – Y – Z.
تمرین ششم: B – P؛ D – T؛ G – J؛ M – N؛ V – W.
نکته آموزشی: نام حرف با صدای آن در داخل کلمه یکسان نیست.
برای مثال، نام حرف A برابر /eɪ/ است؛ اما این موضوع به معنی آن نیست که A در تمام کلمات همین صدا را دارد.
یادگیری صداهای حروف در کلمات، در درس‌های بعدی انجام می‌شود.

بخش نهم: تمرین نوشتن حروف
9. Letter Writing Practice
تمرین اول: حروف بزرگ را هرکدام چند بار بنویسید:
A A A A A؛ B B B B B؛ C C C C C؛ D D D D D؛ E E E E E؛ F F F F F؛ G G G G G؛ H H H H H؛ I I I I I؛ J J J J J؛ K K K K K؛ L L L L L؛ M M M M M؛ N N N N N؛ O O O O O؛ P P P P P؛ Q Q Q Q Q؛ R R R R R؛ S S S S S؛ T T T T T؛ U U U U U؛ V V V V V؛ W W W W W؛ X X X X X؛ Y Y Y Y Y؛ Z Z Z Z Z.
تمرین دوم: حروف کوچک را هرکدام چند بار بنویسید:
a a a a a؛ b b b b b؛ c c c c c؛ d d d d d؛ e e e e e؛ f f f f f؛ g g g g g؛ h h h h h؛ i i i i i؛ j j j j j؛ k k k k k؛ l l l l l؛ m m m m m؛ n n n n n؛ o o o o o؛ p p p p p؛ q q q q q؛ r r r r r؛ s s s s s؛ t t t t t؛ u u u u u؛ v v v v v؛ w w w w w؛ x x x x x؛ y y y y y؛ z z z z z.

بخش دهم: آزمون پایان درس
10. END-OF-UNIT TEST
آزمون درس اول: الفبای انگلیسی.
سطح: A1 – Beginner.
موضوع آزمون: English Alphabet.
تعداد سؤال‌ها: ۳۰ سؤال.
نمره کل: ۳۰.
زمان پیشنهادی: ۲۰ تا ۲۵ دقیقه.
اهداف آزمون: تشخیص حروف بزرگ و کوچک؛ شناخت نام حروف؛ شناخت ترتیب الفبا؛ تشخیص حروف صدادار؛ تشخیص حروف مشابه؛ پیدا کردن حروف جاافتاده.
توجه: تمام دستورالعمل‌های آزمون به فارسی هستند.
زبان‌آموز برای پاسخ دادن به این آزمون نیازی به خواندن کلمات یا جملات انگلیسی ندارد.
بخش اول – تطبیق حروف بزرگ و کوچک، سؤال‌های ۱ تا ۵:
1. A، B، C، D، E را به‌ترتیب به a، b، c، d، e وصل کنید؛ گزینه‌ها: a – c – e – b – d.
2. F، G، H، I، J را به f، g، h، i، j وصل کنید؛ گزینه‌ها: j – f – h – g – i.
3. K، L، M، N، O را به k، l، m، n، o وصل کنید؛ گزینه‌ها: n – k – o – m – l.
4. P، Q، R، S، T را به p، q، r، s، t وصل کنید؛ گزینه‌ها: s – p – t – r – q.
5. U، V، W، X، Y، Z را به u، v، w، x، y، z وصل کنید؛ گزینه‌ها: z – w – u – y – v – x.
بخش دوم – تشخیص حروف، سؤال‌های ۶ تا ۱۰:
6. کدام گزینه حرف A کوچک است؟ A) A؛ B) a؛ C) B؛ D) b.
7. کدام گزینه حرف D بزرگ است؟ A) d؛ B) b؛ C) D؛ D) p.
8. کدام گزینه حرف M کوچک است؟ A) M؛ B) N؛ C) m؛ D) n.
9. کدام گزینه حرف G بزرگ است؟ A) g؛ B) G؛ C) J؛ D) j.
10. کدام گزینه حرف R کوچک است؟ A) R؛ B) r؛ C) P؛ D) p.
بخش سوم – ترتیب حروف الفبا، سؤال‌های ۱۱ تا ۱۵:
11. A – B – _____ – D – E.
12. F – G – H – _____ – J.
13. K – L – _____ – N – O.
14. P – Q – R – _____ – T.
15. V – W – _____ – Y – Z.
بخش چهارم – حروف صدادار، سؤال‌های ۱۶ تا ۲۰:
16. کدام گزینه یک حرف صدادار است؟ A) B؛ B) D؛ C) A؛ D) F.
17. کدام گزینه یک حرف بی‌صدا است؟ A) E؛ B) I؛ C) O؛ D) M.
18. کدام مجموعه شامل پنج حرف صدادار اصلی است؟ A) A, B, C, D, E؛ B) A, E, I, O, U؛ C) B, C, D, F, G؛ D) I, J, K, L, M.
19. کدام حرف در گروه حروف صدادار اصلی قرار ندارد؟ A) A؛ B) E؛ C) U؛ D) T.
20. تعداد حروف صدادار اصلی انگلیسی چند عدد است؟ A) ۳؛ B) ۴؛ C) ۵؛ D) ۶.
بخش پنجم – تشخیص حروف مشابه، سؤال‌های ۲۱ تا ۲۴:
21. کدام گزینه حرف b است؟ A) d؛ B) b؛ C) p؛ D) q.
22. کدام گزینه حرف q است؟ A) p؛ B) b؛ C) d؛ D) q.
23. کدام گزینه حرف کوچک n است؟ A) m؛ B) n؛ C) u؛ D) v.
24. کدام گزینه حرف کوچک j است؟ A) i؛ B) l؛ C) j؛ D) t.
بخش ششم – شناخت و نام حروف، سؤال‌های ۲۵ تا ۲۸:
25. حرفی را انتخاب کنید که نام آن /biː/ است: A) B؛ B) P؛ C) D؛ D) T.
26. حرفی را انتخاب کنید که نام آن /siː/ است: A) G؛ B) C؛ C) J؛ D) K.
27. کدام حرف نام /aɪ/ دارد؟ A) E؛ B) A؛ C) I؛ D) O.
28. کدام حرف نام /dʒeɪ/ دارد؟ A) G؛ B) J؛ C) C؛ D) Z.
بخش هفتم – ترتیب و شمارش الفبا، سؤال‌های ۲۹ و ۳۰:
29. کدام حرف بعد از M قرار می‌گیرد؟ A) L؛ B) N؛ C) O؛ D) P.
30. آخرین حرف الفبای انگلیسی کدام است؟ A) X؛ B) Y؛ C) Z؛ D) W.

بخش یازدهم: آزمون شفاهی تلفظ و شناخت حروف
11. Oral Alphabet Assessment
این بخش توسط مدرس اجرا می‌شود و زبان‌آموز نیازی به خواندن دستورالعمل ندارد.
نمره پیشنهادی: ۱۰.
فعالیت ۱ – نام بردن حروف: مدرس پنج حرف را به‌صورت تصادفی نشان می‌دهد.
زبان‌آموز باید نام هر حرف را بیان کند.
نمونه حروف: A – F – M – R – Z.
معیار ارزیابی: پنج حرف صحیح، پنج نمره؛ هر حرف صحیح، یک نمره.
فعالیت ۲ – تشخیص حروف از روی نام: مدرس نام پنج حرف را با صدای بلند می‌گوید.
زبان‌آموز باید حرف مربوط را از میان چند کارت انتخاب کند.
نمونه: نام حرف B؛ نام حرف G؛ نام حرف K؛ نام حرف P؛ نام حرف W.
معیار ارزیابی: پنج پاسخ صحیح، پنج نمره؛ هر پاسخ صحیح، یک نمره.
نکته اجرایی: مدرس باید نام حروف را واضح و طبیعی تلفظ کند و در صورت نیاز برای هر حرف فقط یک بار آن را تکرار کند.

بخش دوازدهم: پاسخ‌نامه کامل
12. Answer Key
بخش اول: 1) A-a / B-b / C-c / D-d / E-e؛ 2) F-f / G-g / H-h / I-i / J-j؛ 3) K-k / L-l / M-m / N-n / O-o؛ 4) P-p / Q-q / R-r / S-s / T-t؛ 5) U-u / V-v / W-w / X-x / Y-y / Z-z.
بخش دوم: 6) B؛ 7) C؛ 8) C؛ 9) B؛ 10) B.
بخش سوم: 11) C؛ 12) I؛ 13) M؛ 14) S؛ 15) X.
بخش چهارم: 16) C؛ 17) D؛ 18) B؛ 19) D؛ 20) C.
بخش پنجم: 21) B؛ 22) D؛ 23) B؛ 24) C.
بخش ششم: 25) A؛ 26) B؛ 27) C؛ 28) B.
بخش هفتم: 29) B؛ 30) C.

بخش سیزدهم: توضیح پاسخ‌ها
13. Answer Explanations
سؤال ۶: حرف کوچک A به شکل a نوشته می‌شود.
سؤال ۷: شکل بزرگ حرف D به صورت D است.
سؤال ۸: شکل کوچک حرف M به صورت m است.
سؤال ۹: شکل بزرگ حرف G به صورت G است.
سؤال ۱۰: شکل کوچک حرف R به صورت r است.
سؤال ۱۱: ترتیب صحیح A, B, C, D, E است؛ بنابراین حرف جاافتاده C است.
سؤال ۱۲: ترتیب صحیح F, G, H, I, J است؛ بنابراین حرف جاافتاده I است.
سؤال ۱۳: ترتیب صحیح K, L, M, N, O است؛ بنابراین حرف جاافتاده M است.
سؤال ۱۴: ترتیب صحیح P, Q, R, S, T است؛ بنابراین حرف جاافتاده S است.
سؤال ۱۵: ترتیب صحیح V, W, X, Y, Z است؛ بنابراین حرف جاافتاده X است.
سؤال ۱۶: حرف A یکی از پنج حرف صدادار اصلی است.
سؤال ۱۷: حرف M یک حرف بی‌صدا است.
سؤال ۱۸: پنج حرف صدادار اصلی عبارت‌اند از A, E, I, O, U.
سؤال ۱۹: حرف T در گروه حروف بی‌صدا قرار دارد.
سؤال ۲۰: در آموزش مقدماتی انگلیسی، پنج حرف صدادار اصلی معرفی می‌شوند.
سؤال ۲۱: حرف b با حرف d تفاوت دارد و قسمت گرد آن در سمت راست قرار گرفته است.
سؤال ۲۲: حرف q شکل متفاوتی از p، b و d دارد.
سؤال ۲۳: حرف n دارای یک قوس است؛ درحالی‌که حرف m دو قوس دارد.
سؤال ۲۴: حرف j دارای امتداد رو به پایین است.
سؤال ۲۵: نام حرف B برابر /biː/ است.
سؤال ۲۶: نام حرف C برابر /siː/ است.
سؤال ۲۷: نام حرف I برابر /aɪ/ است.
سؤال ۲۸: نام حرف J برابر /dʒeɪ/ است.
سؤال ۲۹: حرف N بعد از M قرار می‌گیرد.
سؤال ۳۰: حرف Z آخرین حرف الفبای انگلیسی است.

بخش چهاردهم: معیار ارزیابی آزمون
14. Assessment Criteria
آزمون کتبی: تعداد سؤال‌ها ۳۰؛ هر سؤال یک نمره؛ نمره کل ۳۰.
آزمون شفاهی: نمره کل ۱۰.
نمره نهایی پیشنهادی: آزمون کتبی ۳۰؛ آزمون شفاهی ۱۰؛ مجموع ۴۰.
تفسیر عملکرد:
۹۰ تا ۱۰۰٪: بسیار خوب؛ آمادگی ورود به درس بعد.
۷۵ تا ۸۹٪: خوب؛ مرور کوتاه و ورود به درس بعد.
۶۰ تا ۷۴٪: نیازمند تمرین؛ تمرین دوباره حروف اشتباه.
کمتر از ۶۰٪: نیازمند یادگیری مجدد؛ تکرار بخش‌های اصلی درس.
نکته: این درصدها معیار پیشنهادی آموزشی هستند، نه استاندارد آماری اعتبارسنجی‌شده.
اگر زبان‌آموز در شناخت حروف یا تلفظ آن‌ها مشکل اساسی دارد، بهتر است پیش از ورود به درس بعد تمرین بیشتری انجام دهد.

بخش پانزدهم: راهنمای مدرس
15. Teacher Notes
ترتیب آموزش:
1. معرفی مفهوم الفبا.
2. نمایش ۲۶ حرف بزرگ.
3. نمایش حروف کوچک.
4. تطبیق حروف بزرگ و کوچک.
5. آموزش نام و تلفظ حروف.
6. معرفی پنج حرف صدادار اصلی.
7. تمرین ترتیب حروف.
8. تمرین حروف مشابه.
9. اجرای آزمون.
نکات مهم برای زبان‌آموز کاملاً مبتدی:
در این درس نباید از زبان‌آموز انتظار خواندن کلمات انگلیسی داشت.
دستورالعمل تمرین‌ها و آزمون باید به فارسی توضیح داده شود.
در ابتدای کار، هر حرف باید هم به‌صورت بزرگ و هم به‌صورت کوچک نمایش داده شود.
بهتر است مدرس از کارت‌های تصویری حروف استفاده کند.
زبان‌آموز باید نام حروف را با صدای بلند تکرار کند.
اشتباه در تلفظ حروف باید با تکرار و شنیدن نمونه صحیح اصلاح شود.
لازم نیست تمام ۲۶ حرف در یک جلسه آموزش داده شوند؛ می‌توان آموزش را در چند جلسه کوتاه تقسیم کرد.
روش پیشنهادی تمرین در خانه: زبان‌آموز روزانه ۱۰ تا ۱۵ دقیقه تمرین کند.
۵ دقیقه مشاهده و شناخت حروف بزرگ و کوچک.
۵ دقیقه گوش دادن و تکرار نام حروف.
۵ دقیقه تمرین ترتیب الفبا.
معیار آمادگی برای درس دوم:
پیش از ورود به درس دوم، زبان‌آموز باید بتواند حروف بزرگ و کوچک را تشخیص دهد.
باید دست‌کم بیشتر حروف را با نام صحیح بیان کند.
باید الفبا را با ترتیب قابل قبول تکرار کند.
باید پنج حرف صدادار اصلی را شناسایی کند.
اگر زبان‌آموز در چند حرف خاص مشکل دارد، همان حروف باید دوباره تمرین شوند.

پایان درس اول
در این درس زبان‌آموز با ۲۶ حرف الفبای انگلیسی، حروف بزرگ و کوچک، نام و تلفظ حروف، حروف صدادار و ترتیب الفبا آشنا شد.
درس بعدی: درس ۰۲ – هجی کردن کلمات و اسامی (Spelling).
در درس بعد، زبان‌آموز یاد می‌گیرد چگونه حروف را کنار هم قرار دهد، نام خود را هجی کند و املای نام افراد را بپرسد.`,
    [
      "A – B – C – D – E – F – G – H – I – J – K – L – M – N – O – P – Q – R – S – T – U – V – W – X – Y – Z",
      "Uppercase: A, B, C, D, E. Lowercase: a, b, c, d, e.",
      "The five main vowels are A, E, I, O, U.",
      "B – P; D – T; G – J; M – N; V – W.",
      "How do you spell your name?"
    ],
    [
      v("alphabet", "الفبا", "The English alphabet has 26 letters.", "English alphabet"),
      v("uppercase", "حرف بزرگ", "A is an uppercase letter.", "uppercase letter"),
      v("lowercase", "حرف کوچک", "a is a lowercase letter.", "lowercase letter"),
      v("vowel", "حرف صدادار", "A is a vowel.", "five vowels"),
      v("consonant", "حرف بی‌صدا", "B is a consonant.", "English consonant"),
      v("letter", "حرف", "There are 26 letters.", "English letter"),
      v("spell", "هجی کردن", "Spell your name.", "spell your name")
    ],
    choice(
      "کدام مجموعه شامل پنج حرف صدادار اصلی انگلیسی است؟",
      ["A, E, I, O, U", "A, B, C, D, E", "B, C, D, F, G"],
      "A, E, I, O, U",
      "پنج حرف صدادار اصلی عبارت‌اند از A, E, I, O, U."
    ),
    "الفبای انگلیسی را از A تا Z با صدای بلند تکرار کن. سپس شکل بزرگ و کوچک حروف را به هم وصل کن و پنج حرف صدادار اصلی را نام ببر."
  ],
[
    "spelling",
    "هجی کردن کلمات و اسامی",
    "🔠",
    "speaking",
    `LEVEL A1 – BEGINNER
LESSON 02: SPELLING
درس دوم: هجی کردن کلمات و اسامی

بخش اول: اهداف آموزشی
در پایان این درس، زبان‌آموز می‌تواند مفهوم هجی کردن را درک کند، حروف کلمات ساده را به ترتیب بیان کند، نام کوچک و نام خانوادگی خود را هجی کند، درباره املای نام افراد سؤال بپرسد و درخواست کند یک کلمه دوباره و آهسته هجی شود.
همچنین تفاوت First Name، Last Name و Surname را تشخیص می‌دهد و حروفی را که نام مشابهی دارند با دقت بیشتری تلفظ می‌کند.
پیش‌نیاز: آشنایی مقدماتی با ۲۶ حرف الفبای انگلیسی و نام حروف.
نکته: در این درس لازم نیست زبان‌آموز متن انگلیسی بخواند. کلمات و حروف جداگانه و با کمک مدرس آموزش داده می‌شوند.

بخش دوم: مفهوم هجی کردن – What Is Spelling?
Spelling
هجی کردن یعنی بیان حروف تشکیل‌دهنده یک کلمه به ترتیب صحیح.
CAT
C – A – T
کلمه CAT از سه حرف تشکیل شده است.
نام حروف را بیان می‌کنیم، نه صدای آن‌ها را درون کلمه.
C – A – T
/siː/ – /eɪ/ – /tiː/
بنابراین هجی کردن با خواندن یک کلمه تفاوت دارد.
نمونه‌های ساده:
CAT — C – A – T
DOG — D – O – G
PEN — P – E – N
BAG — B – A – G
BUS — B – U – S
BOOK — B – O – O – K

بخش سوم: واژگان اصلی – Vocabulary Bank
Spell
هجی کردن؛ املای یک کلمه را بیان کردن.
I can spell my name.
من می‌توانم نامم را هجی کنم.
Can you spell this word?
آیا می‌توانی این کلمه را هجی کنی؟
Letter
حرف الفبا.
A is a letter.
A یک حرف است.
My name has five letters.
نام من پنج حرف دارد.
Name
نام، اسم.
My name is Ali.
نام من علی است.
What is your name?
نام تو چیست؟
First Name
نام کوچک.
My first name is Sara.
نام کوچک من سارا است.
Please spell your first name.
لطفاً نام کوچکت را هجی کن.
Last Name
نام خانوادگی.
My last name is Brown.
نام خانوادگی من براون است.
What is your last name?
نام خانوادگی تو چیست؟
Surname
نام خانوادگی.
My surname is Smith.
نام خانوادگی من اسمیت است.
Last Name و Surname هر دو به معنی نام خانوادگی هستند. Last Name در انگلیسی آمریکایی بسیار رایج است.
Word
کلمه، واژه.
This is a short word.
این یک کلمه کوتاه است.
Can you spell this word?
آیا می‌توانی این کلمه را هجی کنی؟
Alphabet
الفبا.
The English alphabet has 26 letters.
الفبای انگلیسی ۲۶ حرف دارد.
Let's learn the alphabet.
بیا الفبا را یاد بگیریم.

بخش چهارم: عبارت‌های کاربردی – Useful Expressions
How do you spell it?
چطور آن را هجی می‌کنید؟
Can you spell that?
می‌توانید آن را هجی کنید؟
How do you write it?
آن را چطور می‌نویسید؟
Can you repeat that?
می‌توانید آن را تکرار کنید؟
Slowly, please.
لطفاً آهسته‌تر.
How do you spell your first name?
نام کوچکتان را چطور هجی می‌کنید؟
How do you spell your last name?
نام خانوادگی‌تان را چطور هجی می‌کنید؟
Could you say that again?
ممکن است دوباره آن را بگویید؟
نمونه مکالمه:
What is your name?
نام شما چیست؟
My name is David.
نام من دیوید است.
How do you spell it?
چطور آن را هجی می‌کنید؟
D – A – V – I – D.

بخش پنجم: نام کوچک و نام خانوادگی – First Name and Last Name
First Name
نام کوچک.
Last Name
نام خانوادگی.
Full Name
نام کامل.
Surname
نام خانوادگی.
David Brown
First Name: David
نام کوچک: David
Last Name: Brown
نام خانوادگی: Brown
Full Name: David Brown
نام کامل: David Brown
در بسیاری از فرم‌های انگلیسی، نام کوچک و نام خانوادگی در دو قسمت جداگانه نوشته می‌شوند.

بخش ششم: هجی کردن کلمات ساده – Spelling Simple Words
CAT — C – A – T — سه حرف
DOG — D – O – G — سه حرف
PEN — P – E – N — سه حرف
BAG — B – A – G — سه حرف
BUS — B – U – S — سه حرف
BOX — B – O – X — سه حرف
SUN — S – U – N — سه حرف
MAP — M – A – P — سه حرف
BOOK — B – O – O – K — چهار حرف
FISH — F – I – S – H — چهار حرف
MILK — M – I – L – K — چهار حرف
DESK — D – E – S – K — چهار حرف
BALL — B – A – L – L — چهار حرف
TREE — T – R – E – E — چهار حرف
NAME — N – A – M – E — چهار حرف
تمرین شفاهی: مدرس یک کلمه را نشان می‌دهد. زبان‌آموز حروف آن را تشخیص می‌دهد و نام حروف را به ترتیب بیان می‌کند.

بخش هفتم: هجی کردن نام افراد – Spelling People's Names
Ali — A – L – I
Sara — S – A – R – A
David — D – A – V – I – D
Emma — E – M – M – A
John — J – O – H – N
Maria — M – A – R – I – A
اسم افراد ممکن است در کشورهای مختلف املای متفاوتی داشته باشد. در هجی کردن نام افراد، همیشه املایی را که خود شخص اعلام می‌کند ملاک قرار می‌دهیم.

بخش هشتم: نکات تلفظ – Pronunciation Focus
B — /biː/ — بی
P — /piː/ — پی
تمرین: B – P – B – P
D — /diː/ — دی
T — /tiː/ — تی
تمرین: D – T – D – T
G — /dʒiː/ — جی
J — /dʒeɪ/ — جِی
تمرین: G – J – G – J
M — /ɛm/ — اِم
N — /ɛn/ — اِن
تمرین: M – N – M – N
V — /viː/ — وی
W — /ˈdʌbəl.juː/ — دابل‌یو
تمرین: V – W – V – W
هنگام هجی کردن، حروف را واضح و جداگانه بیان کنید؛ برای مثال:
S – A – R – A

بخش نهم: ساختارهای پرسشی – Basic Question Structures
How do you spell + word/name?
چگونه ... را هجی می‌کنید؟
How do you spell your name?
نامتان را چگونه هجی می‌کنید؟
Can you spell + word/name?
آیا می‌توانید ... را هجی کنید؟
Can you spell your surname?
می‌توانید نام خانوادگی‌تان را هجی کنید؟
What is your first name?
نام کوچک شما چیست؟
What is your last name?
نام خانوادگی شما چیست؟

بخش دهم: تمرین‌های کلاسی – Classroom Activities
۱. مدرس یکی از حروف A تا J را نشان می‌دهد؛ زبان‌آموز نام حرف را می‌گوید.
۲. مدرس یک حرف را از کلمه حذف می‌کند؛ زبان‌آموز حرف جاافتاده را پیدا می‌کند.
C – A – _____
T
۳. زبان‌آموز نام کوچک خود را می‌نویسد و حروف آن را با صدای بلند بیان می‌کند.
۴. زبان‌آموز نام خانوادگی خود را می‌نویسد و هجی می‌کند.
۵. مدرس حروف B، P، D، T، G، J، M و N را تصادفی نشان می‌دهد؛ زبان‌آموز نام هر حرف را می‌گوید.

بخش یازدهم: مکالمه‌های کوتاه – Short Dialogues
Dialogue 1
Hello!
سلام!
Hi!
سلام!
What is your name?
نام شما چیست؟
My name is Sara.
نام من سارا است.
How do you spell it?
چطور آن را هجی می‌کنید؟
S – A – R – A.
Dialogue 2
What is your last name?
نام خانوادگی شما چیست؟
My last name is Brown.
نام خانوادگی من براون است.
Can you spell that?
می‌توانید آن را هجی کنید؟
B – R – O – W – N.
Dialogue 3
What is your first name?
نام کوچک شما چیست؟
My first name is Michael.
نام کوچک من مایکل است.
Sorry, can you spell it slowly?
ببخشید، می‌توانید آن را آهسته هجی کنید؟
M – I – C – H – A – E – L.
Dialogue 4
What is this word?
این چه کلمه‌ای است؟
BOOK.
BOOK.
How do you spell it?
چطور آن را هجی می‌کنید؟
B – O – O – K.

بخش دوازدهم: تمرین گفتاری – Speaking Practice
What is your name?
نام شما چیست؟
What is your first name?
نام کوچک شما چیست؟
How do you spell your first name?
نام کوچک خود را چطور هجی می‌کنید؟
What is your last name?
نام خانوادگی شما چیست؟
How do you spell your last name?
نام خانوادگی خود را چطور هجی می‌کنید؟
با همکلاسی خود گفت‌وگو کنید؛ یک نفر نام را می‌پرسد و نفر دیگر نام و هجی آن را می‌گوید.
کلمات تمرینی: CAT، DOG، PEN، BAG، BUS، BOOK، FISH، MILK.

بخش سیزدهم: تمرین نوشتاری – Writing Practice
حروف را مرتب کنید:
T – A – C
G – O – D
N – E – P
G – A – B
S – U – B
حرف جاافتاده را بنویسید:
C – A – _____
D – _____ – G
_____ – E – N
B – _____ – G
B – O – O – _____
نام کوچک خود را با حروف انگلیسی بنویسید.
First Name: __________________
نام خانوادگی خود را با حروف انگلیسی بنویسید.
Last Name: __________________
نام خود را با حروف جداگانه بنویسید.
S – A – R – A
My Name:
_____ – _____ – _____ – _____

بخش چهاردهم: آزمون پایان درس – End-of-Unit Test
سطح: A1 – Beginner
تعداد سؤال‌ها: ۳۰؛ نمره کتبی: ۳۰؛ زمان پیشنهادی: ۲۵ تا ۳۰ دقیقه.
دستورالعمل‌ها را مدرس به فارسی توضیح می‌دهد و زبان‌آموز نیازی به خواندن متن طولانی انگلیسی ندارد.
۱ تا ۵: تطبیق کلمه و هجی صحیح:
1. CAT: A) D – O – G  B) C – A – T  C) P – E – N
2. DOG: A) B – A – G  B) D – O – G  C) C – A – T
3. PEN: A) P – E – N  B) B – U – S  C) S – U – N
4. BAG: A) B – O – X  B) B – A – G  C) M – A – P
5. BOOK: A) B – O – O – K  B) B – A – L – L  C) F – I – S – H
6 تا ۱۰: انتخاب پاسخ صحیح:
6. Spell یعنی چه؟ A) حرف  B) هجی کردن  C) نام  D) الفبا
7. Letter یعنی چه؟ A) حرف  B) کلمه  C) نام خانوادگی  D) شماره
8. First Name یعنی چه؟ A) نام خانوادگی  B) نام کامل  C) نام کوچک  D) نام کشور
9. Last Name یعنی چه؟ A) نام کوچک  B) نام خانوادگی  C) نام مستعار  D) نام کشور
10. کدام عبارت یعنی «چطور آن را هجی می‌کنید؟» A) What is your name?  B) How do you spell it?  C) Where are you?  D) How old are you?
۱۱ تا ۱۵: حروف را مرتب کنید:
11. T – A – C
12. G – O – D
13. N – E – P
14. S – U – B
15. H – S – I – F
۱۶ تا ۲۰: حرف جاافتاده را بنویسید:
16. C – A – _____
17. D – _____ – G
18. P – E – _____
19. B – O – O – _____
20. F – I – _____ – H
۲۱ تا ۲۴: شناخت واژگان:
21. نام کامل کدام است؟ A) First Name  B) Last Name  C) Full Name  D) Letter
22. کدام عبارت نام خانوادگی است؟ A) Surname  B) Alphabet  C) Word  D) First Name
23. کدام کلمه الفباست؟ A) Spell  B) Letter  C) Alphabet  D) Name
24. کدام کلمه به معنی واژه است؟ A) Word  B) Name  C) Letter  D) Surname
۲۵ تا ۲۷: تکمیل مکالمه:
25. A: What is your name? B: My name is Sara. A: _____? B: S – A – R – A. A) How old are you? B) How do you spell it? C) Where are you?
26. A: What is your last name? B: My last name is Brown. A: Can you spell that? B: _____. A) B – R – O – W – N  B) My name is Sara.  C) I am fine.
27. A: Sorry, I don't understand. B: _____. A) Slowly, please.  B) Can you repeat that?  C) My surname is Smith.
۲۸ تا ۳۰: کاربرد ارتباطی:
28. برای درخواست هجی کردن نام کدام جمله مناسب است؟ A) Can you spell your name? B) How old are you? C) Where do you live?
29. برای پرسیدن نام خانوادگی کدام جمله مناسب است؟ A) What is your first name? B) What is your last name? C) What is your word?
30. برای درخواست آهسته‌تر صحبت کردن کدام عبارت مناسب است؟ A) Goodbye! B) Slowly, please. C) Nice to meet you.

بخش پانزدهم: آزمون شفاهی – Oral Spelling Assessment
نمره پیشنهادی: ۱۰.
فعالیت اول: مدرس پنج کلمه CAT، DOG، PEN، BOOK و FISH را نشان می‌دهد. هر هجی صحیح یک نمره؛ مجموع ۵ نمره.
فعالیت دوم: زبان‌آموز نام کوچک خود را هجی می‌کند. ترتیب حروف و وضوح بیان ارزیابی می‌شود؛ مجموع ۳ نمره.
فعالیت سوم: زبان‌آموز دو عبارت زیر را بیان می‌کند؛ هر عبارت یک نمره.
How do you spell it?
چطور آن را هجی می‌کنید؟
Can you spell that?
می‌توانید آن را هجی کنید؟

بخش شانزدهم: پاسخ‌نامه – Answer Key
۱ تا ۵: 1) B، 2) B، 3) A، 4) B، 5) A.
۶ تا ۱۰: 6) B، 7) A، 8) C، 9) B، 10) B.
۱۱ تا ۱۵: 11) CAT، 12) DOG، 13) PEN، 14) BUS، 15) FISH.
۱۶ تا ۲۰: 16) T، 17) O، 18) N، 19) K، 20) S.
۲۱ تا ۲۴: 21) C، 22) A، 23) C، 24) A.
۲۵ تا ۲۷: 25) B، 26) A، 27) B.
۲۸ تا ۳۰: 28) A، 29) B، 30) B.

بخش هفدهم: توضیح پاسخ‌ها – Answer Explanations
CAT از C، A و T ساخته شده است؛ DOG از D، O و G؛ PEN از P، E و N؛ BAG از B، A و G؛ BOOK از B، O، O و K.
Spell یعنی هجی کردن؛ Letter یعنی حرف الفبا؛ First Name یعنی نام کوچک؛ Last Name و Surname یعنی نام خانوادگی.
How do you spell it? برای پرسیدن املای یک کلمه یا اسم به کار می‌رود.
با مرتب کردن حروف T، A و C کلمه CAT؛ حروف G، O و D کلمه DOG؛ حروف N، E و P کلمه PEN؛ حروف S، U و B کلمه BUS؛ و حروف H، S، I و F کلمه FISH ساخته می‌شود.
حروف جاافتاده به‌ترتیب T، O، N، K و S هستند.
Full Name یعنی نام کامل؛ Alphabet یعنی الفبا؛ Word یعنی واژه.
در مکالمه، پس از شنیدن نام Sara پرسش How do you spell it? مناسب است و حروف نام Brown برابر B – R – O – W – N است.
Can you repeat that? برای درخواست تکرار گفته طرف مقابل مناسب است.

بخش هجدهم: معیار ارزیابی – Assessment Criteria
آزمون کتبی: تطبیق کلمات و حروف ۵ سؤال؛ شناخت واژگان و عبارت‌ها ۵ سؤال؛ مرتب کردن حروف ۵ سؤال؛ تکمیل حروف جاافتاده ۵ سؤال؛ شناخت واژگان ۴ سؤال؛ تکمیل مکالمه ۳ سؤال؛ ارتباطات کاربردی ۳ سؤال؛ مجموع ۳۰.
آزمون شفاهی: هجی کردن کلمات ۵ نمره؛ هجی کردن نام ۳ نمره؛ بیان عبارت‌های کاربردی ۲ نمره؛ مجموع ۱۰.
نمره نهایی: ۴۰.
۹۰ تا ۱۰۰ درصد: بسیار خوب؛ ورود به درس بعد.
۷۵ تا ۸۹ درصد: خوب؛ مرور کوتاه.
۶۰ تا ۷۴ درصد: نیازمند تمرین؛ تمرین دوباره هجی کردن.
کمتر از ۶۰ درصد: نیازمند یادگیری مجدد؛ مرور الفبا و هجی کردن.

بخش نوزدهم: معیارهای گفتار و نوشتار – Speaking and Writing Rubrics
Speaking: شناخت حروف، ترتیب حروف، وضوح تلفظ و توانایی هجی کردن نام ارزیابی می‌شود. سطح عالی یعنی اجرای درست و مستقل؛ متوسط یعنی چند اشتباه یا نیاز به کمک کم؛ نیازمند تمرین یعنی مشکل در تشخیص یا بیان ترتیب حروف.
Writing: شکل صحیح حروف، ترتیب حروف، تشخیص حروف بزرگ و کوچک و نوشتن درست نام ارزیابی می‌شود. سطح عالی یعنی نوشتن صحیح و مستقل؛ متوسط یعنی چند اشتباه؛ نیازمند تمرین یعنی مشکل در شکل یا ترتیب حروف.

بخش بیستم: راهنمای مدرس – Teacher Notes
ترتیب پیشنهادی: مرور کوتاه الفبا؛ معرفی Spelling؛ آموزش واژگان؛ آموزش First Name و Last Name؛ تمرین کلمات کوتاه؛ هجی کردن نام‌ها؛ آموزش عبارت‌های پرسشی؛ مکالمه دونفره؛ آزمون کتبی و شفاهی.
از زبان‌آموز انتظار خواندن متن انگلیسی نداشته باشید. کلمات را همراه حروف تشکیل‌دهنده نشان دهید. ابتدا کلمات سه‌حرفی و سپس چهارحرفی را تمرین کنید. از کارت حروف استفاده کنید و نام حروف را آهسته و واضح بگویید. در هجی کردن نام‌ها، املای اعلام‌شده توسط خود زبان‌آموز ملاک است.
وسایل کمک‌آموزشی: کارت حروف بزرگ و کوچک، کارت کلمات ساده، تخته و ماژیک، برگه تمرین، فایل صوتی نام حروف و کارت‌های First Name و Last Name.
معیار آمادگی برای درس سوم: زبان‌آموز حروف انگلیسی را تشخیص دهد، نام حروف را بیان کند، نام کوچک و نام خانوادگی خود را هجی کند، عبارت How do you spell it? را بشناسد و حروف چند کلمه ساده را به ترتیب بیان کند.

پایان درس دوم
در این درس زبان‌آموز با مفهوم هجی کردن، نام کوچک و نام خانوادگی، واژگان مربوط به املا و عبارت‌های کاربردی برای پرسیدن املای کلمات آشنا شد.
درس بعدی: درس ۰۳ – اعداد ۱ تا ۱۹ (Numbers 1–19)
در درس بعد، زبان‌آموز شمارش اعداد یک تا نوزده و کاربرد آن‌ها در موقعیت‌های بسیار ساده را یاد می‌گیرد.`,
    [
      "How do you spell it?",
      "Can you spell that?",
      "My first name is Sara.",
      "My last name is Brown.",
      "The English alphabet has 26 letters.",
      "I can spell my name.",
      "B – R – O – W – N.",
      "Can you repeat that?",
    ],
    [
      v("spell", "هجی کردن", "I can spell my name.", "spell my name"),
      v("letter", "حرف الفبا", "A is a letter.", "English letter"),
      v("name", "نام، اسم", "My name is Ali.", "my name"),
      v("first name", "نام کوچک", "My first name is Sara.", "first name"),
      v("last name", "نام خانوادگی", "My last name is Brown.", "last name"),
      v("surname", "نام خانوادگی", "My surname is Smith.", "family surname"),
      v("word", "کلمه، واژه", "This is a short word.", "short word"),
      v("alphabet", "الفبا", "The English alphabet has 26 letters.", "English alphabet"),
    ],
    choice(
      "کدام عبارت برای پرسیدن املای نام مناسب است؟",
      ["How do you spell it?", "How old are you?", "Where are you?"],
      "How do you spell it?",
      "عبارت How do you spell it? برای پرسیدن حروف تشکیل‌دهنده یک نام یا کلمه استفاده می‌شود.",
    ),
    "نام کوچک و نام خانوادگی خود را با حروف انگلیسی بنویس و سپس هر دو را آهسته و واضح هجی کن. با یک همکلاسی پرسش How do you spell it? را تمرین کن.",
  ],
[
    "numbers",
    "اعداد ۲۰ تا ۱۰۰",
    "🔢",
    "listening",
    `LEVEL A1 – BEGINNER
LESSON 04: NUMBERS 20–100
درس چهارم: اعداد ۲۰ تا ۱۰۰

سطح: A1 – مبتدی
بخش: Basic English Foundations

بخش اول: اهداف آموزشی – Learning Objectives
در پایان این درس، زبان‌آموز می‌تواند:
۱. اعداد دهگان انگلیسی از ۲۰ تا ۹۰ را بشناسد.
۲. عدد ۱۰۰ را به انگلیسی بیان کند.
۳. اعداد ترکیبی مانند ۲۱، ۳۵ و ۵۲ را بخواند و بنویسد.
۴. اعداد ۲۰ تا ۱۰۰ را به ترتیب بشمارد.
۵. عدد شنیده‌شده را تشخیص دهد.
۶. تفاوت اعداد -teen و -ty را تشخیص دهد.
۷. تعداد اشیا را با اعداد بزرگ‌تر بیان کند.
۸. اعداد ساده را از روی تلفظ مدرس به شکل نوشتاری تبدیل کند.

بخش دوم: معرفی اعداد دهگان – Tens
ابتدا باید اعداد دهگان را یاد بگیریم. این اعداد پایه ساخت بسیاری از اعداد بزرگ‌تر هستند.
20
Twenty
تلفظ تقریبی: توِنتی
30
Thirty
تلفظ تقریبی: ثِرتی
40
Forty
تلفظ تقریبی: فورتی
50
Fifty
تلفظ تقریبی: فیفتی
60
Sixty
تلفظ تقریبی: سیکستی
70
Seventy
تلفظ تقریبی: سِوِنتی
80
Eighty
تلفظ تقریبی: اِیتی
90
Ninety
تلفظ تقریبی: ناینتی
100
One hundred
تلفظ تقریبی: وان هاندرد
نکته مهم: شکل نوشتاری عدد ۴۰، Forty است؛ نه Fourty.

بخش سوم: بانک واژگان – Vocabulary Bank
TWENTY
IPA: /ˈtwen.ti/
Part of Speech: Number
معنی فارسی: بیست
Twenty books.
بیست کتاب.
I have twenty pencils.
من بیست مداد دارم.
Twenty students are here.
بیست دانش‌آموز اینجا هستند.

THIRTY
IPA: /ˈθɜːr.ti/
Part of Speech: Number
معنی فارسی: سی
Thirty apples.
سی سیب.
I have thirty books.
من سی کتاب دارم.
Thirty students are in the class.
سی دانش‌آموز در کلاس هستند.

FORTY
IPA: /ˈfɔːr.ti/
Part of Speech: Number
معنی فارسی: چهل
Forty chairs.
چهل صندلی.
I have forty pens.
من چهل خودکار دارم.
Forty people are here.
چهل نفر اینجا هستند.

FIFTY
IPA: /ˈfɪf.ti/
Part of Speech: Number
معنی فارسی: پنجاه
Fifty books.
پنجاه کتاب.
I have fifty cards.
من پنجاه کارت دارم.
Fifty students are in the school.
پنجاه دانش‌آموز در مدرسه هستند.

SIXTY
IPA: /ˈsɪk.sti/
Part of Speech: Number
معنی فارسی: شصت
Sixty pencils.
شصت مداد.
I have sixty photos.
من شصت عکس دارم.
Sixty people are in the room.
شصت نفر در اتاق هستند.

SEVENTY
IPA: /ˈsev.ən.ti/
Part of Speech: Number
معنی فارسی: هفتاد
Seventy books.
هفتاد کتاب.
I have seventy cards.
من هفتاد کارت دارم.
Seventy students are at the school.
هفتاد دانش‌آموز در مدرسه هستند.

EIGHTY
IPA: /ˈeɪ.ti/
Part of Speech: Number
معنی فارسی: هشتاد
Eighty apples.
هشتاد سیب.
I have eighty pencils.
من هشتاد مداد دارم.
Eighty people are here.
هشتاد نفر اینجا هستند.

NINETY
IPA: /ˈnaɪn.ti/
Part of Speech: Number
معنی فارسی: نود
Ninety books.
نود کتاب.
I have ninety cards.
من نود کارت دارم.
Ninety students are in the school.
نود دانش‌آموز در مدرسه هستند.

ONE HUNDRED
IPA: /ˌwʌn ˈhʌn.drəd/
Part of Speech: Number
معنی فارسی: صد
One hundred books.
صد کتاب.
I have one hundred pencils.
من صد مداد دارم.
One hundred students are here.
صد دانش‌آموز اینجا هستند.

بخش چهارم: اعداد ترکیبی – Compound Numbers
برای ساخت اعداد بین دهگان‌ها، ابتدا عدد دهگان را می‌نویسیم و سپس عدد یکان را به آن اضافه می‌کنیم. در نوشتار انگلیسی، بین دهگان و یکان از خط تیره استفاده می‌شود.
الگوی کلی:
Tens + Hyphen + Units
دهگان + خط تیره + یکان

نمونه‌ها:
21
Twenty-one
بیست و یک
22
Twenty-two
بیست و دو
23
Twenty-three
بیست و سه
24
Twenty-four
بیست و چهار
25
Twenty-five
بیست و پنج
26
Twenty-six
بیست و شش
27
Twenty-seven
بیست و هفت
28
Twenty-eight
بیست و هشت
29
Twenty-nine
بیست و نه
31
Thirty-one
سی و یک
35
Thirty-five
سی و پنج
39
Thirty-nine
سی و نه
42
Forty-two
چهل و دو
48
Forty-eight
چهل و هشت
52
Fifty-two
پنجاه و دو
57
Fifty-seven
پنجاه و هفت
64
Sixty-four
شصت و چهار
73
Seventy-three
هفتاد و سه
86
Eighty-six
هشتاد و شش
99
Ninety-nine
نود و نه

نکته مهم:
برای ساخت عدد ترکیبی، دهگان و یکان را به هم متصل می‌کنیم و میان آن‌ها یک خط تیره قرار می‌دهیم.
20 + 1
Twenty-one
بیست و یک
30 + 5
Thirty-five
سی و پنج
50 + 2
Fifty-two
پنجاه و دو
80 + 6
Eighty-six
هشتاد و شش

بخش پنجم: بانک اعداد ترکیبی مهم – Important Compound Numbers
21 — Twenty-one
25 — Twenty-five
28 — Twenty-eight
32 — Thirty-two
35 — Thirty-five
38 — Thirty-eight
41 — Forty-one
45 — Forty-five
49 — Forty-nine
52 — Fifty-two
55 — Fifty-five
58 — Fifty-eight
63 — Sixty-three
67 — Sixty-seven
71 — Seventy-one
75 — Seventy-five
79 — Seventy-nine
82 — Eighty-two
86 — Eighty-six
94 — Ninety-four
99 — Ninety-nine

بخش ششم: تفاوت اعداد -teen و -ty
یکی از نکات مهم در یادگیری اعداد انگلیسی، تفاوت بین اعداد ۱۳ تا ۱۹ و اعداد دهگان است.
thirteen
سیزده
thirty
سی
fourteen
چهارده
forty
چهل
fifteen
پانزده
fifty
پنجاه
sixteen
شانزده
sixty
شصت
seventeen
هفده
seventy
هفتاد
eighteen
هجده
eighty
هشتاد
nineteen
نوزده
ninety
نود

نکته تلفظی:
در بسیاری از اعداد -teen، بخش پایانی /tiːn/ کشیده و معمولاً دارای تکیه اصلی است.
در اعداد -ty، بخش پایانی /ti/ کوتاه‌تر است و معمولاً تکیه روی بخش اول قرار دارد.
thirteen
/ˌθɜːrˈtiːn/
thirty
/ˈθɜːr.ti/
fourteen
/ˌfɔːrˈtiːn/
forty
/ˈfɔːr.ti/
fifteen
/ˌfɪfˈtiːn/
fifty
/ˈfɪf.ti/

تمرین شنیداری تلفظ:
مدرس هر جفت را بخواند و زبان‌آموز تشخیص دهد کدام عدد را شنیده است:
Thirteen / Thirty
Fourteen / Forty
Fifteen / Fifty
Sixteen / Sixty
Seventeen / Seventy
Eighteen / Eighty
Nineteen / Ninety

بخش هفتم: شمارش از ۲۰ تا ۱۰۰ – Counting from 20 to 100
اعداد دهگان را به ترتیب بخوانید:
Twenty
بیست
Thirty
سی
Forty
چهل
Fifty
پنجاه
Sixty
شصت
Seventy
هفتاد
Eighty
هشتاد
Ninety
نود
One hundred
صد

تمرین شمارش:
۱. از ۲۰ تا ۱۰۰، ده‌تا ده‌تا بشمارید.
۲. از ۲۰ تا ۱۰۰، یک‌تا یک‌تا بشمارید.
۳. از ۱۰۰ تا ۲۰، ده‌تا ده‌تا به عقب بشمارید.

بخش هشتم: اعداد و تعداد اشیا – Numbers and Objects
Twenty-one books
بیست و یک کتاب
Twenty-five apples
بیست و پنج سیب
Thirty-five pencils
سی و پنج مداد
Forty chairs
چهل صندلی
Fifty-two students
پنجاه و دو دانش‌آموز
Sixty-four pens
شصت و چهار خودکار
Seventy-three books
هفتاد و سه کتاب
Eighty-six cards
هشتاد و شش کارت
Ninety-nine apples
نود و نه سیب
One hundred students
صد دانش‌آموز

نکته گرامری:
اسم‌های قابل‌شمارش بعد از اعداد بیشتر از یک معمولاً به شکل جمع می‌آیند.
One book
یک کتاب
Twenty books
بیست کتاب
One apple
یک سیب
Thirty-five apples
سی و پنج سیب

بخش نهم: پرسش و پاسخ درباره تعداد – Asking about Quantity
How many?
چند تا؟
How many books?
چند کتاب؟
Twenty books.
بیست کتاب.
How many apples?
چند سیب؟
Thirty-five apples.
سی و پنج سیب.
How many students?
چند دانش‌آموز؟
Fifty students.
پنجاه دانش‌آموز.

بخش دهم: مکالمه‌های کوتاه – Short Dialogues
مکالمه اول: تعداد کتاب‌ها
A: How many books?
الف: چند کتاب؟
B: Twenty-one books.
ب: بیست و یک کتاب.

مکالمه دوم: تعداد مدادها
A: How many pencils?
الف: چند مداد؟
B: Thirty-five pencils.
ب: سی و پنج مداد.

مکالمه سوم: تعداد دانش‌آموزان
A: How many students?
الف: چند دانش‌آموز؟
B: Fifty-two students.
ب: پنجاه و دو دانش‌آموز.

مکالمه چهارم: شمارش
A: Can you count, please?
الف: می‌توانی لطفاً بشماری؟
B: Twenty, thirty, forty, fifty.
ب: بیست، سی، چهل، پنجاه.

بخش یازدهم: تمرین‌های کلاسی – Classroom Activities
تمرین اول: تکرار اعداد دهگان
مدرس هر عدد را می‌خواند و زبان‌آموز سه بار تکرار می‌کند:
Twenty
Thirty
Forty
Fifty
Sixty
Seventy
Eighty
Ninety
One hundred

تمرین دوم: کارت‌های عدد
مدرس یک عدد را به انگلیسی بیان می‌کند. زبان‌آموز باید کارت دارای رقم مناسب را انتخاب کند.
نمونه:
مدرس: Fifty-two
زبان‌آموز: ۵۲

تمرین سوم: ساخت عدد ترکیبی
مدرس دو بخش عدد را جداگانه می‌گوید.
Thirty
Five
زبان‌آموز باید عدد ترکیبی را بیان کند:
Thirty-five

تمرین چهارم: تشخیص اعداد مشابه
مدرس یکی از دو عدد را می‌خواند:
Thirteen یا Thirty
Fourteen یا Forty
Fifteen یا Fifty
زبان‌آموز باید رقم درست را انتخاب کند.

تمرین پنجم: شمارش گروهی
زبان‌آموزان به نوبت اعداد دهگان را از ۲۰ تا ۱۰۰ بیان می‌کنند.

بخش دوازدهم: تمرین‌های نوشتاری – Written Practice
تمرین ۱: نوشتن عدد با حروف
عددهای زیر را به انگلیسی بنویسید:
۲۰ = __________
۳۰ = __________
۴۰ = __________
۵۰ = __________
۶۰ = __________
۷۰ = __________
۸۰ = __________
۹۰ = __________
۱۰۰ = __________

تمرین ۲: نوشتن رقم مناسب
رقم هر کلمه را بنویسید:
Twenty = ______
Thirty = ______
Forty = ______
Fifty = ______
Sixty = ______
Seventy = ______
Eighty = ______
Ninety = ______
One hundred = ______

تمرین ۳: نوشتن اعداد ترکیبی
اعداد زیر را با حروف انگلیسی بنویسید:
۲۱ = __________
۳۵ = __________
۵۲ = __________
۴۸ = __________
۶۴ = __________
۷۳ = __________
۸۶ = __________
۹۹ = __________

تمرین ۴: نوشتن رقم مناسب
رقم مناسب را مقابل هر کلمه بنویسید:
Twenty-one = ______
Thirty-five = ______
Fifty-two = ______
Forty-eight = ______
Sixty-four = ______
Seventy-three = ______
Eighty-six = ______
Ninety-nine = ______

تمرین ۵: کامل کردن ترتیب اعداد
جای خالی را کامل کنید:
Twenty, Thirty, __________
Forty, Fifty, __________
Sixty, Seventy, __________
Eighty, __________, One hundred
Twenty, __________, Forty
Fifty, __________, Seventy
Thirty, Forty, __________
Seventy, Eighty, __________

تمرین ۶: تشخیص عدد درست
گزینه درست را انتخاب کنید:
۱. عدد ۳۵ کدام است؟
الف) Thirty-five
ب) Fifty-three
ج) Thirty-four
۲. عدد ۵۲ کدام است؟
الف) Twenty-five
ب) Fifty-two
ج) Fifty-five
۳. عدد ۸۶ کدام است؟
الف) Eighty-six
ب) Sixty-eight
ج) Eighty-eight
۴. عدد ۷۳ کدام است؟
الف) Thirty-seven
ب) Seventy-three
ج) Seventy-five
۵. عدد ۹۹ کدام است؟
الف) Ninety-nine
ب) Nineteen
ج) Ninety

بخش سیزدهم: آزمون کتبی – Written Test
تعداد سؤال‌ها: ۳۰
نمره کل: ۳۰
زمان پیشنهادی: ۲۵ دقیقه
تمام دستورالعمل‌ها فارسی هستند.

بخش اول: تشخیص اعداد دهگان، سؤال‌های ۱ تا ۵
گزینه درست را انتخاب کنید:
۱. عدد ۳۰ کدام است؟
الف) Twenty
ب) Thirty
ج) Forty
د) Fifty
۲. عدد ۴۰ کدام است؟
الف) Fifty
ب) Thirty
ج) Forty
د) Sixty
۳. عدد ۶۰ کدام است؟
الف) Seventy
ب) Sixty
ج) Eighty
د) Ninety
۴. عدد ۸۰ کدام است؟
الف) Eighty
ب) Seventy
ج) Ninety
د) Fifty
۵. عدد ۱۰۰ کدام است؟
الف) Ninety
ب) Fifty
ج) One hundred
د) Twenty

بخش دوم: تشخیص عدد ترکیبی، سؤال‌های ۶ تا ۱۰
گزینه درست را انتخاب کنید:
۶. عدد ۲۱ کدام است؟
الف) Twenty-one
ب) Twenty-two
ج) Thirty-one
د) Twenty-five
۷. عدد ۳۵ کدام است؟
الف) Fifty-three
ب) Thirty-five
ج) Thirty-four
د) Forty-five
۸. عدد ۵۲ کدام است؟
الف) Twenty-five
ب) Fifty-five
ج) Fifty-two
د) Fifty-three
۹. عدد ۶۴ کدام است؟
الف) Forty-six
ب) Sixty-four
ج) Sixty-five
د) Seventy-four
۱۰. عدد ۸۶ کدام است؟
الف) Eighty-six
ب) Sixty-eight
ج) Eighty-eight
د) Ninety-six

بخش سوم: تشخیص کلمه و رقم، سؤال‌های ۱۱ تا ۱۵
رقم درست را انتخاب کنید:
۱۱. Forty
الف) ۳۰
ب) ۴۰
ج) ۵۰
د) ۶۰
۱۲. Seventy
الف) ۶۰
ب) ۸۰
ج) ۷۰
د) ۹۰
۱۳. Ninety-nine
الف) ۹۸
ب) ۸۹
ج) ۹۰
د) ۹۹
۱۴. Thirty-five
الف) ۵۳
ب) ۳۵
ج) ۳۰
د) ۵۰
۱۵. Fifty-two
الف) ۲۵
ب) ۵۵
ج) ۵۲
د) ۴۲

بخش چهارم: کامل کردن ترتیب اعداد، سؤال‌های ۱۶ تا ۲۰
عدد مناسب را در جای خالی بنویسید:
۱۶. Twenty, Thirty, __________
۱۷. Forty, Fifty, __________
۱۸. Sixty, Seventy, __________
۱۹. Eighty, __________, One hundred
۲۰. Twenty, __________, Forty

بخش پنجم: تشخیص اعداد مشابه، سؤال‌های ۲۱ تا ۲۵
گزینه‌ای را انتخاب کنید که عدد خواسته‌شده را نشان می‌دهد:
۲۱. عدد ۱۳
الف) Thirty
ب) Thirteen
ج) Thirty-three
د) Three
۲۲. عدد ۴۰
الف) Fourteen
ب) Four
ج) Forty
د) Fourteen
۲۳. عدد ۱۵
الف) Fifty
ب) Fifteen
ج) Five
د) Fifty-five
۲۴. عدد ۷۰
الف) Seventeen
ب) Seven
ج) Seventy
د) Seventy-seven
۲۵. عدد ۱۹
الف) Ninety
ب) Nineteen
ج) Nine
د) Ninety-nine

بخش ششم: نوشتن اعداد، سؤال‌های ۲۶ تا ۳۰
عددهای زیر را با حروف انگلیسی بنویسید:
۲۶. ۲۸ = __________
۲۷. ۴۵ = __________
۲۸. ۵۷ = __________
۲۹. ۷۹ = __________
۳۰. ۱۰۰ = __________

بخش چهاردهم: آزمون شفاهی – Speaking and Listening Test
نمره کل: ۱۰
زمان پیشنهادی: ۷ دقیقه

بخش اول: تلفظ اعداد دهگان، ۳ نمره
مدرس از زبان‌آموز می‌خواهد اعداد زیر را تلفظ کند:
۳۰
۵۰
۸۰
هر پاسخ صحیح: ۱ نمره.

بخش دوم: تلفظ اعداد ترکیبی، ۲ نمره
زبان‌آموز اعداد زیر را به انگلیسی بیان کند:
۳۵
۵۲
هر پاسخ صحیح: ۱ نمره.

بخش سوم: تشخیص عدد شنیده‌شده، ۳ نمره
مدرس اعداد زیر را به انگلیسی می‌خواند. زبان‌آموز باید رقم آن‌ها را بنویسد:
Forty-eight
Seventy-three
Ninety-nine
هر پاسخ صحیح: ۱ نمره.

بخش چهارم: تشخیص اعداد مشابه، ۲ نمره
مدرس یکی از دو عدد را می‌خواند. زبان‌آموز باید رقم درست را بنویسد:
Thirteen یا Thirty
Fifteen یا Fifty
هر پاسخ صحیح: ۱ نمره.

بخش پانزدهم: پاسخ‌نامه تمرین‌های نوشتاری
تمرین ۱:
۱. Twenty
۲. Thirty
۳. Forty
۴. Fifty
۵. Sixty
۶. Seventy
۷. Eighty
۸. Ninety
۹. One hundred
تمرین ۲:
۱. ۲۰
۲. ۳۰
۳. ۴۰
۴. ۵۰
۵. ۶۰
۶. ۷۰
۷. ۸۰
۸. ۹۰
۹. ۱۰۰
تمرین ۳:
۱. Twenty-one
۲. Thirty-five
۳. Fifty-two
۴. Forty-eight
۵. Sixty-four
۶. Seventy-three
۷. Eighty-six
۸. Ninety-nine
تمرین ۴:
۱. ۲۱
۲. ۳۵
۳. ۵۲
۴. ۴۸
۵. ۶۴
۶. ۷۳
۷. ۸۶
۸. ۹۹
تمرین ۵:
۱. Forty
۲. Sixty
۳. Eighty
۴. Ninety
۵. Thirty
۶. Sixty
۷. Fifty
۸. Ninety
تمرین ۶:
۱. الف
۲. ب
۳. الف
۴. ب
۵. الف

بخش شانزدهم: پاسخ‌نامه آزمون کتبی – Answer Key
بخش اول:
۱. ب) Thirty
۲. ج) Forty
۳. ب) Sixty
۴. الف) Eighty
۵. ج) One hundred
بخش دوم:
۶. الف) Twenty-one
۷. ب) Thirty-five
۸. ج) Fifty-two
۹. ب) Sixty-four
۱۰. الف) Eighty-six
بخش سوم:
۱۱. ب) ۴۰
۱۲. ج) ۷۰
۱۳. د) ۹۹
۱۴. ب) ۳۵
۱۵. ج) ۵۲
بخش چهارم:
۱۶. Forty
۱۷. Sixty
۱۸. Eighty
۱۹. Ninety
۲۰. Thirty
بخش پنجم:
۲۱. ب) Thirteen
۲۲. ج) Forty
۲۳. ب) Fifteen
۲۴. ج) Seventy
۲۵. ب) Nineteen
بخش ششم:
۲۶. Twenty-eight
۲۷. Forty-five
۲۸. Fifty-seven
۲۹. Seventy-nine
۳۰. One hundred

بخش هفدهم: پاسخ‌نامه آزمون شفاهی
بخش اول:
۱. Thirty
۲. Fifty
۳. Eighty
بخش دوم:
۱. Thirty-five
۲. Fifty-two
بخش سوم:
۱. ۴۸
۲. ۷۳
۳. ۹۹
بخش چهارم:
۱. ۱۳ یا ۳۰، مطابق عددی که مدرس تلفظ کرده است.
۲. ۱۵ یا ۵۰، مطابق عددی که مدرس تلفظ کرده است.

بخش هجدهم: توضیح پاسخ‌ها – Answer Explanations
سؤال‌های ۱ تا ۵ توانایی شناخت اعداد دهگان و عدد ۱۰۰ را می‌سنجند.
سؤال‌های ۶ تا ۱۰ توانایی ساخت و تشخیص اعداد ترکیبی را ارزیابی می‌کنند.
سؤال‌های ۱۱ تا ۱۵ ارتباط میان شکل نوشتاری و رقم را بررسی می‌کنند.
سؤال‌های ۱۶ تا ۲۰ توانایی تشخیص ترتیب اعداد دهگان را می‌سنجند.
سؤال‌های ۲۱ تا ۲۵ توانایی تمایز میان اعداد -teen و -ty را بررسی می‌کنند.
سؤال‌های ۲۶ تا ۳۰ توانایی نوشتن اعداد ترکیبی و عدد ۱۰۰ را ارزیابی می‌کنند.
نکته: در سؤال‌های شفاهی، پاسخ صحیح بر اساس عددی تعیین می‌شود که مدرس واقعاً تلفظ کرده است.

بخش نوزدهم: معیار ارزیابی – Assessment Criteria
آزمون کتبی:
۲۷ تا ۳۰: عالی؛ تسلط مناسب بر اعداد ۲۰ تا ۱۰۰.
۲۳ تا ۲۶: خوب؛ شناخت مناسب با اشتباهات جزئی.
۱۸ تا ۲۲: قابل قبول؛ یادگیری اولیه و نیازمند تمرین.
۰ تا ۱۷: نیازمند تمرین؛ نیاز به مرور مجدد.
آزمون شفاهی:
۹ تا ۱۰: تلفظ و تشخیص بسیار خوب.
۷ تا ۸: عملکرد خوب.
۵ تا ۶: عملکرد متوسط.
۰ تا ۴: نیازمند تمرین بیشتر.
شرایط پیشنهادی قبولی:
حداقل ۲۳ از ۳۰ در آزمون کتبی.
حداقل ۷ از ۱۰ در آزمون شفاهی.

بخش بیستم: یادداشت آموزشی برای مدرس – Teacher Notes
۱. ابتدا اعداد دهگان را به زبان‌آموز آموزش دهید.
۲. پیش از آموزش اعداد ترکیبی، مطمئن شوید زبان‌آموز اعداد ۱ تا ۹ را می‌شناسد.
۳. در آموزش اعداد ترکیبی، ابتدا از اعداد ساده مانند Twenty-one و Thirty-five استفاده کنید.
۴. تفاوت Forty و Fourty را به‌صورت نوشتاری توضیح دهید و شکل صحیح Forty را تمرین کنید.
۵. تفاوت اعداد -teen و -ty را با تمرین شنیداری آموزش دهید.
۶. در تمرین شنیداری، اعداد مشابه را با فاصله و وضوح مناسب تلفظ کنید.
۷. برای تمرین نوشتن، از زبان‌آموز بخواهید اعداد را بدون مشاهده نمونه بنویسد.
۸. از کارت‌های عدد برای افزایش سرعت تشخیص استفاده کنید.
۹. در پایان درس، اعداد ۱ تا ۱۰۰ را به‌صورت مرحله‌ای مرور کنید؛ اما انتظار نداشته باشید زبان‌آموز همه اعداد بین ۲۰ تا ۱۰۰ را بدون تمرین قبلی حفظ کرده باشد.
۱۰. پیش از ورود به درس بعدی، تسلط زبان‌آموز بر اعداد اصلی و ترکیبی این درس را بررسی کنید.

بخش بیست‌ویکم: یادداشت کیفیت آزمون – Test Quality Notes
روایی (Validity):
آزمون بر اساس اهداف آموزشی درس طراحی شده و شناخت اعداد دهگان، ساخت اعداد ترکیبی، تشخیص شنیداری، تلفظ و نوشتن اعداد را ارزیابی می‌کند.
پایایی (Reliability):
برای افزایش پایایی، دستورالعمل‌ها و شرایط اجرای آزمون باید برای همه زبان‌آموزان یکسان باشد. در بخش شنیداری، مدرس باید اعداد را با وضوح و سرعت تقریباً یکسان بیان کند.
عملی بودن (Practicality):
آزمون با کاغذ، مداد و کارت‌های عدد قابل اجراست و به تجهیزات تخصصی نیاز ندارد.
تحلیل سؤال‌ها:
Item Facility (IF): شاخص دشواری یا سهولت سؤال.
Item Discrimination (ID): شاخص قدرت تمایز سؤال.
Distractor Analysis: تحلیل عملکرد گزینه‌های انحرافی.
مقادیر این شاخص‌ها باید بر اساس پاسخ‌های واقعی زبان‌آموزان محاسبه شوند و پیش از اجرای آزمون قابل گزارش نیستند.

پایان درس ۰۴
عنوان درس بعدی:
درس ۰۶ – Greetings
سلام و احوالپرسی`,
    [
      "Twenty — توِنتی — /ˈtwen.ti/",
      "Thirty — ثِرتی — /ˈθɜːr.ti/",
      "Forty — فورتی — /ˈfɔːr.ti/",
      "Fifty — فیفتی — /ˈfɪf.ti/",
      "Sixty — سیکستی — /ˈsɪk.sti/",
      "Seventy — سِوِنتی — /ˈsev.ən.ti/",
      "Eighty — اِیتی — /ˈeɪ.ti/",
      "Ninety — ناینتی — /ˈnaɪn.ti/",
      "One hundred — وان هاندرد — /ˌwʌn ˈhʌn.drəd/",
      "Twenty-one — بیست و یک",
      "Thirty-five — سی و پنج",
      "Fifty-two — پنجاه و دو",
      "How many? — چند تا؟",
    ],
    [
      v("twenty", "بیست", "Twenty books.", "twenty books"),
      v("thirty", "سی", "Thirty apples.", "thirty apples"),
      v("forty", "چهل", "Forty chairs.", "forty chairs"),
      v("fifty", "پنجاه", "Fifty books.", "fifty books"),
      v("sixty", "شصت", "Sixty pencils.", "sixty pencils"),
      v("seventy", "هفتاد", "Seventy students.", "seventy students"),
      v("eighty", "هشتاد", "Eighty apples.", "eighty apples"),
      v("ninety", "نود", "Ninety books.", "ninety books"),
      v("one hundred", "صد", "One hundred students.", "one hundred students"),
      v("twenty-one", "بیست و یک", "Twenty-one books.", "twenty-one books"),
      v("thirty-five", "سی و پنج", "Thirty-five pencils.", "thirty-five pencils"),
      v("fifty-two", "پنجاه و دو", "Fifty-two students.", "fifty-two students"),
      v("how many", "چند تا؟", "How many books?", "how many books"),
    ],
    choice(
      "عدد ۳۵ به انگلیسی کدام است؟",
      ["Fifty-three", "Thirty-five", "Thirty-four", "Forty-five"],
      "Thirty-five",
      "ابتدا دهگان Thirty و سپس یکان Five می‌آید و میان آن‌ها خط تیره قرار می‌گیرد.",
    ),
    "اعداد دهگان را از ۲۰ تا ۱۰۰ ده‌تا ده‌تا بشمار. سپس اعداد ۲۱، ۳۵، ۵۲، ۶۴، ۷۳، ۸۶ و ۹۹ را با حروف انگلیسی بنویس و با صدای بلند بخوان.",
  ],
[
    "numbers-1-19",
    "اعداد ۱ تا ۱۹",
    "🔢",
    "listening",
    `LEVEL A1 – BEGINNER\nLESSON 03: NUMBERS 1–19\nدرس سوم: اعداد ۱ تا ۱۹\n\nسطح: A1 – مبتدی مطلق\nبخش: Basic English Foundations\n\nبخش اول: اهداف آموزشی – Learning Objectives\nدر پایان این درس، زبان‌آموز می‌تواند:\n۱. اعداد ۱ تا ۱۹ را به انگلیسی بشناسد.\n۲. شکل نوشتاری اعداد را تشخیص دهد.\n۳. اعداد ۱ تا ۱۹ را به انگلیسی تلفظ کند.\n۴. از ۱ تا ۱۹ به انگلیسی بشمارد.\n۵. اعداد گفته‌شده را تشخیص دهد.\n۶. تعداد اشیای ساده را با عدد مناسب بیان کند.\n۷. شکل نوشتاری اعداد را بدون نگاه کردن به نمونه بنویسد.\n\nبخش دوم: معرفی اعداد انگلیسی – Introduction to Numbers\nدر زبان انگلیسی، برای بیان تعداد چیزها از اعداد استفاده می‌کنیم. در این درس با نوزده عدد اول آشنا می‌شویم.\n1 — one — وان — /wʌn/\n2 — two — تو — /tuː/\n3 — three — ثری — /θriː/\n4 — four — فور — /fɔːr/\n5 — five — فایو — /faɪv/\n6 — six — سیکس — /sɪks/\n7 — seven — سِوِن — /ˈsev.ən/\n8 — eight — اِیت — /eɪt/\n9 — nine — ناین — /naɪn/\n10 — ten — تِن — /ten/\nنکته: تلفظ فارسی فقط برای نزدیک شدن به صدای انگلیسی است. برای تلفظ دقیق‌تر به آوانگاری IPA توجه کنید.\n\nبخش سوم: بانک واژگان – Vocabulary Bank\nONE\nIPA: /wʌn/\nمعنی: یک\nOne book.\nیک کتاب.\nI have one pen.\nمن یک خودکار دارم.\nOne apple is red.\nیک سیب قرمز است.\n\nTWO\nIPA: /tuː/\nمعنی: دو\nTwo books.\nدو کتاب.\nI have two pens.\nمن دو خودکار دارم.\nTwo cats are here.\nدو گربه اینجا هستند.\n\nTHREE\nIPA: /θriː/\nمعنی: سه\nThree apples.\nسه سیب.\nI have three books.\nمن سه کتاب دارم.\nThree students are here.\nسه دانش‌آموز اینجا هستند.\n\nFOUR\nIPA: /fɔːr/\nمعنی: چهار\nFour chairs.\nچهار صندلی.\nI have four pens.\nمن چهار خودکار دارم.\nFour birds are in the tree.\nچهار پرنده روی درخت هستند.\n\nFIVE\nIPA: /faɪv/\nمعنی: پنج\nFive books.\nپنج کتاب.\nI have five apples.\nمن پنج سیب دارم.\nFive students are here.\nپنج دانش‌آموز اینجا هستند.\n\nSIX\nIPA: /sɪks/\nمعنی: شش\nSix eggs.\nشش تخم‌مرغ.\nI have six pencils.\nمن شش مداد دارم.\nSix cats are outside.\nشش گربه بیرون هستند.\n\nSEVEN\nIPA: /ˈsev.ən/\nمعنی: هفت\nSeven days.\nهفت روز.\nI have seven books.\nمن هفت کتاب دارم.\nSeven birds are in the garden.\nهفت پرنده در باغ هستند.\n\nEIGHT\nIPA: /eɪt/\nمعنی: هشت\nEight chairs.\nهشت صندلی.\nI have eight pencils.\nمن هشت مداد دارم.\nEight apples are on the table.\nهشت سیب روی میز هستند.\n\nNINE\nIPA: /naɪn/\nمعنی: نه\nNine books.\nنه کتاب.\nI have nine pens.\nمن نه خودکار دارم.\nNine students are here.\nنه دانش‌آموز اینجا هستند.\n\nTEN\nIPA: /ten/\nمعنی: ده\nTen fingers.\nده انگشت.\nI have ten books.\nمن ده کتاب دارم.\nTen apples are in the bag.\nده سیب در کیف هستند.\n\nبخش چهارم: نکات تلفظ – Pronunciation Focus\nتفاوت THREE و TREE\nTHREE\n/θriː/\nTREE\n/triː/\nدر THREE صدای /θ/ وجود دارد. برای تولید این صدا، نوک زبان را کمی بین دندان‌ها قرار دهید و هوا را بیرون بدهید. در TREE صدای /t/ وجود دارد و زبان پشت دندان‌های بالایی قرار می‌گیرد.\nتمرین تلفظ:\nthree\nthree books\nthree pens\nthree apples\n\nتفاوت TWO و TEN\nTWO\n/tuː/\nTEN\n/ten/\nدر TWO صدای کشیده /uː/ شنیده می‌شود؛ اما در TEN صدای /e/ کوتاه است.\nتمرین تلفظ:\ntwo\nten\ntwo books\nten books\n\nتفاوت FIVE و NINE\nFIVE\n/faɪv/\nNINE\n/naɪn/\nهر دو دارای صدای /aɪ/ هستند.\nتمرین تلفظ:\nfive\nnine\nfive pens\nnine pens\n\nبخش پنجم: ترتیب اعداد – Number Sequence\nترتیب عددها:\n1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10\nOne → Two → Three → Four → Five → Six → Seven → Eight → Nine → Ten\nتمرین شمارش رو به جلو: از ۱ تا ۱۹ با صدای بلند بشمارید.\nتمرین شمارش معکوس:\nTen → Nine → Eight → Seven → Six → Five → Four → Three → Two → One\nتمرین عدد جاافتاده:\nOne, Two, ___, Four\nTwo, Three, ___, Five\nFour, Five, ___, Seven\nSix, Seven, ___, Nine\nSeven, Eight, ___, Ten\n\nبخش ششم: اعداد و تعداد اشیا – Numbers and Objects\nOne book\nیک کتاب\nTwo books\nدو کتاب\nThree pens\nسه خودکار\nFour chairs\nچهار صندلی\nFive apples\nپنج سیب\nSix eggs\nشش تخم‌مرغ\nSeven bags\nهفت کیف\nEight pencils\nهشت مداد\nNine students\nنه دانش‌آموز\nTen fingers\nده انگشت\nنکته گرامری مقدماتی: بیشتر اسم‌های قابل‌شمارش وقتی تعدادشان بیشتر از یک باشد، با s جمع بسته می‌شوند.\nOne book\nیک کتاب\nTwo books\nدو کتاب\nOne pen\nیک خودکار\nThree pens\nسه خودکار\nدر این درس فقط با شکل ساده این تفاوت آشنا می‌شویم. آموزش کامل اسم‌های مفرد و جمع در درس‌های بعدی ارائه خواهد شد.\n\nبخش هفتم: عبارت‌های ساده با اعداد – Simple Number Expressions\nOne apple.\nیک سیب.\nTwo books.\nدو کتاب.\nThree pens.\nسه خودکار.\nFour chairs.\nچهار صندلی.\nFive students.\nپنج دانش‌آموز.\nSix eggs.\nشش تخم‌مرغ.\nSeven days.\nهفت روز.\nEight pencils.\nهشت مداد.\nNine cats.\nنه گربه.\nTen fingers.\nده انگشت.\nپرسش و پاسخ بسیار ساده:\nHow many?\nچند تا؟\nHow many books?\nچند کتاب؟\nTwo books.\nدو کتاب.\nHow many apples?\nچند سیب؟\nFive apples.\nپنج سیب.\nاین عبارت‌ها برای آشنایی اولیه هستند. آموزش کامل سؤال‌سازی با How many در درس‌های بعدی ارائه می‌شود.\n\nبخش هشتم: تمرین‌های کلاسی – Classroom Activities\nتمرین اول: تکرار اعداد. مدرس هر عدد را می‌خواند و زبان‌آموز آن را سه بار تکرار می‌کند. نمونه:\nTeacher: One\nمدرس: یک\nStudent: One, One, One\nزبان‌آموز: وان، وان، وان\nاین فعالیت برای تمام اعداد ۱ تا ۱۹ انجام شود.\nتمرین دوم: شمارش با انگشتان. یک انگشت: One؛ دو انگشت: Two؛ سه انگشت: Three؛ چهار انگشت: Four؛ پنج انگشت: Five؛ شش انگشت: Six؛ هفت انگشت: Seven؛ هشت انگشت: Eight؛ نه انگشت: Nine؛ ده انگشت: Ten.\nتمرین سوم: شمارش اشیای واقعی. مدرس تعدادی مداد، کتاب یا خودکار روی میز قرار می‌دهد و زبان‌آموز تعداد آن‌ها را به انگلیسی می‌گوید. نمونه:\nOne\nیک\nThree\nسه\nFive\nپنج\nتمرین چهارم: تشخیص عدد شنیده‌شده. مدرس یکی از اعداد ۱ تا ۱۹ را می‌گوید و زبان‌آموز رقم درست را روی کاغذ نشان می‌دهد.\nتمرین پنجم: نوشتن از روی شنیده‌ها. مدرس یک عدد را تلفظ می‌کند و زبان‌آموز شکل نوشتاری آن را می‌نویسد. نمونه:\nFive\nزبان‌آموز می‌نویسد: Five\n\nبخش نهم: تمرین‌های نوشتاری – Written Practice\nتمرین ۱: وصل کردن عدد به کلمه. ستون‌ها را به هم وصل کنید:\n۱ — Five\n۲ — One\n۳ — Seven\n۴ — Three\n۵ — Nine\n۶ — Two\n۷ — Ten\n۸ — Four\n۹ — Six\n۱۰ — Eight\nتمرین ۲: عددها را با حروف انگلیسی بنویسید:\n1 = ________\n2 = ________\n3 = ________\n4 = ________\n5 = ________\n6 = ________\n7 = ________\n8 = ________\n9 = ________\n10 = ________\nتمرین ۳: رقم مناسب را بنویسید:\nOne = ____\nThree = ____\nFive = ____\nSeven = ____\nNine = ____\nTwo = ____\nFour = ____\nSix = ____\nEight = ____\nTen = ____\nتمرین ۴: ترتیب اعداد را کامل کنید:\nOne, Two, ______\nThree, Four, ______\nFive, ______, Seven\nSix, Seven, ______\nEight, ______, Ten\nتمرین ۵: شمارش اشیا. تعداد شکل‌ها را بشمارید و عدد انگلیسی مناسب را بنویسید:\n🍎\n🍎 🍎\n🍎 🍎 🍎\n🍎 🍎 🍎 🍎\n🍎 🍎 🍎 🍎 🍎\n✏️ ✏️ ✏️ ✏️ ✏️ ✏️\n⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐\n⚽ ⚽ ⚽ ⚽ ⚽ ⚽ ⚽ ⚽\n📚 📚 📚 📚 📚 📚 📚 📚 📚\n🍌 🍌 🍌 🍌 🍌 🍌 🍌 🍌 🍌 🍌\n\nبخش دهم: آزمون کتبی – Written Test\nتعداد سؤال‌ها: ۳۰؛ نمره کل: ۳۰؛ زمان پیشنهادی: ۲۰ دقیقه. تمام دستورالعمل‌ها فارسی هستند.\nبخش اول: تشخیص عدد، سؤال‌های ۱ تا ۵. گزینه درست را انتخاب کنید.\n۱. عدد ۱ کدام است؟ الف) Two؛ ب) One؛ ج) Five؛ د) Ten\n۲. عدد ۴ کدام است؟ الف) Four؛ ب) Five؛ ج) Three؛ د) Nine\n۳. عدد ۷ کدام است؟ الف) Six؛ ب) Eight؛ ج) Seven؛ د) Ten\n۴. عدد ۹ کدام است؟ الف) Five؛ ب) Four؛ ج) Eight؛ د) Nine\n۵. عدد ۱۰ کدام است؟ الف) Two؛ ب) Ten؛ ج) Three؛ د) Seven\nبخش دوم: تشخیص رقم، سؤال‌های ۶ تا ۱۰. رقم درست را انتخاب کنید.\n۶. One: الف) ۲؛ ب) ۳؛ ج) ۱؛ د) ۵\n۷. Three: الف) ۳؛ ب) ۴؛ ج) ۶؛ د) ۸\n۸. Six: الف) ۵؛ ب) ۶؛ ج) ۷؛ د) ۹\n۹. Eight: الف) ۴؛ ب) ۶؛ ج) ۷؛ د) ۸\n۱۰. Ten: الف) ۹؛ ب) ۵؛ ج) ۱۰؛ د) ۲\nبخش سوم: ترتیب اعداد، سؤال‌های ۱۱ تا ۱۵. گزینه درست را انتخاب کنید.\n۱۱. One, Two, ____: الف) Four؛ ب) Three؛ ج) Five؛ د) Six\n۱۲. Three, Four, ____: الف) Six؛ ب) Seven؛ ج) Five؛ د) Two\n۱۳. Five, Six, ____: الف) Seven؛ ب) Eight؛ ج) Four؛ د) Ten\n۱۴. Seven, Eight, ____: الف) Six؛ ب) Ten؛ ج) Five؛ د) Nine\n۱۵. Eight, Nine, ____: الف) Seven؛ ب) Ten؛ ج) Six؛ د) Four\nبخش چهارم: عدد جاافتاده، سؤال‌های ۱۶ تا ۲۰. عدد انگلیسی مناسب را بنویسید.\n۱۶. One, Two, __________\n۱۷. Four, __________, Six\n۱۸. Six, Seven, __________\n۱۹. Seven, Eight, __________\n۲۰. Nine, __________\nبخش پنجم: تطبیق عدد و کلمه، سؤال‌های ۲۱ تا ۲۵. هر کلمه را به رقم مناسب وصل کنید.\n۲۱. Five؛ ۲۲. Two؛ ۲۳. Nine؛ ۲۴. One؛ ۲۵. Seven\nگزینه‌ها: الف) ۹؛ ب) ۵؛ ج) ۱؛ د) ۷؛ هـ) ۲\nبخش ششم: شمارش اشیا، سؤال‌های ۲۶ تا ۳۰. تعداد شکل‌ها را بشمارید و گزینه درست را انتخاب کنید.\n۲۶. 🍎 🍎 🍎 — الف) Two؛ ب) Three؛ ج) Four؛ د) Five\n۲۷. ⭐ ⭐ ⭐ ⭐ ⭐ — الف) Five؛ ب) Six؛ ج) Seven؛ د) Eight\n۲۸. ⚽ ⚽ — الف) One؛ ب) Three؛ ج) Two؛ د) Four\n۲۹. 🍌 🍌 🍌 🍌 🍌 🍌 🍌 — الف) Five؛ ب) Six؛ ج) Seven؛ د) Nine\n۳۰. 📚 📚 📚 📚 📚 📚 📚 📚 📚 📚 — الف) Eight؛ ب) Nine؛ ج) Seven؛ د) Ten\n\nبخش یازدهم: آزمون شفاهی – Speaking and Listening Test\nنمره کل: ۱۰؛ زمان پیشنهادی: ۵ تا ۷ دقیقه. آزمون توسط مدرس اجرا می‌شود و زبان‌آموز نیازی به خواندن متن انگلیسی ندارد.\nبخش اول: تلفظ اعداد، ۳ نمره. زبان‌آموز این اعداد را تلفظ کند:\n2\n5\n8\nتلفظ صحیح هر عدد: ۱ نمره؛ تلفظ قابل‌فهم با اشتباه جزئی: ۰٫۵؛ تلفظ نادرست یا بدون پاسخ: صفر.\nبخش دوم: شمارش، ۲ نمره. از ۱ تا ۵ و سپس از ۶ تا ۱۰ بشمارد. هر شمارش صحیح: ۱ نمره.\nبخش سوم: تشخیص عدد شنیده‌شده، ۳ نمره. مدرس می‌گوید و زبان‌آموز رقم را می‌نویسد:\nFour\nNine\nOne\nهر پاسخ صحیح: ۱ نمره.\nبخش چهارم: شمارش اشیای واقعی، ۲ نمره. مدرس دو گروه شیء مانند سه مداد و پنج کتاب نشان می‌دهد. زبان‌آموز تعداد هر گروه را به انگلیسی بیان می‌کند. هر پاسخ صحیح: ۱ نمره.\n\nبخش دوازدهم: پاسخ‌نامه آزمون کتبی – Answer Key\nسؤال‌های ۱ تا ۵: ۱) ب؛ ۲) الف؛ ۳) ج؛ ۴) د؛ ۵) ب.\nسؤال‌های ۶ تا ۱۰: ۶) ج؛ ۷) الف؛ ۸) ب؛ ۹) د؛ ۱۰) ج.\nسؤال‌های ۱۱ تا ۱۵: ۱۱) ب؛ ۱۲) ج؛ ۱۳) الف؛ ۱۴) د؛ ۱۵) ب.\nسؤال‌های ۱۶ تا ۲۰:\n۱۶. Three\n۱۷. Five\n۱۸. Eight\n۱۹. Nine\n۲۰. Ten\nسؤال‌های ۲۱ تا ۲۵: ۲۱) ب؛ ۲۲) هـ؛ ۲۳) الف؛ ۲۴) ج؛ ۲۵) د.\nسؤال‌های ۲۶ تا ۳۰: ۲۶) ب؛ ۲۷) الف؛ ۲۸) ج؛ ۲۹) ج؛ ۳۰) د.\n\nبخش سیزدهم: توضیح پاسخ‌ها – Answer Explanations\nسؤال‌های ۱ تا ۵ توانایی تشخیص شکل نوشتاری اعداد را می‌سنجند. سؤال‌های ۶ تا ۱۰ توانایی ارتباط دادن کلمه انگلیسی به رقم را ارزیابی می‌کنند. سؤال‌های ۱۱ تا ۱۵ ترتیب متوالی اعداد را می‌سنجند. سؤال‌های ۱۶ تا ۲۰ توانایی تشخیص عدد جاافتاده را بررسی می‌کنند. سؤال‌های ۲۱ تا ۲۵ توانایی تطبیق کلمه و رقم را ارزیابی می‌کنند. سؤال‌های ۲۶ تا ۳۰ توانایی شمارش اشیا و انتخاب عدد مناسب را می‌سنجند. پاسخ‌های بخش شفاهی باید بر اساس اجرای واقعی آزمون و معیارهای اعلام‌شده توسط مدرس نمره‌دهی شوند.\n\nبخش چهاردهم: معیار ارزیابی – Assessment Criteria\nآزمون کتبی:\n۲۷ تا ۳۰: عالی؛ تسلط مناسب بر اعداد ۱ تا ۱۹.\n۲۳ تا ۲۶: خوب؛ شناخت مناسب با چند اشتباه جزئی.\n۱۸ تا ۲۲: قابل قبول؛ یادگیری اولیه و نیازمند تمرین بیشتر.\n۰ تا ۱۷: نیازمند تمرین؛ نیاز به مرور و آموزش مجدد.\nآزمون شفاهی:\n۹ تا ۱۰: تلفظ و تشخیص بسیار خوب.\n۷ تا ۸: عملکرد خوب با اشتباهات محدود.\n۵ تا ۶: عملکرد متوسط و نیازمند تمرین.\n۰ تا ۴: نیازمند مرور کامل درس.\nشرایط پیشنهادی قبولی: حداقل ۲۳ از ۳۰ در آزمون کتبی و حداقل ۷ از ۱۰ در آزمون شفاهی. برای اطمینان از یادگیری، زبان‌آموز باید بتواند اعداد را هم به ترتیب و هم به‌صورت تصادفی تشخیص دهد.\n\nبخش پانزدهم: نکات آموزشی برای مدرس – Teacher Notes\n۱. در شروع درس، از زبان‌آموز انتظار خواندن مستقل کلمات انگلیسی نداشته باشید.\n۲. ابتدا هر عدد را تلفظ کنید و از زبان‌آموز بخواهید تکرار کند.\n۳. از انگشتان دست و اشیای واقعی برای آموزش تعداد استفاده کنید.\n۴. ابتدا ترتیب ۱ تا ۱۰ و سپس تشخیص تصادفی آن‌ها را تمرین کنید.\n۵. تفاوت تلفظ THREE و TWO را با دقت آموزش دهید.\n۶. از زبان‌آموز بخواهید اعداد را بدون مشاهده نمونه بنویسد.\n۷. در آزمون شفاهی، اعداد را با سرعت طبیعی اما واضح بیان کنید.\n۸. برای ارزیابی تشخیص شنیداری، از اشاره یا حرکت دست به‌عنوان راهنمای پاسخ استفاده نکنید.\n۹. اگر زبان‌آموز در تشخیص عددی مشکل دارد، تمرین‌های تصویری و شمارش اشیای واقعی را تکرار کنید.\n۱۰. پیش از ورود به درس بعدی، مطمئن شوید زبان‌آموز می‌تواند هر نوزده عدد را به‌صورت تصادفی تشخیص دهد.\n\nبخش شانزدهم: یادداشت اعتبارسنجی آزمون – Test Quality Notes\nاین آزمون بر اساس اهداف آموزشی همین درس طراحی شده است.\nروایی (Validity): سؤال‌ها مستقیماً توانایی‌های هدف درس، یعنی شناخت، شمارش، تشخیص و نوشتن اعداد ۱ تا ۱۹ را ارزیابی می‌کنند.\nپایایی (Reliability): برای افزایش پایایی، دستورالعمل‌ها، شیوه اجرای آزمون شفاهی و معیارهای نمره‌دهی باید برای تمام زبان‌آموزان یکسان باشد.\nعملی بودن (Practicality): آزمون با کاغذ، مداد، کارت عدد و اشیای ساده قابل اجراست و به تجهیزات تخصصی نیاز ندارد.\nتحلیل سؤال‌ها: شاخص‌های Item Facility (IF)، Item Discrimination (ID) و Distractor Analysis پس از اجرای واقعی آزمون و جمع‌آوری پاسخ زبان‌آموزان قابل محاسبه‌اند. تا پیش از اجرای واقعی آزمون، هیچ مقدار آماری برای این شاخص‌ها گزارش نمی‌شود.\n\nبخش هفدهم: اعداد ۱۱ تا ۱۹ – Numbers 11–19\n۱۱ — eleven — اِلِوِن — /ɪˈlev.ən/\n۱۲ — twelve — توِلو — /twelv/\n۱۳ — thirteen — ثِرتین — /ˌθɜːrˈtiːn/\n۱۴ — fourteen — فورتین — /ˌfɔːrˈtiːn/\n۱۵ — fifteen — فیفتین — /ˌfɪfˈtiːn/\n۱۶ — sixteen — سیکستین — /ˌsɪkˈstiːn/\n۱۷ — seventeen — سِوِنتین — /ˌsev.ənˈtiːn/\n۱۸ — eighteen — اِیتین — /ˌeɪˈtiːn/\n۱۹ — nineteen — ناینتین — /ˌnaɪnˈtiːn/\n\nنکته تلفظی: در اعداد ۱۳ تا ۱۹، بخش پایانی teen معمولاً کشیده و دارای تکیه است. این الگو را با اعداد دهگان مانند thirty و forty مقایسه کنید.\nنمونه‌ها:\nEleven books.\nیازده کتاب.\nTwelve pencils.\nدوازده مداد.\nThirteen students.\nسیزده دانش‌آموز.\nFourteen apples.\nچهارده سیب.\nFifteen chairs.\nپانزده صندلی.\nSixteen pens.\nشانزده خودکار.\nSeventeen books.\nهفده کتاب.\nEighteen students.\nهجده دانش‌آموز.\nNineteen cards.\nنوزده کارت.\n\nتمرین شمارش: از ۱ تا ۱۹ به ترتیب بشمارید؛ سپس از ۱۹ تا ۱ به عقب بشمارید.\nتمرین تشخیص: مدرس یکی از اعداد ۱۱ تا ۱۹ را می‌خواند و زبان‌آموز رقم آن را می‌نویسد.\nتمرین نوشتاری: اعداد ۱۱ تا ۱۹ را با حروف انگلیسی بنویسید و سپس شکل نوشتاری آن‌ها را با رقم مناسب وصل کنید.\n\nپایان درس ۰۳\nعنوان درس بعدی: درس ۰۴ – Numbers 20–100\nاعداد ۲۰ تا ۱۰۰`,
    [
      "One — وان — /wʌn/",
      "Two — تو — /tuː/",
      "Three — ثری — /θriː/",
      "Four — فور — /fɔːr/",
      "Five — فایو — /faɪv/",
      "Six — سیکس — /sɪks/",
      "Seven — سِوِن — /ˈsev.ən/",
      "Eight — اِیت — /eɪt/",
      "Nine — ناین — /naɪn/",
      "Ten — تِن — /ten/",
      "Eleven — اِلِوِن — /ɪˈlev.ən/",
      "Twelve — توِلو — /twelv/",
      "Thirteen — ثِرتین — /ˌθɜːrˈtiːn/",
      "Fourteen — فورتین — /ˌfɔːrˈtiːn/",
      "Fifteen — فیفتین — /ˌfɪfˈtiːn/",
      "Sixteen — سیکستین — /ˌsɪkˈstiːn/",
      "Seventeen — سِوِنتین — /ˌsev.ənˈtiːn/",
      "Eighteen — اِیتین — /ˌeɪˈtiːn/",
      "Nineteen — ناینتین — /ˌnaɪnˈtiːn/",
      "How many? — چند تا؟",
      "How many books? — چند کتاب؟",
    ],
    [
      v("one", "یک", "One book.", "one book"),
      v("two", "دو", "Two books.", "two books"),
      v("three", "سه", "Three apples.", "three apples"),
      v("four", "چهار", "Four chairs.", "four chairs"),
      v("five", "پنج", "Five books.", "five books"),
      v("six", "شش", "Six eggs.", "six eggs"),
      v("seven", "هفت", "Seven days.", "seven days"),
      v("eight", "هشت", "Eight pencils.", "eight pencils"),
      v("nine", "نه", "Nine books.", "nine books"),
      v("ten", "ده", "Ten fingers.", "ten fingers"),
      v("eleven", "یازده", "Eleven books.", "eleven books"),
      v("twelve", "دوازده", "Twelve pencils.", "twelve pencils"),
      v("thirteen", "سیزده", "Thirteen students.", "thirteen students"),
      v("fourteen", "چهارده", "Fourteen apples.", "fourteen apples"),
      v("fifteen", "پانزده", "Fifteen chairs.", "fifteen chairs"),
      v("sixteen", "شانزده", "Sixteen pens.", "sixteen pens"),
      v("seventeen", "هفده", "Seventeen books.", "seventeen books"),
      v("eighteen", "هجده", "Eighteen students.", "eighteen students"),
      v("nineteen", "نوزده", "Nineteen cards.", "nineteen cards"),
      v("how many", "چند تا؟", "How many books?", "how many books"),
    ],
    choice(
      "عدد انگلیسی Three کدام رقم را نشان می‌دهد؟",
      ["2", "3", "5", "8"],
      "3",
      "Three به معنی سه است و با رقم 3 نشان داده می‌شود.",
    ),
    "اعداد One تا Nineteen را یک بار به ترتیب و یک بار به‌صورت تصادفی با صدای بلند بگو. سپس پنج گروه شیء را بشمار و تعداد هر گروه را به انگلیسی بیان کن.",
  ],
[
    "greetings",
    "سلام و احوالپرسی",
    "👋",
    "speaking",
    `درس ۰۶ – سلام و احوالپرسی

Greetings – A1

---

بخش اول: معرفی درس

در این درس یاد می‌گیرید چگونه به زبان انگلیسی سلام کنید، حال دیگران را بپرسید، به احوالپرسی پاسخ دهید، با فردی جدید آشنا شوید و هنگام پایان مکالمه خداحافظی کنید.

سطح: A1 – مقدماتی
موضوع: Greetings
مهارت‌های اصلی: Vocabulary, Pronunciation, Listening, Speaking, Reading, Writing
زمان پیشنهادی آموزش: ۶۰ تا ۷۵ دقیقه

اهداف آموزشی

در پایان این درس، زبان‌آموز می‌تواند:

۱. در زمان‌های مختلف روز سلام کند.
۲. از عبارت‌های ساده برای شروع مکالمه استفاده کند.
۳. حال یک نفر را بپرسد.
۴. به سؤال How are you? پاسخ دهد.
۵. هنگام آشنایی با فرد جدید از عبارت مناسب استفاده کند.
۶. مکالمه کوتاهی را با خداحافظی به پایان برساند.
۷. عبارت‌های اصلی سلام و احوالپرسی را در مکالمه تشخیص دهد.
۸. عبارت‌های ساده را با تلفظ قابل فهم بیان کند.

---

بخش دوم: واژگان و عبارت‌های اصلی

۱. Hello

IPA: /həˈləʊ/
نوع: Interjection
معنی: سلام

مثال‌ها:

1. Hello, Sara!
   سلام، سارا!

2. Hello, everyone!
   سلام به همه!

3. Hello, my friend!
   سلام، دوست من!

۲. Hi

IPA: /haɪ/
نوع: Interjection
معنی: سلام

مثال‌ها:

1. Hi, Ali!
   سلام، علی!

2. Hi, Sara!
   سلام، سارا!

3. Hi! How are you?
   سلام! حالت چطور است؟

نکته: Hi معمولاً دوستانه و غیررسمی است. Hello در موقعیت‌های رسمی و غیررسمی قابل استفاده است.

۳. Good morning

IPA: /ɡʊd ˈmɔːnɪŋ/
نوع: Greeting
معنی: صبح بخیر

مثال‌ها:

1. Good morning, teacher!
   صبح بخیر، معلم!

2. Good morning, Ali!
   صبح بخیر، علی!

3. Good morning, everyone!
   صبح بخیر، همه!

۴. Good afternoon

IPA: /ɡʊd ˌɑːftəˈnuːn/
نوع: Greeting
معنی: بعدازظهر بخیر

مثال‌ها:

1. Good afternoon, Sara!
   بعدازظهر بخیر، سارا!

2. Good afternoon, teacher!
   بعدازظهر بخیر، معلم!

3. Good afternoon, everyone!
   بعدازظهر بخیر، همه!

۵. Good evening

IPA: /ɡʊd ˈiːvnɪŋ/
نوع: Greeting
معنی: عصر بخیر / شب بخیر هنگام ملاقات

مثال‌ها:

1. Good evening, sir!
   عصر بخیر، آقا!

2. Good evening, Sara!
   عصر بخیر، سارا!

3. Good evening, everyone!
   عصر بخیر، همه!

نکته: Good evening برای سلام کردن هنگام ملاقات در عصر یا اوایل شب استفاده می‌شود.

۶. Good night

IPA: /ɡʊd ˈnaɪt/
نوع: Expression
معنی: شب بخیر هنگام خداحافظی یا رفتن به خواب

مثال‌ها:

1. Good night, Mom!
   شب بخیر، مامان!

2. Good night, Dad!
   شب بخیر، بابا!

3. Good night! See you tomorrow.
   شب بخیر! فردا می‌بینمت.

نکته مهم: Good night معمولاً برای شروع سلام و احوالپرسی استفاده نمی‌شود؛ بیشتر هنگام خداحافظی در شب یا پیش از خواب به کار می‌رود.

۷. Goodbye

IPA: /ˌɡʊdˈbaɪ/
نوع: Interjection
معنی: خداحافظ

مثال‌ها:

1. Goodbye, Ali!
   خداحافظ، علی!

2. Goodbye, teacher!
   خداحافظ، معلم!

3. Goodbye! Have a nice day.
   خداحافظ! روز خوبی داشته باشی.

۸. Bye

IPA: /baɪ/
نوع: Interjection
معنی: خداحافظ

مثال‌ها:

1. Bye, Sara!
   خداحافظ، سارا!

2. Bye, my friend!
   خداحافظ، دوست من!

3. Bye! See you soon.
   خداحافظ! به‌زودی می‌بینمت.

نکته: Bye شکل کوتاه‌تر و دوستانه‌تر Goodbye است.

۹. See you

IPA: /ˈsiː juː/
نوع: Expression
معنی: می‌بینمت / بعداً می‌بینمت

مثال‌ها:

1. See you, Ali!
   می‌بینمت، علی!

2. See you tomorrow!
   فردا می‌بینمت!

3. See you soon!
   به‌زودی می‌بینمت!

۱۰. How are you?

IPA: /haʊ ɑː juː/
نوع: Question
معنی: حالت چطور است؟ / حالتان چطور است؟

مثال‌ها:

1. Hello, Sara! How are you?
   سلام، سارا! حالت چطور است؟

2. Hi, Ali! How are you?
   سلام، علی! حالت چطور است؟

3. Good morning! How are you?
   صبح بخیر! حالتان چطور است؟

۱۱. I'm fine, thanks.

IPA: /aɪm faɪn θæŋks/
نوع: Expression
معنی: من خوبم، ممنون.

مثال‌ها:

1. I'm fine, thanks.
   من خوبم، ممنون.

2. Hello! I'm fine, thanks.
   سلام! من خوبم، ممنون.

3. I'm fine, thanks. And you?
   من خوبم، ممنون. تو چطور؟

۱۲. Nice to meet you.

IPA: /naɪs tə ˈmiːt juː/
نوع: Expression
معنی: از آشنایی با شما خوشحالم.

مثال‌ها:

1. Hello! Nice to meet you.
   سلام! از آشنایی با شما خوشحالم.

2. Hi, I'm Sara. Nice to meet you.
   سلام، من سارا هستم. از آشنایی با شما خوشحالم.

3. Nice to meet you, Ali.
   از آشنایی با تو خوشحالم، علی.

۱۳. Nice to meet you, too.

IPA: /naɪs tə ˈmiːt juː tuː/
نوع: Expression
معنی: من هم از آشنایی با شما خوشحالم.

مثال‌ها:

1. Nice to meet you, too.
   من هم از آشنایی با شما خوشحالم.

2. Hello, Sara! Nice to meet you, too.
   سلام، سارا! من هم از آشنایی با شما خوشحالم.

3. Nice to meet you, too, Ali.
   من هم از آشنایی با تو خوشحالم، علی.

۱۴. Thanks

IPA: /θæŋks/
نوع: Interjection
معنی: ممنون

مثال‌ها:

1. Thanks!
   ممنون!

2. I'm fine, thanks.
   من خوبم، ممنون.

3. Thanks, my friend.
   ممنون، دوست من.

۱۵. And you?

IPA: /ænd juː/
نوع: Question
معنی: و تو؟ / شما چطور؟

مثال‌ها:

1. I'm fine. And you?
   من خوبم. تو چطور؟

2. I'm great. And you?
   من عالی هستم. تو چطور؟

3. I'm OK. And you?
   من خوبم. تو چطور؟

عبارت‌های تکمیلی این درس

عبارت| معنی فارسی
Thank you.| متشکرم.
Nice to meet you, too.| من هم از آشنایی با شما خوشحالم.
See you soon.| به‌زودی می‌بینمت.
See you tomorrow.| فردا می‌بینمت.
Good night.| شب بخیر هنگام خداحافظی یا خواب

---

بخش سوم: تلفظ و نکات گفتاری

۱. تلفظ واژه‌ها و عبارت‌های مهم

به تلفظ عبارت‌های زیر توجه کنید:

عبارت| تلفظ تقریبی فارسی
Hello| هِلو
Hi| های
Good morning| گود مورنینگ
Good afternoon| گود اَفتِرنون
Good evening| گود ایونینگ
Goodbye| گودبای
Bye| بای
See you| سی یو
How are you?| هاو آر یو؟
I'm fine, thanks.| آیم فاین، ثَنکس
Nice to meet you.| نایس تو میت یو

تلفظ تقریبی فارسی فقط برای کمک اولیه است؛ زبان‌آموز باید به صدای واقعی عبارت‌ها نیز گوش دهد.

۲. تمرین آهنگ جمله

عبارت‌های زیر را با آهنگ طبیعی تکرار کنید:

- Hello!
- Good morning!
- How are you?
- I'm fine, thanks.
- Nice to meet you.
- Goodbye!

در سؤال How are you? آهنگ صدا معمولاً در پایان جمله بالا می‌رود.

۳. تمرین تکرار

مدرس یا فایل صوتی عبارت‌ها را بخواند. زبان‌آموز پس از هر عبارت آن را تکرار کند.

۱. Hello!
۲. Hi!
۳. Good morning!
۴. Good afternoon!
۵. Good evening!
۶. How are you?
۷. I'm fine, thanks.
۸. Nice to meet you.
۹. Goodbye!
۱۰. See you!

---

بخش چهارم: آموزش ساختار مکالمه

۱. شروع مکالمه

برای شروع مکالمه می‌توانیم از این عبارت‌ها استفاده کنیم:

- Hello!
- Hi!
- Good morning!
- Good afternoon!
- Good evening!

مثال:

A: Hello!
B: Hi!

A: Good morning!
B: Good morning!

۲. پرسیدن حال دیگران

برای پرسیدن حال یک نفر از عبارت زیر استفاده می‌کنیم:

How are you?

مثال:

A: Hi, Ali! How are you?
B: I'm fine, thanks.

ترجمه:

A: سلام، علی! حالت چطور است؟
B: خوبم، ممنون.

۳. پرسیدن حال طرف مقابل

پس از پاسخ دادن می‌توانیم بپرسیم:

And you?

مثال:

A: How are you?
B: I'm fine, thanks. And you?
A: I'm fine, too.

ترجمه:

A: حالت چطور است؟
B: خوبم، ممنون. تو چطور؟
A: من هم خوبم.

۴. آشنایی با فرد جدید

هنگام آشنایی با فرد جدید می‌توانیم بگوییم:

Nice to meet you.

طرف مقابل می‌تواند پاسخ دهد:

Nice to meet you, too.

مثال:

A: Hello! I'm Sara.
B: Hi! I'm Ali.
A: Nice to meet you.
B: Nice to meet you, too.

ترجمه:

A: سلام! من سارا هستم.
B: سلام! من علی هستم.
A: از آشنایی با تو خوشحالم.
B: من هم از آشنایی با تو خوشحالم.

۵. پایان مکالمه

برای خداحافظی از عبارت‌های زیر استفاده می‌کنیم:

- Goodbye!
- Bye!
- See you!
- See you soon!
- See you tomorrow!

مثال:

A: Goodbye, Sara!
B: Bye, Ali!

ترجمه:

A: خداحافظ، سارا!
B: خداحافظ، علی!

---

بخش پنجم: مکالمه‌های نمونه

مکالمه ۱ – سلام ساده

A: Hello!
B: Hi!

ترجمه:

A: سلام!
B: سلام!

مکالمه ۲ – احوالپرسی

A: Hi, Sara! How are you?
B: I'm fine, thanks. And you?
A: I'm fine, too.

ترجمه:

A: سلام، سارا! حالت چطور است؟
B: خوبم، ممنون. تو چطور؟
A: من هم خوبم.

مکالمه ۳ – صبح بخیر

A: Good morning, Ali!
B: Good morning!
A: How are you?
B: I'm fine, thanks.

ترجمه:

A: صبح بخیر، علی!
B: صبح بخیر!
A: حالت چطور است؟
B: خوبم، ممنون.

مکالمه ۴ – آشنایی با فرد جدید

A: Hello!
B: Hi!
A: Nice to meet you.
B: Nice to meet you, too.

ترجمه:

A: سلام!
B: سلام!
A: از آشنایی با شما خوشحالم.
B: من هم از آشنایی با شما خوشحالم.

مکالمه ۵ – خداحافظی

A: Goodbye, Sara!
B: Bye, Ali!
A: See you tomorrow!
B: See you!

ترجمه:

A: خداحافظ، سارا!
B: خداحافظ، علی!
A: فردا می‌بینمت!
B: می‌بینمت!

---

بخش ششم: تمرین‌های کلاسی

تمرین ۱ – تکرار عبارت‌ها

عبارت‌های زیر را با صدای بلند تکرار کنید:

۱. Hello!
۲. Good morning!
۳. Good afternoon!
۴. Good evening!
۵. How are you?
۶. I'm fine, thanks.
۷. Nice to meet you.
۸. Goodbye!

تمرین ۲ – انتخاب عبارت مناسب

برای هر موقعیت، عبارت مناسب را انتخاب کنید.

۱. صبح وارد کلاس می‌شوید.

۲. بعدازظهر دوستتان را می‌بینید.

۳. برای اولین بار فردی را ملاقات می‌کنید.

۴. می‌خواهید از دوستتان خداحافظی کنید.

۵. می‌خواهید حال دوستتان را بپرسید.

تمرین ۳ – کامل کردن مکالمه

از عبارت‌های زیر استفاده کنید:

Hello – How are you? – I'm fine, thanks – Goodbye

A: __________!
B: Hi!
A: __________
B: __________
A: Goodbye!

تمرین ۴ – تمرین دونفره

با یکی از هم‌کلاسی‌های خود مکالمه‌ای کوتاه اجرا کنید.

مکالمه باید شامل این موارد باشد:

- سلام کردن
- پرسیدن حال طرف مقابل
- پاسخ دادن
- پرسیدن حال طرف مقابل
- خداحافظی

تمرین ۵ – تشخیص موقعیت

برای هر عبارت، یک موقعیت مناسب بیان کنید:

۱. Good morning
۲. Good evening
۳. Nice to meet you
۴. See you tomorrow
۵. Good night

---

بخش هفتم: آزمون پایان درس

مشخصات آزمون

عنوان: Greetings Achievement Test
سطح: A1
زمان پیشنهادی: ۲۵ تا ۳۰ دقیقه
نمره خام کل: ۳۰

این آزمون یک آزمون پیشرفت تحصیلی است و هدف آن بررسی میزان یادگیری مطالب همین درس است.

مهارت‌ها و نمره‌ها

بخش| نمره
کتبی| ۱۲
شنیداری| ۸
گفتاری| ۱۰
مجموع| ۳۰

دستورالعمل کلی برای زبان‌آموز

سؤال‌ها را به ترتیب انجام دهید. بعضی سؤال‌ها نوشتاری هستند، بعضی را باید گوش دهید و بعضی را باید با صدای بلند پاسخ دهید.

برای سؤال‌های شنیداری، فقط به صدای مدرس یا فایل صوتی گوش دهید. متن صوتی در اختیار شما قرار نمی‌گیرد.

برای سؤال‌های گفتاری، پاسخ خود را با صدای بلند بیان کنید.

---

آزمون ترکیبی زبان‌آموز

سؤال ۱ – کتبی: انتخاب پاسخ مناسب

نمره: ۱

در هر موقعیت، عبارت مناسب را انتخاب کنید.

۱. صبح وارد کلاس می‌شوید.

الف) Good night
ب) Good morning
ج) Goodbye

۲. برای خداحافظی از دوستتان چه می‌گویید؟

الف) Bye
ب) How are you?
ج) Nice to meet you

سؤال ۲ – گفتاری: سلام کردن

نمره: ۱

مدرس دو موقعیت را برای شما بیان می‌کند:

- صبح وارد کلاس شده‌اید.
- عصر دوستتان را ملاقات می‌کنید.

برای هر موقعیت، با صدای بلند سلام کنید.

سؤال ۳ – کتبی: تطبیق عبارت و معنی

نمره: ۱

عبارت‌های ستون اول را به معنی مناسب در ستون دوم وصل کنید.

عبارت| معنی
۱. Hello| الف) می‌بینمت
۲. Goodbye| ب) سلام
۳. See you| ج) خداحافظ
۴. Thanks| د) ممنون

سؤال ۴ – شنیداری: تشخیص عبارت

نمره: ۱

به عبارت‌هایی که مدرس می‌خواند گوش دهید. گزینه درست را انتخاب کنید.

۱. کدام عبارت شنیده شد؟

الف) Good morning
ب) Good evening
ج) Good night

۲. کدام عبارت شنیده شد؟

الف) See you
ب) Thank you
ج) How are you?

سؤال ۵ – کتبی: کامل کردن مکالمه

نمره: ۱

با استفاده از عبارت‌های داخل کادر، مکالمه را کامل کنید.

عبارت‌ها:

Hello – I'm fine, thanks – And you? – Goodbye

A: __________!
B: Hi! How are you?
A: __________. __________
B: I'm fine, too.
A: __________!

سؤال ۶ – گفتاری: پاسخ به احوالپرسی

نمره: ۱

مدرس از شما می‌پرسد:

Hello! How are you?

با یک عبارت مناسب پاسخ دهید و سپس حال مدرس را بپرسید.

سؤال ۷ – کتبی: درست یا نادرست

نمره: ۱

درستی یا نادرستی جمله‌های زیر را مشخص کنید.

۱. Good morning برای سلام کردن در صبح استفاده می‌شود.
۲. Good night معمولاً برای شروع مکالمه استفاده می‌شود.
۳. Hi یک روش دوستانه برای سلام کردن است.
۴. Nice to meet you هنگام آشنایی با فرد جدید استفاده می‌شود.

سؤال ۸ – شنیداری: درک مکالمه

نمره: ۲

به مکالمه‌ای که مدرس می‌خواند گوش دهید و به سؤال‌ها پاسخ دهید.

۱. آیا دو نفر در حال سلام کردن هستند یا خداحافظی؟

۲. آیا فرد اول می‌گوید حالش خوب است؟

۳. آیا دو نفر برای اولین بار با یکدیگر آشنا می‌شوند؟

۴. آیا مکالمه با خداحافظی پایان می‌یابد؟

سؤال ۹ – گفتاری: آشنایی با فرد جدید

نمره: ۲

فرض کنید برای اولین بار با فردی آشنا شده‌اید.

با مدرس یک مکالمه کوتاه اجرا کنید.

در مکالمه:

۱. سلام کنید.
۲. عبارت Nice to meet you را به کار ببرید.
۳. به پاسخ طرف مقابل واکنش مناسب نشان دهید.

سؤال ۱۰ – کتبی: مرتب کردن مکالمه

نمره: ۱

جمله‌های زیر را به ترتیب درست مرتب کنید.

الف) I'm fine, thanks. And you?
ب) Hi!
ج) I'm fine, too.
د) Hello! How are you?

سؤال ۱۱ – شنیداری: تشخیص موقعیت

نمره: ۱

به عبارت‌های مدرس گوش دهید و موقعیت مناسب را انتخاب کنید.

۱. عبارت شنیده‌شده برای کدام موقعیت مناسب است؟

الف) سلام کردن در صبح
ب) خداحافظی در شب
ج) پرسیدن حال یک نفر

۲. عبارت شنیده‌شده برای کدام موقعیت مناسب است؟

الف) آشنایی با فرد جدید
ب) خداحافظی
ج) پاسخ به How are you?

سؤال ۱۲ – کتبی: انتخاب پاسخ مناسب

نمره: ۱

بهترین پاسخ را انتخاب کنید.

۱. A: Nice to meet you.

B:

الف) Nice to meet you, too.
ب) Goodbye.
ج) I'm fine, thanks.

۲. A: How are you?

B:

الف) See you.
ب) I'm fine, thanks.
ج) Nice to meet you.

سؤال ۱۳ – گفتاری: خداحافظی

نمره: ۱

مدرس می‌گوید:

I have to go now.

شما باید با یک عبارت مناسب مکالمه را به پایان برسانید.

سؤال ۱۴ – کتبی: کامل کردن عبارت‌ها

نمره: ۱

جاهای خالی را کامل کنید.

۱. Good __________! (صبح)
۲. How __________ you?
۳. Nice to __________ you.
۴. See __________!

سؤال ۱۵ – شنیداری: درست یا نادرست

نمره: ۱

به مکالمه مدرس گوش دهید. سپس مشخص کنید جمله‌های زیر درست هستند یا نادرست.

۱. گوینده اول صبح سلام می‌کند.
۲. گوینده دوم می‌گوید حالش خوب نیست.
۳. دو نفر در حال خداحافظی هستند.
۴. یکی از گویندگان عبارت Nice to meet you را می‌گوید.

سؤال ۱۶ – گفتاری: مکالمه مستقل

نمره: ۲

با مدرس یک مکالمه کوتاه و مستقل اجرا کنید.

موقعیت: شما و مدرس در یک روز معمولی یکدیگر را ملاقات می‌کنید.

مکالمه شما باید شامل موارد زیر باشد:

- سلام کردن
- پرسیدن حال طرف مقابل
- پاسخ دادن به احوالپرسی
- پایان دادن به مکالمه با خداحافظی مناسب

---

پایان آزمون زبان‌آموز

---

بخش هشتم: راهنمای مدرس و پاسخ‌نامه

این بخش فقط برای مدرس است و نباید پیش از پایان آزمون در اختیار زبان‌آموز قرار بگیرد.

۱. پاسخ‌نامه کتبی

سؤال ۱

۱. ب – Good morning
۲. الف – Bye

توضیح: Good morning برای سلام کردن در صبح است و Bye برای خداحافظی دوستانه استفاده می‌شود.

سؤال ۳

۱. ب
۲. ج
۳. الف
۴. د

سؤال ۵

A: Hello!
A: I'm fine, thanks.
A: And you?
A: Goodbye!

سؤال ۷

۱. درست
۲. نادرست
۳. درست
۴. درست

توضیح: Good night معمولاً برای خداحافظی در شب یا پیش از خواب استفاده می‌شود.

سؤال ۱۰

ترتیب صحیح:

ب ← د ← الف ← ج

سؤال ۱۲

۱. الف
۲. ب

سؤال ۱۴

۱. morning
۲. are
۳. meet
۴. you

۲. متن مخصوص مدرس برای Listening

توجه: متن‌های زیر فقط برای مدرس هستند. زبان‌آموز نباید آن‌ها را ببیند یا بخواند.

مدرس باید هر محرک را با صدای طبیعی، واضح و متناسب با سطح A1 دو بار بخواند. بین دو بار خواندن، مکث کوتاهی داشته باشد.

متن سؤال ۴

۱. Good evening!
۲. See you!

پاسخ‌ها:

۱. ب
۲. الف

متن سؤال ۸

مدرس بخواند:

A: Hello! Good morning.
B: Good morning! How are you?
A: I'm fine, thanks.
B: Nice to meet you.
A: Nice to meet you, too.
B: Goodbye!

پاسخ‌ها:

۱. سلام کردن
۲. بله
۳. بله
۴. بله

متن سؤال ۱۱

۱. Good morning!
۲. Nice to meet you!

پاسخ‌ها:

۱. الف
۲. الف

متن سؤال ۱۵

مدرس بخواند:

A: Good morning!
B: Good morning! How are you?
A: I'm fine, thanks.
B: Nice to meet you.
A: Nice to meet you, too.
B: Goodbye!

پاسخ‌ها:

۱. درست
۲. نادرست
۳. درست
۴. درست

۳. راهنمای ارزیابی Speaking

سؤال ۲ – سلام کردن

معیار| نمره
استفاده از عبارت مناسب در موقعیت اول| ۰٫۵
استفاده از عبارت مناسب در موقعیت دوم| ۰٫۵

سؤال ۶ – پاسخ به احوالپرسی

معیار| نمره
پاسخ مناسب به How are you?| ۰٫۵
پرسیدن حال طرف مقابل| ۰٫۵

سؤال ۹ – آشنایی با فرد جدید

معیار| نمره
شروع مناسب مکالمه| ۰٫۵
استفاده صحیح از Nice to meet you| ۰٫۵
پاسخ مناسب به طرف مقابل| ۰٫۵
تلفظ قابل فهم و اجرای مکالمه| ۰٫۵

سؤال ۱۳ – خداحافظی

معیار| نمره
انتخاب عبارت مناسب برای خداحافظی| ۰٫۵
بیان قابل فهم عبارت| ۰٫۵

سؤال ۱۶ – مکالمه مستقل

معیار| نمره
شروع مناسب مکالمه| ۰٫۵
پرسیدن و پاسخ دادن به احوالپرسی| ۰٫۵
استفاده مناسب از عبارت‌های درس| ۰٫۵
پایان دادن مناسب به مکالمه| ۰٫۵

۴. Rubric عمومی ارزیابی Speaking

معیار| عملکرد ضعیف| عملکرد قابل قبول| عملکرد خوب
انجام وظیفه| پاسخ نامرتبط یا ناقص| انجام بخشی از وظیفه| انجام کامل وظیفه
انتخاب عبارت| عبارت نامناسب| عبارت قابل قبول| عبارت طبیعی و مناسب
تلفظ| گفتار به‌سختی قابل فهم| گفتار عمدتاً قابل فهم| گفتار واضح و قابل فهم
روانی| مکث‌های بسیار زیاد| مکث‌های قابل قبول| بیان نسبتاً روان

اصل نمره‌دهی: هدف، سنجش ارتباط مقدماتی است؛ نه تقلید کامل از لهجه گویشور بومی.

---

بخش نهم: جمع‌بندی نمره و تحلیل یادگیری

جدول ثبت نمرات

مهارت| نمره کسب‌شده| نمره کل
کتبی| ...| ۱۲
شنیداری| ...| ۸
گفتاری| ...| ۱۰
مجموع| ...| ۳۰

تفسیر آموزشی نتیجه

عملکرد خوب

زبان‌آموز می‌تواند عبارت‌های اصلی سلام و احوالپرسی را تشخیص دهد و در موقعیت‌های ساده از آن‌ها استفاده کند.

نیازمند تمرین بیشتر در Listening

زبان‌آموز باید بیشتر به مکالمه‌های کوتاه و واضح گوش دهد و عبارت‌های سلام و خداحافظی را تشخیص دهد.

نیازمند تمرین بیشتر در Speaking

زبان‌آموز باید مکالمه‌های کوتاه را با صدای بلند تمرین کند و به پرسش How are you? پاسخ دهد.

نیازمند تمرین بیشتر در بخش کتبی

زبان‌آموز باید معنی عبارت‌ها، موقعیت استفاده از آن‌ها و ترتیب مکالمه‌های ساده را مرور کند.

---

بخش دهم: یادداشت‌های آموزشی مدرس

۱. پیش از آزمون، تمام عبارت‌های اصلی درس باید تدریس شده باشند.

۲. مدرس نباید هنگام اجرای آزمون پاسخ سؤال‌های گفتاری را به زبان‌آموز تلقین کند.

۳. فایل صوتی یا صدای مدرس باید برای همه زبان‌آموزان با شرایط یکسان ارائه شود.

۴. در Listening، متن محرک نباید در اختیار زبان‌آموز قرار گیرد.

۵. زمان مکث و تعداد دفعات پخش باید برای همه یکسان باشد.

۶. سؤال‌های چندگزینه‌ای باید فقط یک پاسخ صحیح داشته باشند.

۷. نمره Speaking باید بر اساس معیارهای مشخص‌شده ثبت شود.

۸. عملکرد هر زبان‌آموز در هر سؤال بهتر است ذخیره شود تا امکان تحلیل کیفیت سؤال‌ها در آینده وجود داشته باشد.

۹. شاخص‌هایی مانند دشواری سؤال، قدرت تمایز و عملکرد گزینه‌های انحرافی فقط پس از اجرای آزمون و جمع‌آوری داده‌های واقعی محاسبه می‌شوند.

۱۰. نتایج آزمون باید برای تشخیص نقاط قوت و ضعف و تعیین تمرین‌های بعدی استفاده شوند.

---

بخش یازدهم: چک‌لیست کنترل کیفیت آزمون

معیار| وضعیت
هماهنگی آزمون با اهداف درس| رعایت شده
تناسب واژگان با سطح A1| رعایت شده
وجود سؤال‌های عینی و تولیدی| رعایت شده
وجود فعالیت کاربردی و مکالمه واقعی| رعایت شده
وجود آزمون Listening مستقل| رعایت شده
وجود آزمون Speaking مستقل| رعایت شده
مشخص بودن پاسخ‌نامه| رعایت شده
مشخص بودن معیارهای نمره‌دهی| رعایت شده
جدا بودن متن شنیداری مدرس از برگه زبان‌آموز| رعایت شده
امکان تحلیل آماری پس از اجرای واقعی| پیش‌بینی شده

یادداشت علمی: رعایت اصول طراحی، به‌تنهایی اثبات‌کننده روایی و پایایی تجربی آزمون نیست. برای تأیید این ویژگی‌ها باید آزمون در عمل اجرا و نتایج آن تحلیل شود.

---

پایان درس ۰۶ – Greetings

مهارت مورد انتظار در پایان درس:

زبان‌آموز بتواند در یک موقعیت روزمره سلام کند، حال طرف مقابل را بپرسد، به احوالپرسی پاسخ دهد، با فرد جدید آشنا شود و مکالمه را به‌درستی به پایان برساند.`,
    [
      "Good morning! — صبح بخیر!",
      "Good afternoon! — بعدازظهر بخیر!",
      "Good evening! — عصر بخیر!",
      "Good night! — شب بخیر (هنگام خداحافظی یا خواب)",
      "Hello! — سلام!",
      "Hi! — سلام! (دوستانه)",
      "How are you? — حالت چطور است؟",
      "I'm fine, thanks. — خوبم، ممنون.",
      "And you? — تو چطور؟",
      "Nice to meet you. — از آشنایی با شما خوشحالم.",
      "Goodbye! — خداحافظ!",
      "See you! — می‌بینمت!",
    ],
    [
      v("hello", "سلام", "Hello! How are you?", "say hello"),
      v("hi", "سلام (دوستانه)", "Hi, Sara!", "say hi"),
      v("good morning", "صبح بخیر", "Good morning, teacher.", "good morning"),
      v("good afternoon", "بعدازظهر بخیر", "Good afternoon, everyone.", "good afternoon"),
      v("good evening", "عصر بخیر", "Good evening, welcome.", "good evening"),
      v("good night", "شب بخیر (هنگام خداحافظی یا خواب)", "Good night! See you tomorrow.", "say good night"),
      v("how are you", "حالت چطور است؟", "Hello! How are you?", "how are you"),
      v("fine", "خوب", "I'm fine, thanks.", "I'm fine"),
      v("thanks", "ممنون", "I'm fine, thanks.", "many thanks"),
      v("and you", "تو چطور؟", "I'm fine. And you?", "and you"),
      v("nice to meet you", "از آشنایی با شما خوشحالم", "Nice to meet you, too.", "nice to meet you"),
      v("goodbye", "خداحافظ", "Goodbye! See you soon.", "say goodbye"),
      v("bye", "خداحافظ (دوستانه)", "Bye! See you later.", "say bye"),
      v("see you", "می‌بینمت", "See you tomorrow!", "see you soon"),
    ],
    choice(
      "صبح هنگام ورود به کلاس، کدام عبارت مناسب‌تر است؟",
      ["Good morning!", "Good night!", "Goodbye!"],
      "Good morning!",
      "برای سلام کردن در صبح از Good morning استفاده می‌کنیم.",
    ),
    "یک مکالمه کوتاه بنویس و اجرا کن که در آن سلام کنی، احوالپرسی کنی، با فرد جدید آشنا شوی و در پایان خداحافظی کنی.",
  ]
] as const;
const specificationsA2 = [
[
    "a2-simple",
    "حال ساده و تعداد دفعات",
    "🔁",
    "speaking",
    "حال ساده برای عادت‌ها و کارهای تکراری است. برای گفتن تعداد دفعات از once، twice و three times استفاده کن: once a week یعنی هفته‌ای یک بار.",
    [
      "I go swimming twice a week.",
      "She visits her parents every weekend.",
      "We eat out from time to time.",
      "My father works in a hospital.",
    ],
    [
      v("once a week", "هفته‌ای یک بار", "I call my uncle once a week.", "once a week"),
      v("twice a month", "ماهی دو بار", "We visit the museum twice a month.", "twice a month"),
      v(
        "three times a year",
        "سالی سه بار",
        "He travels three times a year.",
        "three times a year",
      ),
      v("every other day", "یک روز در میان", "I swim every other day.", "every other day"),
      v("from time to time", "هر از گاهی", "We eat out from time to time.", "from time to time"),
    ],
    choice(
      "«ماهی دو بار» به انگلیسی کدام است؟",
      ["twice a month", "two times month", "second a month"],
      "twice a month",
      "برای دو بار از twice استفاده می‌کنیم: twice a month.",
    ),
    "بگو هر کاری را چند بار در هفته یا ماه انجام می‌دهی.",
  ]
] as const;
const specificationsB1 = [
[
    "b1-simplecont",
    "حال ساده و استمراری: مرور پیشرفته",
    "🔄",
    "reading",
    "حال ساده برای عادت، حقیقت و وضعیت ثابت است و حال استمراری برای کار موقت، اتفاق در حال انجام و تغییر تدریجی. بعضی فعل‌ها بسته به معنی فرق می‌کنند: I think you’re right (نظر) و I’m thinking about changing my job (فکر کردن).",
    [
      "I work for an international company.",
      "I’m working on an important project this week.",
      "The weather is getting colder.",
      "I’m thinking about changing my job.",
    ],
    [
      v("gradually", "به‌تدریج", "The weather is gradually getting colder.", "change gradually"),
      v(
        "international",
        "بین‌المللی",
        "She works for an international company.",
        "an international company",
      ),
      v("permanent", "دائمی", "This is a permanent job.", "a permanent address"),
      v("temporary", "موقت", "It’s a temporary solution.", "a temporary job"),
    ],
    choice(
      "کدام جمله تغییر تدریجی را نشان می‌دهد؟",
      ["The weather is getting colder.", "The weather gets colder.", "The weather got cold."],
      "The weather is getting colder.",
      "برای تغییر تدریجی از حال استمراری استفاده می‌کنیم.",
    ),
    "دو عادت ثابت و دو تغییر تدریجی در زندگی خودت را بگو.",
  ]
] as const;
type Specification = readonly [
  id: string,
  title: string,
  icon: string,
  skill: Skill,
  explanation: string,
  examples: readonly string[],
  vocabulary: readonly Vocabulary[],
  firstActivity: Activity,
  task: string,
];
const toUnit = (s: Specification, i: number, level: Level): Unit => ({
  id: s[0],
  level,
  title: s[1],
  description:
    level === "B1"
      ? "گفت‌وگو و نوشتن با اعتمادبه‌نفس"
      : level === "A2"
        ? "گام بعدی برای انگلیسی روان‌تر"
        : i < 5
          ? "قدم‌های اول برای ارتباط واقعی"
          : "انگلیسی کاربردی در زندگی روزمره",
  lessons: [
    {
      id: s[0],
      title: s[1],
      icon: s[2],
      skill: s[3],
      explanation: s[4],
      examples: [...s[5]],
      vocabulary: [...s[6]],
      activities: [
        s[7],
        {
          kind: "writing",
          prompt: "جملهٔ زیر را با دقت بازنویسی کن.",
          answer: s[5][0],
          explanation: "به ترتیب کلمه‌ها و شکل درست آن‌ها توجه کن.",
        },
        {
          kind: "speaking",
          prompt: "جمله را بشنو و با صدای بلند تکرار کن.",
          answer: s[5][0],
          explanation: "آرام و واضح صحبت کن؛ تمرکز روی رساندن معناست.",
        },
      ],
      task: s[8],
    },
  ],
});
const a1LessonOrder = [
  "english-alphabet",       // 01 – الفبای انگلیسی (نسخه کامل‌تر)
  "spelling",               // 02 – هجی کردن کلمات و اسامی
  "numbers-1-19",           // 03 – اعداد ۱ تا ۱۹
  "numbers",                // 04 – اعداد ۲۰ تا ۱۰۰
  "greetings",              // 06 – سلام و احوالپرسی
];
export const units: Unit[] = [
  ...a1LessonOrder.map((id, i) => {
    const specification = specifications.find((s) => s[0] === id);
    if (!specification) throw new Error(`Missing A1 lesson specification: ${id}`);
    return toUnit(specification, i, "A1");
  }),
  ...specificationsA2.map((s, i) => toUnit(s, i, "A2")),
  ...specificationsB1.map((s, i) => toUnit(s, i, "B1")),
];
export const lessons = units.flatMap((u) => u.lessons);
export const levelNames: Record<Level, string> = { A1: "مبتدی", A2: "ابتدایی", B1: "متوسط" };
export const levelOf = (lessonId: string): Level =>
  units.find((u) => u.id === lessonId)?.level ?? "A1";
export const vocabulary = [
  ...new Map(lessons.flatMap((l) => l.vocabulary).map((word) => [word.word, word])).values(),
];
export const skillNames: Record<Skill, string> = {
  listening: "شنیداری",
  speaking: "گفتاری",
  reading: "خواندن",
  writing: "نوشتن",
};
export const faNumber = (n: number) => n.toLocaleString("fa-IR");
export function normalizeAnswer(value: string) {
  return value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?—]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
export function placementLevel(correct: number, total: number) {
  return correct / total >= 0.8 ? "A1-ready" : "A1";
}
