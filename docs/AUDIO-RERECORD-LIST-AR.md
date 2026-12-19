# قائمة إعادة تسجيل الصوت الألماني — مرتّبة حسب الأثر

> **تصحيح (§0.25):** الوصف الوارد هنا لآلية `audioSrc: null` وTTS المتصفح للأدوار الستة لم يعد صحيحاً. الأدوار الستة تشغّل الآن ملفات `public/audio/dialogues-b2/ai/*.mp3` المعاد توليدها، ولا يوجد `audioSrc: null` في بيانات B2. الحارس: `src/lib/guards/audio-refs-2026-10.test.ts`.

**الحالة:** قائمة عمل فقط. لم يُغيّر أي ملف صوتي ولا أي جملة ألمانية في هذا الملف.
**المصدر:** فروق بين النص المكتوب في `src/data/dialogues/` وتفريغ ASR محلي (Whisper Small، تمريرتان). التفريغ الآلي قرينة وليس حكماً سمعياً؛ الفروق قد تكون من محرك التعرف لا من التسجيل.
**المبدأ:** النص المكتوب هو المرجع، لأن أسئلة الاختيار مبنية عليه. لذلك التسجيل الذي يخالفه يُعاد توليده أو تسجيله ليطابقه.

## الفئة 1 — فروق تغيّر المعنى أو الإجابة (7 مقاطع، موصى بها)

| المقطع | النص الألماني المطلوب (المرجع) | ما سمعه ASR | سبب الأهمية |
|---|---|---|---|
| `a1-07-wohnung-4` | Zwei Zimmer: ein Schlafzimmer und ein Wohnzimmer. Die Küche ist extra. | Drei Zimmer … eine Küche | السؤال «كم غرفة» جوابه غرفتان |
| `a1-09-wegbeschreibung-6` | Gern geschehen! | Kein Problem. Viel Glück | خاتمة الحوار؛ الفرق في المعنى والمستوى |
| `a1-11-apotheke-4` | Ja, hier. Bitte lesen Sie die Packungsbeilage. | Nehmen Sie eine Tablette mit Wasser | السؤال عن الإجراء المطلوب: قراءة النشرة |
| `a2-03-zug-4` | Ja. Die Fahrt dauert zwei Stunden. | und er kommt in zwei Stunden an | السؤال عن مدة الرحلة (ساعتان) |
| `a2-06-post-6` | Im Übungsbeispiel kostet der Versand 20 Euro. Bitte füllen Sie das Formular aus. | Dann kostet es … | السؤال عن سعر الشحن (20 يورو) |
| `b1-07-interview-6` | Meine Vorstellung liegt bei 3000 Euro brutto im Monat. | Ich denke, 3.000 Euro pro Monat wäre angemessen | السؤال عن الراتب المطلوب (3000) |
| `b1-08-krankmeldung-5` | Gut. Bitte melden Sie sich morgen noch einmal, falls Sie dann noch krank sind. | Bring sie morgen die Krankmeldung mit | السؤال: ماذا يفعل إن بقي مريضاً |

**ملاحظة الصوت المتسق:** إعادة توليد مقطع واحد وحده تُنتج صوتاً مختلفاً عن بقية الحوار. الأفضل إعادة توليد الحوار كاملاً بالصوتين نفسيهما:
`a1-07-wohnung` (6)، `a1-09-wegbeschreibung` (6)، `a1-11-apotheke` (6)، `a2-03-zug` (6)، `a2-06-post` (6)، `b1-07-interview` (6)، `b1-08-krankmeldung` (6) = 42 مقطعاً.

## الفئة 2 — فروق صغيرة في كلمة أو حرف (تحتاج استماعاً بشرياً أولاً)

- `a2-02` (درس): «Wo finde ich …?» مقابل «Wo sind …?».
- `a2-05` (درس): «nur deinen Laptop» مقابل «nur dein Laptop» (حالة الإعراب).
- `a2-09` (درس): «Liest sie gern …?» مقابل «Liegt ihr gern …?».
- `b1-08` (درس): «Lies zuerst …» مقابل «Karim liest zuerst …» (اسم زائد أو ناقص).
- `b1-09` (درس): «zeigt ihr alles» مقابل «zeigt dir alles».

## الفئة 3 — إملاء أو أسماء أو تفريغ معروف الضوضاء (لا إجراء)

- Couscous / Kuskus (B1-14)، «früh/free» و«einen/ein» في وصف الحجز (B1-14).
- «sparst» مقابل «spaßt»، و«B2-Prüfung» ظهرت «Bezweibrüfung» (B1-12).
- اسم «Tarek» الزائد في بعض مقاطع B1-12.
- «umweltfreundlicher leben» مقابل «umweltfreundlich erleben» (بودكاست B1-Umwelt).
- اسم «Karim» في بداية أدوار B1-07/08 دون الاسم في النص المرجعي (نمط متكرر، لا يُحسم دون دليل مستقل).

## ما لا يُحسم بهذه الأداة
- لا يثبت ASR ما نُطق فعلاً ولا جودة الأداء.
- المقاطع المعطّلة في المشغّل لعدم التطابق المحلي (B2-05 الأدوار 3–5، B2-07 الدور 5، B2-09 الدوران 3 و5) تستخدم TTS مكانها حتى يُعاد تسجيلها.
- لا يوجد استماع بشري في نطاق العمل حتى الآن.

## حالة التنفيذ (مكتمل)

**القرار:** التوليد الاصطناعي (TTS) بصوتين جديدين، وليس تسجيلاً بشرياً. لا يوجد استماع بشري في نطاق العمل، لذلك لا تُعلَن جودة الصوت ولا مطابقته الطبيعية.

**الصوتان:** `voice-32` (أنثوي) و`voice-33` (ذكري). التوزيع حسب الجنس: المتعلّم (أنت) يأخذ `voice-32` مع الشريك الذكر أو غير المحدد، ويأخذ `voice-33` مع الشريكة الأنثى.

**الحوارات السبعة من الفئة 1 مكتملة (42 مقطعاً):** `a1-07-wohnung`، `a1-09-wegbeschreibung`، `a1-11-apotheke`، `a2-03-zug`، `a2-06-post`، `b1-07-interview`، `b1-08-krankmeldung`. كل مقطع مولّد من النص الألماني الحالي، وكل حوار حُدّث وصف صوته (`audioNoteAr`).

**الفئتان 2 و3** لم تُمسّا بعد، بانتظار استماع بشري أو لا إجراء (انظر الأقسام أعلاه).
