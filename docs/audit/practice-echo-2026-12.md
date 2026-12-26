# تمارين الاختيار: حالات «الصدى» (ب3)

القياس: كل تمارين `multiple-choice` في `practiceBank` عبر الدروس (274 تمريناً في 54 درساً).
«الصدى»: الخيار الصحيح وحده يشترك في كلمة محتوى مع نص السؤال، بعد حذف أدوات الربط والضمائر والمحددات.
هذا استبعاد بالحذف بلا فهم، لأن المتعلم يختار الخيار المكرر للسؤال.
الحارس: `src/lib/lesson/practice-distractor-cues.test.ts` (لا يزيد العدد عن 7).

| الدرس | المعرّف | السؤال | التوصية |
|---|---|---|---|
| a1-01 | e17 | Am Morgen sagt man: ___ | الصحيح «Guten Morgen» يكرر كلمة «Morgen» في السؤال. تغيير صياغة السؤال، مثلاً: «Welcher Gruß passt am Morgen?» |
| a1-07 | e24 | Wie bittet man jemanden, einen Namen zu buchstabieren? | الصحيح يكرر «buchstabieren». إضافة خيار مشتت يكرره أيضاً، أو تغيير صياغة السؤال |
| a1-09 | e27 | Wir haben am Donnerstag um zehn Uhr einen Termin frei. ... | الصحيح يعيد عبارات السؤال كلها. كتابة مشتتات بعبارات مكررة مثلها |
| a2-01 | e9 | Ich habe geschwommen. | الخيار الصحيح طويل ويعيد «geschwommen». مراجعة: هل السؤال يطلب «الصيغة» أم «الفعل المساعد»؟ |
| a2-01 | e25 | Am Telefon: ... Doppelzimmer reservieren. | الصحيح يكرر «Doppelzimmer» و«reservieren». تكرار مشتتات «Einzelzimmer» و«abholen» مثلاً لا يكفي؛ يجب تغيير صياغة السؤال |
| a2-03 | e16 | Welche Formulierung verwendet „Ich hätte gern“ für eine Bestellung? | السؤال يعطي الجواب نصاً. تغيير السؤال إلى وصف وظيفي، مثلاً: «Welche Formulierung ist höflich bei einer Bestellung?» |
| a2-07 | e11 | Was bedeutet „Geld auf ein anderes Konto überweisen“? | السؤال يعيد عبارة الجواب. إعادة صياغة السؤال بمعنى مختلف، أو إلغاء التكرار في الخيار |

## تحديث 2026-12-20: ما أُصلح، وما بقي بقرار

- **أُصلحت (5):** أُعيدت صياغة السؤال فقط، والخيارات و`correctIndex` لم يتغيرا: a1-01/e17، a1-07/e24، a1-09/e27، a2-01/e25، a2-07/e11.
- **بقيت (2) بقرار تعليمي:**
  - a2-01/e9: الجملة في السؤال هي المثال الذي تشرحه الخيارات. تغييرها يتطلب إعادة كتابة الشروح كلها.
  - a2-03/e16: السؤال يسمّي التركيب المستهدف «Ich hätte gern». حذفه يجعل «Ich möchte einen Kaffee, bitte.» إجابة صحيحة أيضاً.
- **الحارس** يثبت القائمة بالضبط: `["a2-01/e9", "a2-03/e16"]`.

**ملاحظة:** هذه القائمة قياس سطحي، والاستبعاد الدلالي لا يُكشف بهذا الحارس. مراجعة الصياغات تحتاج مراجعاً ألمانياً.

## تحديث 2026-12-20 (§0.79): أُغلقت الحالتان الباقيتان

- **a2-01/e9:** صيغ السؤال من «Ich habe geschwommen.» إلى «Welches Urteil zum Perfekt von „schwimmen“ ist richtig؟». الخيارات و`correctIndex` لم يتغيّرا.
- **a2-03/e16:** صيغ السؤال من «Welche Formulierung verwendet „Ich hätte gern“…» إلى «Welche Bestellung steht im Konjunktiv II؟». استُبدل المشتّت «Ich möchte» بـ«Ich will» لأن «möchte» كانت صحيحة أيضاً.
- **الحارس** صار يثبت القائمة الفارغة: `[]`.
