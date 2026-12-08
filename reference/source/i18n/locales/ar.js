/**
 * Arabic (العربية) — UI Translations
 * =====================================
 * @module src/i18n/locales/ar
 */

const AR = {
  // ── Navigation & Common Buttons ──
  'buttons.next': 'التالي',
  'buttons.back': 'رجوع',
  'buttons.check': 'تحقّق',
  'buttons.continue': 'تابع',
  'buttons.retry': 'حاول مرة ثانية',
  'buttons.start': 'ابدأ',
  'buttons.stop': 'توقّف',
  'buttons.close': 'أغلق',
  'buttons.submit': 'أرسل',
  'buttons.skip': 'تخطّى',
  'buttons.done': 'خلاص',
  'buttons.play': 'شغّل',
  'buttons.playAll': 'شغّل الكل',
  'buttons.playAgain': 'شغّل مرة ثانية',
  'buttons.showAnswer': 'أظهر الجواب',
  'buttons.understood': 'فهمت',
  'buttons.gotIt': 'تمام!',
  'buttons.tryAgain': 'جرّب مرة ثانية',
  'buttons.restart': 'ابدأ من جديد',
  'buttons.review': 'راجع',
  'buttons.confirm': 'تأكيد',

  // ── Tile Navigation Buttons ──
  'nav.nextGrammar': 'أداة القواعد ←',
  'nav.nextVocab': 'التالي: الكلمات',
  'nav.nextDialogue': 'التالي: الحوار',
  'nav.nextPattern': 'التالي: القاعدة',
  'nav.nextFunction': 'التالي: التطبيق',
  'nav.nextControlled': 'التالي: تدريب',
  'nav.nextWriting': 'التالي: الكتابة',
  'nav.nextListenWrite': 'التالي: اسمع واكتب',
  'nav.nextMistake': 'التالي: الأخطاء',
  'nav.nextDone': 'التالي: النهاية',
  'nav.backControlled': 'ارجع: تدريب',
  'nav.backWriting': 'ارجع: الكتابة',
  'nav.backListenWrite': 'ارجع: اسمع واكتب',
  'nav.stepOf': 'خطوة {current} من {total}',
  'nav.stage': 'مرحلة',
  'nav.unit': 'وحدة',
  'nav.lesson': 'درس',
  'nav.stagesCompleted': 'المراحل خلصت',

  // ── Tile Titles ──
  'tiles.intro': 'مقدّمة',
  'tiles.vocab': 'الكلمات الجديدة',
  'tiles.dialogue': 'تدريب الحوار',
  'tiles.pattern': 'القاعدة بالتطبيق',
  'tiles.function': 'تطبيق عملي',
  'tiles.controlled': 'تدريب موجّه',
  'tiles.writing': 'تدريب الكتابة',
  'tiles.listenWrite': 'اسمع واكتب',
  'tiles.mistake': 'اكتشف الأخطاء',
  'tiles.done': 'خلص الدرس',
  'tiles.unitError': 'مراجعة أخطاء الوحدة',
  'tiles.grand': 'التحدي الكبير',

  // ── Vocab Card Modal ──
  'vocab.presentation': 'عرض الكلمة',
  'vocab.conceptCheck': 'تحقّق من الفهم',
  'vocab.discovery': 'اكتشاف',
  'vocab.drill': 'تدريب',
  'vocab.production': 'إنتاج',
  'vocab.personalization': 'لمستك الشخصية',
  'vocab.stage': 'مرحلة {current} من {total}',
  'vocab.tapToFlip': 'اضغط لتقلب البطاقة',
  'vocab.typeAnswer': 'اكتب جوابك هنا...',
  'vocab.chooseCorrect': 'اختر الجواب الصحيح',
  'vocab.fillBlank': 'املأ الفراغ',
  'vocab.makeASentence': 'كوّن جملة بهذي الكلمة',
  'vocab.writeYourSentence': 'اكتب جملتك...',
  'vocab.correct': 'صح! ✓',
  'vocab.incorrect': 'غلط ✗',
  'vocab.tryAgain': 'جرّب مرة ثانية',
  'vocab.nextCard': 'البطاقة الجاية',
  'vocab.prevCard': 'البطاقة السابقة',
  'vocab.complete': 'ممتاز! خلّصت كل البطاقات!',
  'vocab.exampleSentence': 'مثال',
  'vocab.definition': 'المعنى',
  'vocab.partOfSpeech': 'نوع الكلمة',
  'vocab.pronunciation': 'النطق',
  'vocab.image': 'صورة',
  'vocab.listenAndRepeat': 'اسمع وكرّر',
  'vocab.wordMeaning': 'معنى الكلمة',
  'vocab.contextClue': 'تلميح من السياق',
  'vocab.yourTurn': 'جاء دورك!',
  'vocab.wellDone': 'أحسنت!',
  'vocab.keepGoing': 'كمّل!',
  'vocab.almostThere': 'بقي شوي!',

  // ── Vocab Tile Grid ──
  'vocabTile.title': 'الكلمات الجديدة',
  'vocabTile.cardsComplete': '{count} بطاقات خلصت',
  'vocabTile.tapToOpen': 'اضغط للفتح',
  'vocabTile.allComplete': 'خلّصت كل البطاقات!',
  'vocabTile.learnedBadge': 'تعلّمتها',
  'vocabTile.newBadge': 'جديدة',

  // ── Dialogue Tile ──
  'dialogue.title': 'تدريب الحوار',
  'dialogue.listen': 'اسمع',
  'dialogue.read': 'اقرأ',
  'dialogue.practice': 'تدرّب',
  'dialogue.settings': 'الإعدادات',
  'dialogue.modeLabel': 'الوضع',
  'dialogue.vanishLabel': 'النص يختفي',
  'dialogue.full': 'كامل',
  'dialogue.faded': 'باهت',
  'dialogue.blind': 'بدون نص',
  'dialogue.startPressure': 'ابدأ وضع التحدي',
  'dialogue.pressureMode': 'تحدي سريع',
  'dialogue.masterLine': 'أتقن هذا السطر',
  'dialogue.mastered': 'أتقنته ✓',
  'dialogue.savol': 'سؤال',
  'dialogue.javob': 'جواب',
  'dialogue.speakerA': 'المتحدث أ',
  'dialogue.speakerB': 'المتحدث ب',
  'dialogue.contrastive': 'مقارنة',
  'dialogue.discovery': 'اكتشاف',
  'dialogue.naturalUz': 'أوزبكي طبيعي',
  'dialogue.mirror': 'مرآة',
  'dialogue.english': 'إنجليزي',

  // ── Dialogue Re-Practice (Cloze) ──
  'repractice.title': 'تدرّب على الحوار مرة ثانية',
  'repractice.subtitle': 'كمّل الكلمات الناقصة',
  'repractice.stage1': 'المرحلة 1: سهل (1-2 كلمة ناقصة)',
  'repractice.stage2': 'المرحلة 2: متوسط (3-4 كلمات ناقصة)',
  'repractice.stage3': 'المرحلة 3: صعب (الكلمات الأساسية بس)',
  'repractice.fillGaps': 'كمّل الفراغات',
  'repractice.tapWord': 'اضغط على كلمة أو اكتبها',
  'repractice.allCorrect': 'كله صح! ممتاز!',
  'repractice.someWrong': '{count} غلط. جرّب مرة ثانية.',
  'repractice.nextStage': 'المرحلة الجاية',
  'repractice.complete': 'خلّصت التدريب!',

  // ── Pattern Tile ──
  'pattern.title': 'القاعدة بالتطبيق',
  'pattern.spotting': 'اكتشف النمط',
  'pattern.listenRepeat': 'اسمع وكرّر',
  'pattern.meaning': 'المعنى',
  'pattern.compare': 'قارن ولاحظ',
  'pattern.formRules': 'قواعد الصيغة',
  'pattern.iSeeIt': 'فهمتها! ←',
  'pattern.understood': 'فهمت ←',
  'pattern.allReviewed': '✓ راجعت كل شيء',
  'pattern.reviewRules': 'راجع القواعد ↺',
  'pattern.nextFunction': 'التالي: التطبيق ←',

  // ── Function Tile ──
  'function.title': 'تطبيق عملي',
  'function.dragHere': 'حط هنا',
  'function.correct': 'صح!',
  'function.wrong': 'غلط، جرّب مرة ثانية',
  'function.matchItems': 'طابق العناصر',
  'function.chooseAnswer': 'اختر الجواب',

  // ── Controlled Tile ──
  'controlled.title': 'تدريب موجّه',
  'controlled.gap': 'كمّل الفراغ',
  'controlled.reorder': 'رتّب',
  'controlled.pickWord': 'اختر الكلمة الصح',
  'controlled.reorderTokens': 'رتّب الكلمات بالترتيب الصحيح...',
  'controlled.stageProgress': 'المرحلة {current}/{total}',
  'controlled.passed': 'نجحت! 80% على الأقل صح.',
  'controlled.failed': 'لازم 80% على الأقل. جرّب مرة ثانية.',
  'controlled.score': 'النتيجة: {score}/{max} ({pct}%)',

  // ── Writing Tile ──
  'writing.title': 'تدريب الكتابة',
  'writing.locked': 'الكتابة (مقفل)',
  'writing.unlockMsg': 'خلّص كل مراحل التدريب أولاً.',
  'writing.prompt': 'اكتب {count} جمل بهذي الكلمات:',
  'writing.placeholder': 'اكتب جملتك هنا...',
  'writing.wordCount': 'عدد الكلمات: {count}',
  'writing.minWords': 'اكتب {min} كلمات على الأقل',
  'writing.submitted': 'تم إرسال الكتابة!',
  'writing.feedback': 'تعليقات',
  'writing.useVocab': 'استخدم كلمات الدرس',

  // ── Listen & Write Tile ──
  'listenWrite.title': 'اسمع واكتب',
  'listenWrite.locked': 'اسمع واكتب (مقفل)',
  'listenWrite.unlockMsg': 'خلّص تمرين الكتابة أولاً.',
  'listenWrite.listenCarefully': 'اسمع زين واكتب اللي تسمعه',
  'listenWrite.placeholder': 'اكتب اللي تسمعه...',
  'listenWrite.playAudio': 'شغّل الصوت',
  'listenWrite.attempts': 'المحاولات: {count}',

  // ── Mistake Tile ──
  'mistake.title': 'اكتشف الأخطاء',
  'mistake.wrong': '❌ غلط',
  'mistake.correct': '✅ صح',
  'mistake.findError': 'وين الغلط؟',
  'mistake.noMistakes': 'ما في أخطاء لهذا الدرس',

  // ── Done Tile ──
  'done.title': '🎉 خلص الدرس!',
  'done.finalScore': '🏆 النتيجة',
  'done.score': '{score} / {max} ({pct}%)',
  'done.excellent': 'ممتاز! 🌟',
  'done.good': 'أحسنت! 👍',
  'done.okay': 'جهد طيب! 💪',
  'done.needsWork': 'كمّل تدريب! 📚',
  'done.xpEarned': '+{xp} XP كسبتها',
  'done.streakDays': '🔥 {days} يوم متواصل',
  'done.nextLesson': 'الدرس الجاي',
  'done.lessonSelect': 'قائمة الدروس',
  'done.unitComplete': '🎉 خلصت الوحدة!',
  'done.nextUnit': 'الوحدة الجاية: {unit}',
  'done.restartLesson': '🔄 ابدأ الدرس من جديد',
  'done.errorCheck': '📊 مراجعة أخطاء الوحدة',
  'done.tileBreakdown': 'تفاصيل',
  'done.completionMessage': 'خلّصت مرحلة الإتقان لهذا الدرس. في التطبيق الكامل، بينفتح الدرس الجاي أو الوحدة الجاية.',
  'done.practiceDays': 'تدرّبت {count} أيام هالأسبوع!',
  'done.milestoneFirstLesson': 'أهلاً! خلّصت أول درس!',
  'done.milestoneUnitComplete': 'خلّصت الوحدة {unit}! أحسنت!',
  'done.milestoneLevelComplete': 'خلّصت المستوى! أنهيت كل الوحدات!',
  'done.bonusChallenge': 'سؤال إضافي!',
  'done.bonusPrompt': 'شو يعني "{word}"؟',
  'done.bonusWrong': 'مو بالضبط!',
  'done.bonusSkip': 'تخطّى',
  'done.newBest': '🎉 رقم جديد! (السابق: {pct}%)',
  'done.yourBest': 'أحسن نتيجة: {pct}% ({date})',

  // ── Gamification ──
  'gamification.level': 'مستوى {level}',
  'gamification.levelUp': '🎉 طلعت مستوى: {level}!',
  'gamification.xp': '{xp} XP',
  'gamification.streak': '🔥 {days} يوم',
  'gamification.badgeEarned': '🏆 حصلت على شارة!',
  'gamification.points': '{pts} نقطة',

  // ── Pair Work ──
  'pairWork.title': '👥 شغل ثنائي',
  'pairWork.instruction': 'اشتغل مع شريكك',
  'pairWork.studentA': 'الطالب أ',
  'pairWork.studentB': 'الطالب ب',
  'pairWork.switch': 'بدّل الأدوار',
  'pairWork.askPartner': 'اسأل شريكك',
  'pairWork.answerPartner': 'جاوب شريكك',

  // ── Coach Marks (Phase 4c.2) ──
  'coach.mirrorMode': 'انفتح وضع المرآة! جرّب تجاوب بدون النص.',
  'coach.vanishingScript': 'انفتح النص المختفي! الكلمات بتختفي شوي شوي.',
  'coach.grammarFlood': 'انفتح تحدي القواعد! تدرّب على الأنماط بسرعة.',

  // ── Classroom Mode ──
  'classroom.title': '🏫 وضع الصف',
  'classroom.autoAdvance': 'تقدّم تلقائي',
  'classroom.paceControl': 'التحكّم بالسرعة',
  'classroom.allTogether': 'كلنا سوا',
  'classroom.readAloud': 'اقرأ بصوت عالي',
  'classroom.listenFirst': 'اسمع أولاً',
  'classroom.repeatAfterMe': 'كرّر وراي',
  'classroom.yourTurn': 'دورك',
  'classroom.wellDone': 'أحسنت!',
  'classroom.tryAgain': 'جرّب مرة ثانية',
  'classroom.louder': 'بصوت أعلى',
  'classroom.showOnScreen': 'أظهر على الشاشة',

  // ── Feedback & Encouragement ──
  'feedback.correct': 'صح! ✓',
  'feedback.incorrect': 'غلط ✗',
  'feedback.almostRight': 'تقريباً!',
  'feedback.tryAgain': 'جرّب مرة ثانية',
  'feedback.excellent': 'ممتاز!',
  'feedback.goodJob': 'أحسنت!',
  'feedback.keepPracticing': 'كمّل تدريب!',
  'feedback.perfectScore': 'علامة كاملة!',
  'feedback.needsImprovement': 'يحتاج شوية تحسين',

  // ── Vocab Card Renderer (Internal Labels) ──
  'vcr.done': 'خلاص',
  'vcr.completeCard': '✓ خلّص البطاقة',
  'vcr.continueBtn': 'تابع →',
  'vcr.backBtn': '← رجوع',
  'vcr.stageFailed': 'ما قدر يحمّل المرحلة',
  'vcr.stageFailedHint': 'جرّب المرحلة الجاية أو أغلق وافتح مرة ثانية.',
  'vcr.tapToSeeEnglish': '↕ اضغط لتشوف الإنجليزي كامل',
  'vcr.tapToFlipBack': '↕ اضغط للرجوع',
  'vcr.usageChunk': '🧩 عبارة الاستخدام',
  'vcr.hybridBridge': '🔀 جسر مخلوط',
  'vcr.fullEnglish': 'إنجليزي كامل',
  'vcr.negative': 'نفي',
  'vcr.questionForm': 'سؤال',
  'vcr.grammarRef': '📊 مرجع القواعد',
  'vcr.inContext': 'في السياق',
  'vcr.unlockMore': '🔒 خلّص بطاقات الكلمات لفتح سطور أكثر',
  'vcr.justUnlocked': '— انفتح هلأ',
  'vcr.listenEnglish': 'اسمع · إنجليزي',
  'vcr.listenInEnglish': 'اسمع بالإنجليزي',
  'vcr.cardNotReady': 'هالبطاقة قيد الإنشاء أو بيانات التدريب مو موجودة.',
  'vcr.discoveryLabel': '🔍 اكتشاف',
  'vcr.tapSeeRule': '👆 اضغط لتشوف القاعدة',
  'vcr.syntaxScaffold': '🔀 هيكل بناء الجملة (وضع المرآة)',
  'vcr.ruleLabel': '📏 قاعدة',
  'vcr.answerPersonally': 'دورك — جاوب بنفسك:',
  'vcr.typeAnswerEnglish': 'اكتب جوابك بالإنجليزي...',
  'vcr.checkAnswer': 'تحقّق من الجواب',
  'vcr.noPractice': 'ما في أمثلة تدريب لهالمرحلة.',
  'vcr.tapRevealEnglish': 'اضغط على كل بطاقة لتشوف الترجمة الإنجليزية',
  'vcr.anchor': 'الأساس',
  'vcr.tapReveal': '👆 اضغط لتشوف الإنجليزي',
  'vcr.englishLabel': '🇬🇧 إنجليزي',
  'vcr.drillHeader': 'تدريب',
  'vcr.drillBuildSentence': 'ابنِ الجملة بالإنجليزي:',
  'vcr.drillTapWords': 'اضغط على الكلمات لتبني الجملة...',
  'vcr.drillCheck': 'تحقّق',
  'vcr.drillPickTranslation': 'شو يعني هذا؟',
  'vcr.drillComplete': 'خلص التدريب! نكمّل...',
  'vcr.exercisePractice': 'تدريب',
  'vcr.arrangeChunks': 'رتّب القطع',
  'vcr.conceptCheckEx': 'تحقّق من الفهم',
  'vcr.spotError': 'اكتشف الغلط',
  'vcr.revealWords': 'اكشف الكلمات',
  'vcr.exerciseLabel': '📝 تمرين',
  'vcr.noExercise': 'ما في تمرين متوفر',
  'vcr.noExerciseData': 'ما في بيانات تمرين',
  'vcr.categorize': 'صنّف هالجملة:',
  'vcr.tapToOrder': 'اضغط على القطع لتبني الجملة',
  'vcr.jumbleInstruction': 'الكلمة الأولى موضوعة لك. اضغط على الكلمات المتبقية بالترتيب الصحيح لإكمال الجملة.',
  'vcr.tryAgainCorrect': 'جرّب مرة ثانية. الصح:',
  'vcr.productionLabel': '✏️ إنتاج',
  'vcr.sayInEnglish': 'قلها بالإنجليزي:',
  'vcr.typeHere': 'اكتب جوابك هنا...',
  'vcr.trapDetected': '⚠️ انتبه — فخ!',
  'vcr.notQuiteReveal': 'مو بالضبط. جرّب مرة ثانية أو اكشف الجواب.',
  'vcr.modelAnswer': 'جواب نموذجي:',
  'vcr.dialogueUnlocked': '🔓 انفتح سطر الحوار!',
  'vcr.personalizationLabel': '🎯 لمستك الشخصية',
  'vcr.noDiscovery': 'ما في تمرين اكتشاف لهالبطاقة.',
  'vcr.show': 'أظهر',
  'vcr.hide': 'أخفي',
  'vcr.stagePresentation': '📖 عرض',
  'vcr.stageConceptCheck': '🧠 تحقّق من الفهم',
  'vcr.stageDiscovery': '🔍 اكتشاف',
  'vcr.stageDrill': '🏋 تدريب',
  'vcr.stageProduction': '✍ إنتاج',
  'vcr.stagePersonalization': '🎯 لمستك',
  'vcr.completeFirst': 'خلّص هالتمرين أولاً!',

  // ── Controlled Tile (Extended) ──
  'controlled.retryFindWord': 'جرّب مرة ثانية. لاقي الكلمة الصح.',
  'controlled.checkOrder': 'شيّك الترتيب. كوّن الجملة صح.',
  'controlled.minCorrect80': 'لازم 80% على الأقل صح.',
  'controlled.exerciseCount': '{count} تمرين',
  'controlled.stageInstruction': 'جيب ≥ 80% بكل مرحلة. خلّص {total} مراحل.',
  'controlled.readFirst': '📖 اقرأ أولاً:',
  'controlled.readDone': 'خلّصت القراءة ✓',
  'controlled.stageUnlocked': 'تمام. المرحلة الجاية انفتحت.',
  'controlled.stageLocked': 'خلّص هالمرحلة أولاً (≥ 80%).',

  // ── Done Tile (Extended) ──
  'done.scoreTitle': '🏆 النتيجة',
  'done.ratingExcellent': 'ممتاز!',
  'done.ratingGreat': 'رائع!',
  'done.ratingOkay': 'مقبول',
  'done.ratingRetry': 'جرّب مرة ثانية',
  'done.nextLessonBtn': '➡️ الدرس الجاي ({name})',
  'done.unitCompleteMsg': '🎉 {unit} خلصت! الوحدة الجاية انفتحت.',
  'done.nextUnitBtn': '🚀 الوحدة الجاية ({name})',
  'done.completeAllFirst': 'خلّص كل الدروس أولاً. الدروس الباقية: {lessons}',
  'done.allLessonsRequired': 'لازم تخلّص كل الدروس',

  // ── Writing Tile (Extended) ──
  'writing.gateControlled': 'خلّص كل مراحل التدريب ({total}) أولاً. المرحلة الحالية: {current}',
  'writing.writeMinSentences': 'اكتب جملتين على الأقل (استخدم كلمات الدرس).',
  'writing.successFull': '✓ أحسنت، استخدمت الكلمات كلها.',
  'writing.needMoreSentences': 'تحتاج جملتين على الأقل. اكتب {count} كلمات زيادة.',
  'writing.useTheseWords': 'استخدم هالكلمات: \'{words}\'.',
  'writing.useMoreVocab': 'استخدم كلمات الدرس أكثر.',
  'writing.retryWriting': 'جرّب مرة ثانية.',
  'writing.gateWritingSelf': 'خلّص مرحلة الكتابة أولاً (حقّق المتطلبات).',

  // ── Listen & Write Tile (Extended) ──
  'listenWrite.gateWriting': 'خلّص مرحلة الكتابة أولاً.',
  'listenWrite.fullInstruction': 'اسمع الجملة واكتبها بالضبط. لازم تطابق 60% على الأقل لكل جملة.',
  'listenWrite.perItemLabel': '[{index}] اسمع واكتب الجملة:',
  'listenWrite.successMsg': 'أحسنت! {correct} صح.',
  'listenWrite.failureMsg': 'لازم 80% (4/5 جمل) صح على الأقل. الحين: {current}',
  'listenWrite.gatePrev': 'خلّص هالتمرين أولاً (≥ 80%).',

  // ── Function Tile (Extended) ──
  'function.labelNew': '(جديد)',
  'function.labelPrevious': '(سابق)',
  'function.successDrag': '✓ صح! ({correct}/{total}) كمّل.',
  'function.failureDrag': '✗ لازم {needed} صح على الأقل. ({correct}/{total})',
  'function.categoryLabel': 'النوع:',
  'function.functionLabel': 'الاستخدام:',
  'function.repeatLabel': 'تكرار:',
  'function.selectInstruction': 'اختر الجواب الصح لكل جملة. مرّر المؤشر لتشوف الأمثلة.',
  'function.minRequired': 'لازم 66% على الأقل',
  'function.sectionTitle': 'مهام التطبيق',
  'function.gateAll': 'خلّص كل المهام الثلاث (≥ 66%).',
  'function.finish': 'خلاص',

  // ── Unit Error Tile (Extended) ──
  'unitError.tileTitle': 'مراجعة أخطاء الوحدة',
  'unitError.noData': 'ما لقينا بيانات أخطاء.',
  'unitError.defaultInstruction': 'اسمع أو اقرأ كل جملة وحدّد إذا كانت صح أو غلط.',
  'unitError.selectPlaceholder': 'اختر',
  'unitError.optionCorrect': 'صح',
  'unitError.optionIncorrect': 'غلط',
  'unitError.success': 'أحسنت! التحدي الكبير انفتح.',
  'unitError.gate': 'خلّص مراجعة الأخطاء أولاً (≥ {pct}%).',

  // ── Mistake Tile (Extended) ──
  'mistake.fallbackMeta': 'ضمائر الملكية ما تنجمع.',
  'mistake.gatePrev': 'خلّص مرحلة اسمع واكتب أولاً.',
  'mistake.labelWrong': 'غلط:',
  'mistake.labelCorrect': 'صح:',

  // ── Pattern Tile (Extended) ──
  'pattern.grammarDefault': 'القواعد',
  'pattern.missingContent': 'ما في محتوى قواعد (مطلوب للدرس).',
  'pattern.listenRepeatTab': '🎧 اسمع وكرّر',
  'pattern.allReviewedMsg': '✓ راجعت كل شيء',
  'pattern.tapInstruction': '👆 اضغط على الكلمات المهمة في الجمل!',
  'pattern.discoveryProgress': '✅ صح! ({found}/{total})',
  'pattern.discoveryHint': '💡 لاقي الكلمات المفتاحية، بعدين نشوف القاعدة.',
  'pattern.listenTip': '💡 نصيحة: اسمع 2-3 مرات، بعدين كرّر بصوت عالي!',
  'pattern.steps': '1️⃣ <strong>اسمع</strong> → 2️⃣ <strong>كرّر</strong> → 3️⃣ <strong>قارن</strong>',
  'pattern.listenBtn': '🔊 اسمع',
  'pattern.slowBtn': '🐢 بطيء',
  'pattern.compareTitle': 'إنجليزي ↔ أوزبكي',
  'pattern.awarenessTitle': '🧠 انتبه',

  // ── Grand Tile ──
  'grand.tileTitle': 'التحدي الكبير',
  'grand.noData': 'ما لقينا بيانات التحدي.',
  'grand.completeUnit': 'خلّص الوحدة',
  'grand.fallbackInstruction': 'خلّص مهمة الوحدة.',
  'grand.placeholder': 'اكتب هنا...',
  'grand.success': 'أحسنت! خلّصت مهمة الوحدة.',
  'grand.needMoreWords': 'استخدم كلمات الدرس أكثر ({count} كلمة على الأقل).',
  'grand.failure': 'مو كافي. جرّب مرة ثانية.',
  'grand.gate': 'خلّص التحدي الكبير أولاً.',

  // ── Intro Tile (Extended) ──
  'intro.functionLabel': 'شو بتتعلم: ',
  'intro.semanticLabel': 'الموضوع: ',
  'intro.grammarLabel': 'القواعد: ',
  'intro.notSet': '(ما تحدّد بعد)',
  'intro.objectivesTitle': 'أهداف الدرس',
  'intro.warmUpTitle': 'تمرين تحمية',

  // ── Transformation Tile ──
  'transformation.scenario': '📖 الموقف:',
  'transformation.change': '🔄 التغيير:',
  'transformation.rewrite': '✏️ أعد كتابة الجملة:',
  'transformation.placeholder': 'اكتب الجملة...',
  'transformation.checkBtn': 'تحقّق',
  'transformation.correct': '✓ صح!',
  'transformation.incorrect': '✗ جرّب مرة ثانية',
  'transformation.correctAnswer': 'الجواب الصح: ',

  // ── Vocab Tile (Extended) ──
  'vocabTile.wordsProgress': 'الكلمات: <strong>{completed}</strong> / {total}',
  'vocabTile.learnWords': 'تعلّم الكلمات ({completed}/{total})',
  'vocabTile.dialogueInstruction': '📖 اقرأ الحوار — اضغط على الكلمات لتتعلمها',

  // ── Dialogue Tile (Extended) ──
  'dialogue.listenGrammar': '💬 اسمع الحوار وانتبه للقواعد:',
  'dialogue.listenFirstInstruction': '👂 اسمع الحوار أولاً، بعدين تدرّب على الكلام:',
  'dialogue.readGrammar': '📖 اقرأ الحوار وانتبه للقواعد:',
  'dialogue.repeatLines': '🎤 كرّر عبارات الحوار:',
  'dialogue.showUzTranslation': '👁️ أظهر الترجمة الأوزبكية',

  // ── Dialogue Practice Tile (Extended) ──
  'dialoguePractice.uzTranslation': 'الترجمة الأوزبكية',
  'dialoguePractice.inUzbek': 'بالأوزبكية',
  'dialoguePractice.readInUzbek': '💬 اقرأ نفس الحوار بالأوزبكية:',

  // ── Mission Briefing ──
  'missionBriefing.skip': 'تخطي →',
  'missionBriefing.title': 'التحضير للحوار',
  'missionBriefing.subtitle': 'رتب الكلمات بالترتيب الصحيح',
  'missionBriefing.checkBtn': 'تحقق ✓',
  'missionBriefing.translateInstruction': 'ترجم الجملة الأوزبكية إلى الإنجليزية:',
  'missionBriefing.dropZone': 'اسحب الكلمات هنا...',
  'missionBriefing.correct': '🎉 صحيح! رائع!',
  'missionBriefing.complete': '🏆 اكتمل التحضير! لننتقل إلى الحوار!',
  'missionBriefing.incorrect': '❌ حاول مرة أخرى',
  'missionBriefing.hint': '💡 الكلمة الأولى: "{word}"',

  // ── XP Display ──
  'xpDisplay.level': 'المستوى',
  'xpDisplay.levelUp': 'ارتفع المستوى!',
  'xpDisplay.levelUpSubtitle': 'وصلت إلى مستوى جديد!',
  'xpDisplay.levelUpBtn': 'رائع! لنستمر',

  // ── Activity Context Card ──
  'activityCard.intro.label': 'مقدمة',
  'activityCard.intro.desc': 'تعرف على موضوع هذا الدرس',
  'activityCard.vocab.label': 'المفردات',
  'activityCard.vocab.desc': 'تعلم كلمات جديدة بالبطاقات التعليمية',
  'activityCard.dialogue.label': 'الحوار',
  'activityCard.dialogue.desc': 'تدرب على المحادثة مع متحدثين أصليين',
  'activityCard.pattern.label': 'القاعدة النحوية',
  'activityCard.pattern.desc': 'تعرف على القواعد النحوية واستخدمها',
  'activityCard.function.label': 'اختبار',
  'activityCard.function.desc': 'اختبر فهمك للوظائف النحوية',
  'activityCard.controlled.label': 'التمرين المضبوط',
  'activityCard.controlled.desc': 'املأ الفراغات ورتب الجمل',
  'activityCard.writing.label': 'الكتابة الحرة',
  'activityCard.writing.desc': 'اكتب جملك الخاصة',
  'activityCard.listenWrite.label': 'استمع واكتب',
  'activityCard.listenWrite.desc': 'استمع واكتب ما تسمعه',
  'activityCard.mistake.label': 'تصحيح الأخطاء',
  'activityCard.mistake.desc': 'اعثر على الأخطاء وصححها',
  'activityCard.done.label': 'اكتمل!',
  'activityCard.done.desc': 'أنهيت هذا الدرس!',
  'activityCard.startBtn': 'ابدأ →',
  'activityCard.dismissHint': 'أو اضغط Enter',
  'activityCard.minutes': '~{min} دقيقة',

  // ── Instruction Banner ──
  'instructionBanner.label': 'تعليمات',

  // ── UI Builders ──
  'uiBuilders.completeUnitFirst': 'أكمل الوحدة {unit} أولاً.',
  'uiBuilders.completeLessonFirst': 'أكمل الدرس {lesson} أولاً.',

  // ── Grammar Helpers ──
  'helpers.articleNeeded': 'أداة التعريف مطلوبة!',
  'helpers.checkArticle': 'تحقق من أداة التعريف المطلوبة',
  'helpers.prepositionNeeded': 'حرف جر مطلوب هنا',
  'helpers.checkWordOrder': 'تحقق من ترتيب الكلمات',

  // ── App ──
  'app.resetConfirm': '⚠️ سيؤدي هذا إلى مسح جميع التقدم. هل تريد المتابعة؟',

  // ── UI Redesign ──
  'uiRedesign.instructionTitle': '💡 تعليمات',

  // ── Instruction Banner (Extended) ──
  'instructionBanner.audioBtn': '🔊 استمع',
  'instructionBanner.audioTitle': 'استمع إلى التعليمات',

  // ── Grammar PPP ──
  'grammarPpp.ccqHint': '🤔 فكر مرة أخرى...',
  'grammarPpp.correct': '✅ صحيح!',
  'grammarPpp.tryAgain': '❌ حاول مرة أخرى',

  // ── General UI ──
  'ui.loading': 'جار التحميل...',
  'ui.error': 'حدث خطأ',
  'ui.noData': 'لم يتم العثور على بيانات',
  'ui.score': 'النتيجة',
  'ui.progress': 'التقدم',
  'ui.of': 'من',
  'ui.or': 'أو',
  'ui.and': 'و',
  'ui.yes': 'نعم',
  'ui.no': 'لا',

  // ── Common Aliases (used by function-tile, grand-tile, unit-error-tile) ──
  'common.buttons.check': 'تحقق',
  'common.buttons.continue': 'استمر',
  'common.buttons.retry': 'أعد المحاولة',
  'common.labels.dataNotFound': 'لم يتم العثور على بيانات',
  'common.placeholders.writeHere': 'اكتب هنا...',

  // ── Function Tile (Subtasks) ──
  'functionTile.subtask1.title': 'المهمة 1: ربط الفئات',
  'functionTile.subtask1.instruction': 'اسحب العناصر إلى الفئة الصحيحة',
  'functionTile.subtask2.title': 'المهمة 2: مطابقة الجملة والوظيفة',
  'functionTile.subtask2.instruction': 'طابق كل جملة مع وظيفتها الصحيحة',
  'functionTile.subtask3.title': 'المهمة 3: استرجاع الوظائف المعاد تدويرها',
  'functionTile.subtask3.instruction': 'صنف الجمل حسب الوحدة الحالية أو السابقة',
  'functionTile.feedback.summaryComplete': '✓ اكتملت جميع المهام!',
  'functionTile.notSet': 'لم يتم تكوين مهام الوظيفة',

  // ── Error Detection Tile ──
  'errorDetectionTile.continueGrand': 'الانتقال إلى المهمة الكبرى',
  'errorDetectionTile.feedback.noQuestions': 'لا توجد أسئلة متاحة',
  'errorDetectionTile.feedback.someWrong': 'بعض الإجابات غير صحيحة.',
  'errorDetectionTile.options.correct': 'صحيح',
  'errorDetectionTile.options.incorrect': 'خطأ',

  // ── Grand Tile (Extended) ──
  'grandTile.samplesLabel': 'إجابات نموذجية:',
  'grandTile.feedback.tooShort': 'قصير جداً. اكتب {min} كلمة على الأقل.',
  'grandTile.feedback.requiredMissing': 'استخدم الكلمات المطلوبة التالية: {words}',

  // ── VCR Fallbacks ──
  'vcr.discoveryDefault': 'اقرأ الجملة واعثر على الكلمات المفتاحية',
  'vcr.fallbackDiscovery': 'اعثر على النمط في هذه الجملة',
  'vcr.fallbackFailure': 'ليس صحيحاً تماماً. حاول مرة أخرى.',
  'feedback.tryUsingTarget': 'حاول استخدام النمط المستهدف',

  // ── Dialogue Tile (Discovery) ──
  'dialogue.discoverPattern': '💡 اكتشف النمط',
  'dialogue.discoveryTitle': '💡 اكتشاف',
  'dialogue.stageLabel': 'المرحلة {stage}: {form}',
  'dialogue.audioTitle': 'استمع',

  // ── Pattern Tile (Extended) ──
  'pattern.examplesLabel': 'أمثلة:',

  // ── Listen-Write Tile (Extended) ──
  'listenWrite.noSentences': 'لا توجد جمل متاحة للإملاء.',
  'listenWrite.inputPlaceholder': 'اكتب الجملة التي تسمعها...',

  // ── Controlled Tile (Extended) ──
  'controlled.reorderInstruction': 'رتب الكلمات لتكوين جملة صحيحة:',
  'controlled.gapPlaceholder': 'اكتب الكلمة المفقودة...',
  'controlled.noItems': 'لا توجد عناصر تدريب متاحة.',

  // ── Function Tile (MCQ / Debug) ──
  'function.mcqTitle': '📝 فحص الوظيفة – MCQ',
  'function.checkResult': '✓ فحص الوظيفة: {correct}/{total} ({pct}%)',
  'function.noCheckItems': 'لم يتم تعيين عناصر فحص الوظيفة.',
  'function.contextLabel': '💬 سياق:',
  'function.conceptLabel': 'المهام الفرعية المفاهيمية (للقراءة فقط):',

  // ── UI Redesign (Extended) ──
  'uiRedesign.selectUnit': 'اختر الوحدة لعرض الدروس',
  'uiRedesign.lessonsAfterUnit': 'تحميل الدروس بعد اختيار الوحدة',
  'uiRedesign.stepIndicator': 'الخطوة {current} من {total}',
  'uiRedesign.completePrevUnit': 'أكمل الوحدة السابقة أولاً.',

  // ── Navigation (Extended) ──
  'nav.backButton': '← رجوع',

  // ── Vocab Tile (Navigation) ──
  'vocab.backToVocab': 'العودة إلى المفردات',
  'vocab.nextDialoguePractice': 'التالي: ممارسة الحوار',
  'vocab.dialogueNotFound': 'لم يتم العثور على حوار لهذا الدرس.',

  // ── Transformation Tile (Title) ──
  'transformation.tileTitle': 'تحويل النص — الشكل يستجيب للمعنى',

  // ── Unit Error Tile (Extended) ──
  'unitError.skipGrand': 'تخطي إلى المهمة الكبرى',
  'unitError.gapLabel': 'جملة {index}: {text}',
  'unitError.sentenceLabel': 'جملة {index}: {text}',
  'unitError.dataInvalid': 'لم يتم العثور على بيانات اكتشاف الأخطاء أو غير صالحة.',

  // ── UI ──
  'ui.selectLanguage': 'اختر لغتك',

  // ── Grammar PPP (Extended) ──
  'grammarPpp.tryAgainFormat': '❌ حاول مرة أخرى ({answer})',
  'grammarPpp.sentencePlaceholder': 'اكتب جملتك هنا...',
  'grammarPpp.buildPlaceholder': 'ابنِ جملتك هنا...',
  'grammarPpp.conversationPlaceholder': 'اكتب محادثتك هنا... (استخدم القواعد التي تعلمناها!)',
  'grammarPpp.greatJob': '🎉 عمل رائع!',
  'grammarPpp.submitSentence': 'إرسال الجملة',
  'grammarPpp.practiceConversation': 'ممارسة المحادثة',

  // ── Writing Tile (Extended) ──
  'writing.fallbackInstruction': 'اكتب جملتين بسيطتين على الأقل (استخدم كلمات الدرس).',

  // ── Grand Tile (Labels) ──
  'grand.finishUnit': 'إنهاء الوحدة',
  'grand.taskInstruction': 'أكمل مهمة الوحدة.',

  // ── Pattern (موسّع) ──
  'pattern.crossLangNote': 'ملاحظة عبر اللغات',

  // ── Grammar PPP (موسّع) ──
  'grammarPpp.completeBtn': 'إكمال ✅',
  'grammarPpp.nextBtn': 'التالي ➡',
  'grammarPpp.wellDoneSummary': 'أحسنت! لقد تدربت على نمط القواعد!',
  'grammarPpp.wordBankTitle': 'بنك الكلمات',
  'grammarPpp.yourSentences': 'جملك:',

  // ── Mistake (موسّع) ──
  'mistake.finishBtn': 'إنهاء',

  // ── Intro (تسميات tooltip بالإنجليزية) ──
  'intro.functionEnLabel': '(EN) ماذا ستتعلم: ',
  'intro.semanticEnLabel': '(EN) الموضوع: ',
  'intro.grammarEnLabel': 'البنية النحوية: ',
  'intro.notSetLabel': 'غير محدد',

  // ── Transformation (موسّع) ──
  'transformation.progressLabel': '{passed} / {total} مكتمل',

  // ── Writing (موسّع) ──
  'writing.checkConsoleMsg': 'تحقق من وحدة التحكم للتفاصيل. تحتاج إلى المزيد من الكلمات أو مفردات الدرس.',

  // ── الحوار (وضع الضغط) ──
  'dialogue.masteryChallenge': 'تحدي الإتقان — المحاولة الأخيرة',
  'dialogue.pressureReplay': 'إعادة الحوار — وضع الضغط',
  'dialogue.pressureDesc': 'يتم إعادة تشغيل نفس الحوار مع الصوت. يختفي النص بعد 800ملي ثانية — لديك ثانيتان لإنتاج كل سطر من الذاكرة.',
  'dialogue.vanish': 'اختفاء',
  'dialogue.deadline': 'المهلة',
  'dialogue.linesLabel': 'السطور',
  'dialogue.keyVocab': '📚 المفردات الرئيسية:',
  'dialogue.formA': 'الشكل A',
  'dialogue.formB': 'الشكل B',
  'dialogue.fallbackTitle': 'ممارسة الحوار',

  // ── تمارين المفردات ──
  'vocabExercise.jumbleTitle': '🧩 <strong>خلط</strong> — اضغط على الكلمات بالترتيب الصحيح',
  'vocabExercise.checkAnswer': '✓ تحقق من الإجابة',
  'vocabExercise.correct': '✓ صحيح!',
  'vocabExercise.tryAgain': '✗ حاول مرة أخرى',
  'vocabExercise.trapTitle': '🪤 <strong>فخ</strong> — اكتشف الخطأ',
  'vocabExercise.showExplanation': '🔍 عرض التفسير',
  'vocabExercise.explanationShown': '✓ تم عرض التفسير',
  'vocabExercise.scratchTitle': '🎯 <strong>خدش</strong> — اضغط لكشف الكلمات المخفية',

  // ── بلاط الوظيفة ──
  'function.mcqInstruction': 'حدد الوظيفة النحوية الصحيحة لكل جملة. مرر على الخيارات لرؤية الأمثلة.',
  'function.tasksTitle': 'المهام الوظيفية',
  'function.passThreshold': 'أكمل 3 مهام (≥66٪).',
  'function.patternsLabel': 'الأنماط:',
  'function.sentencesLabel': 'الجمل:',
  'function.optionsLabel': 'الخيارات: ',
  'function.allCompleted': '✓ اكتملت جميع المهام!',
  'function.failPrefix': '✗ فحص الوظيفة: ',
  'function.atLeast66': 'يجب 66٪ على الأقل',

  // ── Grammar PPP (إكمال) ──
  'grammarPpp.congratulations': 'تهانينا!',
  'grammarPpp.completedLesson': 'لقد أكملت درس قواعد PPP بنجاح!',
  'grammarPpp.finalScore': 'النتيجة النهائية: {score} ⭐',
  'grammarPpp.closeContinue': 'إغلاق ومتابعة',
  'grammarPpp.goodSentence': '✓ جملة جيدة!',
  'grammarPpp.writeLonger': 'اكتب جملة أطول',
  'grammarPpp.excellentConv': 'محادثة ممتازة! لقد استخدمت القواعد بشكل صحيح.',
  'grammarPpp.allCorrectDrag': '🎉 كلها صحيحة!',
  'grammarPpp.timelineCorrect': '🎉 صحيح! دعنا نرى في الجدول الزمني...',

  // ── بلاط المفردات ──
  'vocab.reviewNow': '🔥 راجع الآن',
  'vocab.dueTomorrow': '⏱ غدًا',
  'vocab.sandwichDesc': 'اقرأ الحوار — اضغط على السطور المميزة لتعلم المفردات',

  // ── الاستماع والكتابة ──
  'listenWrite.listenBtn': 'استمع',

  // ── عارض بطاقات المفردات ──
  'vcr.correctWellDone': '— صحيح! أحسنت!',

  // ── مراقب (تلميحات) ──
  'controlled.hintStartsWith': '💡 تلميح: يبدأ بـ "{letter}"...',
  'controlled.hintWordLength': '💡 تلميح: طول الكلمة {length} أحرف.',
  'controlled.hintCheckSpelling': '💡 تلميح: تحقق من الإملاء.',
  'controlled.hintFirstWord': '💡 تلميح: الكلمة الأولى يجب أن تكون "{word}".',
  'controlled.hintLastWord': '💡 تلميح: الكلمة الأخيرة يجب أن تكون "{word}".',
  'controlled.hintMiddleWords': '💡 تلميح: تحقق من الكلمات الوسطى.',

  // ── مفردات (SRS) ──
  'vocab.nextDue': '✓ التالي: {date}',
  'vocab.linesMastered': '{mastered} من {total} سطور متقنة',

  // ── تنقل ──
  'nav.breadcrumb': '{unit} · الدرس {lesson}',

  // ── حوار ──
  'dialogue.noticeDifference': 'لاحظ الفرق',

  // ── لعبة أنواع الكلمات ──
  'posGame.wordTypes': 'أنواع الكلمات:',
  'posGame.score': 'النتيجة: {score}',
  'posGame.answer': 'الإجابة:',
  'posGame.retry': 'حاول مرة أخرى',
  'posGame.nextWord': 'الكلمة التالية',
  'posGame.continue': 'متابعة',
  'posGame.yourScore': 'نتيجتك:',
  'posGame.percentCorrect': 'أجبت بشكل صحيح {percent}%!',
  'posGame.close': 'إغلاق',

  // ── النمط (علامات تبويب) ──
  'pattern.interactivePPP': 'درس PPP تفاعلي',
  'pattern.patternSpotting': '📍 اكتشاف النمط',
  'pattern.meaningTab': '💡 المعنى',
  'pattern.compareTab': '🔄 المقارنة والملاحظة',
  'pattern.formRulesTab': '📝 قواعد الشكل',

  // ── المفردات (موسع) ──
  'vocab.allCards': '📚 جميع بطاقات المفردات ({count})',
  'vocab.tapToReview': 'اضغط للمراجعة',
  'vocab.rePractice': 'أعد ممارسة هذه البطاقة',
  'vocab.cardsNotLoaded': 'لم يتم تحميل بطاقات المفردات',
  'vocab.cardsNotAvailable': 'بطاقات المفردات التفاعلية غير متوفرة في هذا الإصدار.',

  // ── مراقب (موسع) ──
  'controlled.translatePrefix': 'ترجم: ',
  'controlled.repetitionPrefix': 'تكرار: ',

  // ── إتمام (موسع) ──
  'done.points': 'نقاط',

  // ── خطأ (موسع) ──
  'mistake.locked': '(مقفل)',

  // ── ممارسة الحوار ──
  'dialoguePractice.subtitle': '"لماذا هذا الشكل؟"',

  // ── الاستماع والكتابة (موسع) ──
  'listenWrite.skipTeacher': '🎓 تخطي (معلم)',

  // ── بناء الواجهة (موسع) ──
  'uiBuilders.lockedUnit': '🔒 مقفل: أكمل الوحدة السابقة أولاً',
  'uiBuilders.lockedLesson': '🔒 مقفل',

  // ── قواعد PPP (data-translation) ──
  'grammarPpp.clickWordAction': 'انقر على الكلمة التي تظهر الفعل!',
  'grammarPpp.foundPattern': 'لقد وجدت النمط!',
  'grammarPpp.nowOrEveryDay': 'هل هذا يحدث الآن أم كل يوم؟',
  'grammarPpp.whenDoesHappen': 'متى يحدث هذا؟',
  'grammarPpp.dragMarker': 'اسحب العلامة لتظهر متى يحدث الفعل',
  'grammarPpp.quickCheck': 'فحص سريع للفهم',

  // ── تمارين المفردات (موسع) ──
  'vocabExercise.fixLabel': 'التصحيح:',

  // ── وظيفة (موسع) ──
  'function.subtaskPrefix': 'المهمة الفرعية ',

  // ── خطأ (data-translation) ──
  'mistake.explanation': 'شرح',

  // ── قواعد PPP (التقدم/الخط الزمني) ──
  'grammarPpp.foundProgress': '{found} / {total} تم العثور عليه',
  'grammarPpp.timelineSuccess': '🎉 صحيح! هذا يحدث الآن!',

  // ── النمط (احتياطي) ──
  'pattern.goalLabel': 'الهدف:',
  'pattern.commonRuleQuestion': 'ما هي القاعدة المشتركة في هذه الجمل؟',
  'pattern.tapImportantDT': '👆 انقر على <u>الكلمات المهمة</u> في الجمل أدناه!',
  'pattern.noticeStructureHint': '💡 لاحظت التركيب؟ لنتعلم القاعدة.',
  'pattern.findImportantDT': '💡 جد الكلمات المهمة، ثم نرى القاعدة.',

  // ── قواعد PPP (التنقل/التمرين) ──
  'grammarPpp.previousBtn': '⬅ السابق',
  'grammarPpp.scoreLabel': 'النتيجة:',
  'grammarPpp.nextStepBtn': 'التالي ➡',
  'grammarPpp.presentPhase': 'Present',
  'grammarPpp.practicePhase': 'Practice',
  'grammarPpp.producePhase': 'Produce',
  'grammarPpp.presentPhaseUz': 'تقديم',
  'grammarPpp.practicePhaseUz': 'تمرين',
  'grammarPpp.producePhaseUz': 'إنتاج',
  'grammarPpp.checkSentence': 'تحقق',
  'grammarPpp.dragInstruction': 'اسحب أو انقر الكلمات إلى المكان الصحيح!',
  'grammarPpp.checkAllBtn': '🔍 تحقق من الكل',
  'grammarPpp.wordBankLabel': 'الكلمات:',

  // ── المفردات (وضع الساندويتش) ──
  'vocab.nextDialogueComplete': 'التالي: الحوار ✓',
  'vocab.nextPatternComplete': 'التالي: النمط ✓',
  'vocab.sandwichTitle': 'الخطوة 2 – الحوار (ساندويتش)',
  'vocab.scriptLabel': 'النص:',
  'vocab.fluencyFull': 'كامل',
  'vocab.fluencyFaded': 'باهت',
  'vocab.fluencyBlind': 'أعمى',
  'vocab.contextOnly': 'سياق فقط — لا مفردات لهذا السطر',
  'vocab.clickToLearn': 'انقر أو اضغط Enter لتعلم مفردات هذا السطر',
  'vocab.wordsLearned': '✅ تم تعلم {count} كلمة',
  'vocab.wordsToLearn': '📝 {count} كلمة للتعلم',

  // ── إعادة تصميم الواجهة ──
  'uiRedesign.learnEnglish': 'تعلم الإنجليزية',
  'uiRedesign.unitBreadcrumb': 'الوحدة {num}',
  'uiRedesign.lessonBreadcrumb': 'الدرس {num}',

  // ── بناء الواجهة ──
  'uiBuilders.unitLabel': '📚 الوحدة {num}: {name}',
  'uiBuilders.lessonLabel': 'الدرس {num}: {name}',

  // ── النمط (القالب) ──
  'pattern.templateLabel': 'قالب النمط: ',

  // ── تعليمات الأنشطة ──
  'instr.intro.icon': '📋',
  'instr.intro.text': 'اقرأ ماذا ستتعلم في هذا الدرس واستعد.',
  'instr.intro.pairWork': '',

  'instr.vocab.icon': '📚',
  'instr.vocab.text': 'اضغط على كل بطاقة. استمع للكلمة، انظر للصورة، وتدرب. أكمل المراحل الست.',
  'instr.vocab.pairWork': '👥 تناوب مع شريكك في فتح البطاقات. واحد يقول الكلمة، الآخر يترجم.',

  'instr.dialogue.icon': '💬',
  'instr.dialogue.text': 'استمع واقرأ الحوار. 3 مراحل: النص الكامل → النص الباهت → بدون نص.',
  'instr.dialogue.pairWork': '👥 واحد يأخذ دور "أ"، الآخر دور "ب". تدرب على الحوار فعلياً.',

  'instr.pattern.icon': '🔍',
  'instr.pattern.text': 'تعلم القاعدة. اقرأ الأمثلة، اكتشف النمط، واضغط "فهمت".',
  'instr.pattern.pairWork': '👥 اقرأ الأمثلة بصوت عالٍ لشريكك. اشرحوا القاعدة لبعضكم.',

  'instr.function.icon': '🎯',
  'instr.function.text': 'أكمل المهام: طابق العناصر أو اختر الإجابة الصحيحة.',
  'instr.function.pairWork': '👥 واحد يختار العنصر، الآخر يضعه في المكان الصحيح.',

  'instr.controlled.icon': '✏️',
  'instr.controlled.text': 'تدرب: املأ الفراغات ورتب الكلمات. يجب 80% على الأقل.',
  'instr.controlled.pairWork': '👥 اعملوا معاً — واحد يقرأ الجملة، الآخر يجد الإجابة.',

  'instr.writing.icon': '📝',
  'instr.writing.text': 'اكتب جملاً باستخدام الكلمات الجديدة. استخدم على الأقل العدد المطلوب.',
  'instr.writing.pairWork': '👥 كل واحد يكتب جملاً، ثم راجعوا عمل بعضكم.',

  'instr.listenWrite.icon': '🎧',
  'instr.listenWrite.text': 'استمع جيداً واكتب ما تسمع. يمكنك تشغيل الصوت عدة مرات.',
  'instr.listenWrite.pairWork': '👥 واحد يكتب، الآخر يراجع. ثم تبادلوا.',

  'instr.mistake.icon': '🔎',
  'instr.mistake.text': 'اعثر على الخطأ وتعلم الشكل الصحيح. اقرأ التفسير لكل خطأ.',
  'instr.mistake.pairWork': '👥 واحد يقرأ الجملة الخاطئة، الآخر يجد الخطأ ويفسر.',

  'instr.done.icon': '🎉',
  'instr.done.text': 'أكملت الدرس! شاهد نتيجتك وانتقل للدرس التالي.',
  'instr.done.pairWork': '',

  'instr.unitError.icon': '📊',
  'instr.unitError.text': 'راجع أخطاء الوحدة. اعثر على الخطأ في كل جملة وصححه.',
  'instr.unitError.pairWork': '👥 تناوبوا في مراجعة الجمل.',

  'instr.grand.icon': '🏆',
  'instr.grand.text': 'التمرين الكبير: اكتب إجابة أطول حسب التعليمات. استخدم كل الكلمات والقواعد.',
  'instr.grand.pairWork': '👥 ناقشوا واكتبوا الإجابة معاً.',

  'instr.repractice.icon': '🔄',
  'instr.repractice.text': 'أعد تدريب الحوار. املأ الكلمات الناقصة — يصعب كل مرحلة.',
  'instr.repractice.pairWork': '👥 واحد يقرأ سطر السؤال، الآخر يملأ سطر الإجابة.',
};

export default AR;
