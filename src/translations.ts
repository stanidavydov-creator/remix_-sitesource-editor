export interface TranslationSet {
  // Navigation / Common
  backToStudio: string;
  applyNow: string;
  langName: string;

  // Hero Section
  heroSubtitle: string;
  heroTitle1: string;
  heroTitle2: string;
  heroVibe: string;
  badgeWeeks: string;
  badgeWeeksSub: string;
  badgePlaces: string;
  badgePlacesSub: string;
  badgeAge: string;
  badgeAgeSub: string;

  // Curriculum Section
  currTag: string;
  currTitle: string;
  currSub: string;
  currStep1Num: string;
  currStep1Title: string;
  currStep1Desc: string;
  currStep2Num: string;
  currStep2Title: string;
  currStep2Desc: string;
  currStep3Num: string;
  currStep3Title: string;
  currStep3Desc: string;

  // Instructor Section
  instTag: string;
  instName: string;
  instTitle: string;
  instBio1: string;
  instBio2: string;
  instPerfTitle: string;
  instQuote: string;

  // Testimonials
  testTag: string;
  testTitle: string;
  test1Text: string;
  test1Author: string;
  test1Loc: string;
  test1Sub: string;
  test2Text: string;
  test2Author: string;
  test2Loc: string;
  test2Sub: string;

  // Admission Section
  admTag: string;
  admTitle: string;
  admBoxTitle: string;
  admBoxDesc: string;
  admStartLabel: string;
  admStartValue: string;
  admLocLabel: string;
  admLocValue: string;
  admTuitionLabel: string;
  admTuitionPrice: string;
  admTuitionCurrency: string;
  admTuitionSub: string;
  admPaymentLabel: string;
  admPaymentValue: string;
  admBtnApply: string;

  // Venue Section
  venueTag: string;
  venueTitle: string;
  venueScoutTitle: string;
  venueScoutText: string;
  venueMailBtn: string;
  venueWaBtn: string;

  // Footer Section
  footerTag: string;
  footerDesc: string;
  footerEmail: string;
  footerCoordinator: string;
  footerCopyright: string;

  // Apply Form
  formTitle: string;
  formSub: string;
  formSubmittedTitle: string;
  formSubmittedDesc: string;
  formSubmittedNotice: string;
  formNextStep: string;
  formSendWaDemo: string;
  formWaNotice: string;
  formGoBackEdit: string;

  // Form Sections & Fields
  formSec1Num: string;
  formSec1Tag: string;
  formSec1Title: string;
  formSec1Sub: string;
  formLabelName: string;
  formLabelAge: string;
  formLabelEmail: string;
  formLabelPhone: string;

  formSec2Num: string;
  formSec2Tag: string;
  formSec2Title: string;
  formTrackGroupTitle: string;
  formTrackGroupDesc: string;
  formTrackIndivTitle: string;
  formTrackIndivDesc: string;
  formGroupBackupLabel: string;
  formGroupBackupDesc: string;
  formIndivAvailLabel: string;
  formIndivAvailPlaceholder: string;

  formSec3Num: string;
  formSec3Tag: string;
  formSec3Title: string;
  formLabelExp: string;
  formLabelExpPlaceholder: string;
  formExpNone: string;
  formExpSelf: string;
  formExpChoir: string;
  formExpPrivate: string;
  formExpCons: string;
  formLabelNotation: string;
  formLabelNotationPlaceholder: string;
  formNotationYes: string;
  formNotationLittle: string;
  formNotationNo: string;
  formLabelVoiceType: string;
  formVoiceAssess: string;
  formLabelGoals: string;
  formGoalsPlaceholder: string;

  formSec4Num: string;
  formSec4Tag: string;
  formSec4Title: string;
  formAuditionDesc: string;
  formAuditionStep1: string;
  formAuditionStep2: string;
  formAuditionStep3: string;
  formAuditionStep4: string;
  formWaDispatchLabel: string;
  formWaRecipient: string;
  formWaBtnSend: string;

  formSec5Num: string;
  formSec5Tag: string;
  formSec5Title: string;
  formConfirmRecording: string;
  formConfirmRoster: string;
  formQuote: string;
  formBtnSubmit: string;
  formSubmitNotice: string;

  // Days Translation
  dayMonday: string;
  dayTuesday: string;
  dayWednesday: string;
  dayThursday: string;
  dayFriday: string;
  daySaturday: string;
  daySundayOnly: string;
}

export const translations: Record<'en' | 'ru' | 'he', TranslationSet> = {
  en: {
    backToStudio: "Back to Studio Overview",
    applyNow: "Apply Now",
    langName: "Русский",

    // Hero Section
    heroSubtitle: "Lod &middot; Tel Aviv &middot; Autumn 2026",
    heroTitle1: "Vocal Studio",
    heroTitle2: "Stanislav Davydov",
    heroVibe: "Classical voice training for those committed to the art",
    badgeWeeks: "10",
    badgeWeeksSub: "Weeks",
    badgePlaces: "10",
    badgePlacesSub: "Total Places",
    badgeAge: "16-36",
    badgeAgeSub: "Age",

    // Curriculum Section
    currTag: "The Curriculum",
    currTitle: "Structure of Sessions",
    currSub: "Weekly commitment: 3–4 hours. Each session is an interactive masterclass combining intensive work with the teacher at the piano and observing the work of peers.",
    currStep1Num: "01",
    currStep1Title: "Individual Work",
    currStep1Desc: "Intensive warm-up and performance of arias – 20 minutes. The teacher fine-tunes your breathing and articulation through verbal cues and demonstration, offering varied exercises to overcome voice production blocks.",
    currStep2Num: "02",
    currStep2Title: "Vocal Analysis",
    currStep2Desc: 'Active listening – 1-3 hours. While one singer works with the voice, other participants work with their "ears" and analyze which techniques the maestro uses to correct specific vocal faults.',
    currStep3Num: "03",
    currStep3Title: "Homework",
    currStep3Desc: "Closing remarks from the maestro, interactive discussion of key vocal insights and personal assignments for the week. Optional mini-concert among peers.",

    // Instructor Section
    instTag: "Your Instructor",
    instName: "Stanislav Davydov",
    instTitle: "Operatic Bass & Vocal Pedagogue",
    instBio1: "Vocal pedagogue and performing opera bass with over 15 years of teaching practice and extensive international stage experience. Specializes in functional voice diagnosis: identifying muscle tension, breath support issues, and resonance displacement.",
    instBio2: "Trained in the Russian-Italian bel canto tradition under Maestro Leonid Zimnenko (famed soloist of the Bolshoi Theater), with subsequent applied professional experience across five countries.",
    instPerfTitle: "Selected Live Performances & Masterclasses:",
    instQuote: "I share my extensive experience at a price I deliberately keep accessible because I want to work with those who are truly passionate about this art.",

    // Testimonials
    testTag: "Testimonials",
    testTitle: "What Singers Say",
    test1Text: "«I came to Stanislav one year before my Gnessin entrance exam. I was terrified of my top register. He rebuilt my breath support from zero and taught me to trust my passaggio. I walked into that audition room calm and confident. And I got in!»",
    test1Author: "Kristina P.",
    test1Loc: "Moscow, Russia",
    test1Sub: "Graduate of the Gnessin Russian Academy of Music",
    test2Text: "«Before studying with Stanislav, I sang technically correctly but too safely. He pushed me to take risks with vocal colours and dynamics I didn't even know existed. Three months later, I won first prize at the competition. He does not flatter you — he builds your voice professionally.»",
    test2Author: "Li Wei",
    test2Loc: "Tianjin, China",
    test2Sub: "Graduate of the Tianjin Conservatory of Music & 1st Prize Winner of the Tianjin Lace Vocal Competition",

    // Admission Section
    admTag: "Admission Criteria",
    admTitle: "Enrollment & Audition",
    admBoxTitle: "Audition Protocol",
    admBoxDesc: "You are required to send a short vocal recording of any classical aria or art song. The studio is limited to the ten strongest committed voices.",
    admStartLabel: "Schedule:",
    admStartValue: "Starts September 2, then every Wednesday from 17:00. 10 weeks total",
    admLocLabel: "Location:",
    admLocValue: "Hativat Yiftah, 7, Lod",
    admTuitionLabel: "Complete Course Tuition",
    admTuitionPrice: "1,500",
    admTuitionCurrency: "ILS",
    admTuitionSub: "Comprehensive 10-week masterclass sequence. No hidden charges.",
    admPaymentLabel: "Payment Procedure",
    admPaymentValue: "A deposit of 150 ILS is paid in advance; the remaining balance is due within a week after the first lesson. This period allows you to make your final decision.",
    admBtnApply: "Submit Application",

    // Venue Section
    venueTag: "Cooperation",
    venueTitle: "Acoustic Venue Scouting",
    venueScoutTitle: "We are actively scouting an alternative acoustic environment in Tel Aviv for the upcoming masterclass cycle.",
    venueScoutText: "If you have a verified recommendation or represent a venue with a grand piano, please get in touch with us.",
    venueMailBtn: "Suggest Venue via Email",
    venueWaBtn: "WhatsApp Coordinator",

    // Footer Section
    footerTag: "Autumn 2026",
    footerDesc: "Providing uncompromising vocal excellence standards.",
    footerEmail: "Email:",
    footerCoordinator: "WhatsApp Coordinator:",
    footerCopyright: "Stanislav Davydov's Vocal Studio. All rights reserved.",

    // Apply Form
    formTitle: "Audition Application",
    formSub: "Complete the form below to specify your desired classical training track, then send your short vocal audition voice note via WhatsApp. We review all submittals manually.",
    formSubmittedTitle: "Email Compiled Successfully",
    formSubmittedDesc: "Your application data file has been successfully prepared. A new email has been created in your mail client. Please open and click SEND to finalize your submission!",
    formSubmittedNotice: "If the mail window didn't open automatically, send a manual email with details to stanidavydov@gmail.com.",
    formNextStep: "Next step:",
    formSendWaDemo: "Send vocal demo via WhatsApp",
    formWaNotice: "Attach your name to the recording.",
    formGoBackEdit: "Go back & edit application fields",

    // Sections
    formSec1Num: "1",
    formSec1Tag: "Section One",
    formSec1Title: "Your Profile",
    formSec1Sub: "Provide your contact details below so we know how to reply to you.",
    formLabelName: "Full Name",
    formLabelAge: "Age",
    formLabelEmail: "Email address",
    formLabelPhone: "WhatsApp Phone Number",

    formSec2Num: "2",
    formSec2Tag: "Section Two",
    formSec2Title: "Voice Path",
    formTrackGroupTitle: "Group Masterclass",
    formTrackGroupDesc: "Wednesdays &bull; <a href=\"https://maps.app.goo.gl/NMWsWFQz1cDwq7816\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-gold hover:text-gold-light underline transition font-medium\">Hativat Yiftah, 7, Lod</a> &bull; 10-week academy program &bull; Selected by vocal audition ranking.",
    formTrackIndivTitle: "Individual Lessons",
    formTrackIndivDesc: "Individual coaching with an accompanist, 45 minutes. 400 ILS per lesson",
    formGroupBackupLabel: "If the main group (Wednesdays) is full, which other backup days can work for you?",
    formGroupBackupDesc: "Helps us assign you to parallel groups.",
    formIndivAvailLabel: "Vocal Coach Calendar &bull; Weekly Availability",
    formIndivAvailPlaceholder: "e.g., weekday evenings after 5 PM, or Friday mornings...",

    formSec3Num: "3",
    formSec3Tag: "Section Three",
    formSec3Title: "Voice background",
    formLabelExp: "Prior Vocal Experience",
    formLabelExpPlaceholder: "Select experience level",
    formExpNone: "None — beginner",
    formExpSelf: "Self-taught",
    formExpChoir: "Choir experience",
    formExpPrivate: "Private lessons",
    formExpCons: "Music College / Conservatory",
    formLabelNotation: "Do you read sheet music (sing from notes)?",
    formLabelNotationPlaceholder: "Select response",
    formNotationYes: "Yes",
    formNotationLittle: "A little / With difficulty",
    formNotationNo: "No",
    formLabelVoiceType: "Voice Type / Register (Optional)",
    formVoiceAssess: "I prefer to be assessed / Don't know",
    formLabelGoals: "What are your personal targets for this course?",
    formGoalsPlaceholder: "Tell us why you wish to study classical bel canto, or previous work you've focused on...",

    formSec4Num: "4",
    formSec4Tag: "Section Four",
    formSec4Title: "If you do not have a ready voice recording or a prepared song:",
    formAuditionDesc: "Send a short acoustic voice recording:",
    formAuditionStep1: "Find a silent location and launch your telephone recorder or microphone.",
    formAuditionStep2: "Sing a simple ascending and descending vocal scale on any vowel sound.",
    formAuditionStep3: "Complete with 30 seconds of any song you choose — performed purely a cappella (no background tracks).",
    formAuditionStep4: "State your name and last name at the beginning of the recording so we easily identify your application!",
    formWaDispatchLabel: "Current Whatsapp Dispatch",
    formWaRecipient: "Recipient:",
    formWaBtnSend: "Send demo voice note",

    formSec5Num: "5",
    formSec5Tag: "Section Five",
    formSec5Title: "Placement Agreement",
    formConfirmRecording: "I agree to send my voice recording demo via the WhatsApp link above.",
    formConfirmRoster: "I understand that placement offers require reply confirmation within 48 hours to secure a roster spot.",
    formQuote: "\"You have the fire, I have the tools. Let's work.\"",
    formBtnSubmit: "Submit Application",
    formSubmitNotice: "Clicking compiles an email addressed directly to stanidavydov@gmail.com. Review and click send, then transmit your WhatsApp recording above!",

    // Days representation
    dayMonday: "Monday",
    dayTuesday: "Tuesday",
    dayWednesday: "Wednesday",
    dayThursday: "Thursday",
    dayFriday: "Friday",
    daySaturday: "Saturday",
    daySundayOnly: "Sunday"
  },
  ru: {
    backToStudio: "Назад к обзору Студии",
    applyNow: "Подать заявку",
    langName: "English",

    // Hero Section
    heroSubtitle: "Лод &middot; Тель-Авив &middot; Осень 2026",
    heroTitle1: "Вокальная студия",
    heroTitle2: "Станислава Давыдова",
    heroVibe: "Классическое вокальное обучение для преданных искусству",
    badgeWeeks: "10",
    badgeWeeksSub: "Недель",
    badgePlaces: "10",
    badgePlacesSub: "Мест всего",
    badgeAge: "16-36",
    badgeAgeSub: "Возраст",

    // Curriculum Section
    currTag: "Программа обучения",
    currTitle: "Структура занятий",
    currSub: "Еженедельная занятость: 3–4 часа. Каждое занятие – это интерактивный мастер-класс, сочетающий в себе интенсивную работу с педагогом у рояля и наблюдение за работой коллег.",
    currStep1Num: "01",
    currStep1Title: "Индивидуальная работа",
    currStep1Desc: "Интенсивная распевка и исполнение арий – 20 минут. Педагог детально настраивает дыхание и артикуляцию с помощью замечаний и показа, предлагая разнообразные упражнения для преодоления трудностей звукообразования.",
    currStep2Num: "02",
    currStep2Title: "Вокальный анализ",
    currStep2Desc: 'Активное слушание – 1-3 часа. Пока один певец работает голосом, остальные работают "ушами" и анализируют какие приемы использует маэстро для исправления тех или иных ошибок.',
    currStep3Num: "03",
    currStep3Title: "Домашнее задание",
    currStep3Desc: "Финальное слово маэстро, интерактивное обсуждение ключевых вокальных инсайтов и персональные задания для работы на предстоящую неделю. Опционально мини-концерт в кругу коллег.",

    // Instructor Section
    instTag: "Ваш наставник",
    instName: "Станислав Давыдов",
    instTitle: "Оперный бас и вокальный педагог",
    instBio1: "Вокальный педагог и концертирующий оперный бас с более чем 15 годами преподавательской практики и обширным опытом работы на международной музыкальной сцене. Специализируется на функциональной диагностике голоса: выявлении мышечных зажимов, нарушений в управлении певческим дыханием и смещения резонаторных фокусов.",
    instBio2: "Обучался канонам русско-итальянской школы бельканто у маэстро Леонида Зимненко (выдающегося солиста Большого театра), с последующей профессиональной практикой на сценах пяти стран мира.",
    instPerfTitle: "Записи выступлений и мастер-классов:",
    instQuote: "Я делюсь своим обширным опытом по цене, которую сознательно держу доступной, потому что хочу работать с теми, кто действительно горит этим делом.",

    // Testimonials
    testTag: "Отзывы",
    testTitle: "Что говорят ученики",
    test1Text: "«Я пришла к Станиславу за год до поступления в Гнесинку. Я безумно боялась своего верхнего регистра. Он перестроил моё дыхание с нуля и научил доверять переходным нотам. Я зашла на прослушивание абсолютно спокойной и уверенной. И я поступила!»",
    test1Author: "Кристина П.",
    test1Loc: "Москва, Россия",
    test1Sub: "Выпускница Российской академии музыки им. Гнесиных",
    test2Text: "«До занятий со Станиславом я пел технически правильно, но слишком осторожно. Он заставил меня рисковать с красками звука и динамикой, о существовании которых я даже не подозревал. Через три месяца я выиграл I премию на конкурсе. Он не льстит вам — он строит ваш голос профессионально.»",
    test2Author: "Ли Вэй",
    test2Loc: "Тяньцзинь, Китай",
    test2Sub: "Выпускник Тяньцзиньской консерватории & Лауреат I премии конкурса Tianjin Lace",

    // Admission Section
    admTag: "Условия приёма",
    admTitle: "Набор и прослушивание",
    admBoxTitle: "Регламент прослушивания",
    admBoxDesc: "Требуется направить короткую демо-запись любой классической арии или романса. В студию зачисляются только 10 лучших голосов.",
    admStartLabel: "Расписание:",
    admStartValue: "Начало 2 сентября, далее каждую среду с 17:00. Всего 10 недель",
    admLocLabel: "Место проведения:",
    admLocValue: "Хативат Ифтах, 7, Лод",
    admTuitionLabel: "Полная стоимость курса",
    admTuitionPrice: "1,500",
    admTuitionCurrency: "ILS",
    admTuitionSub: "Комплексный 10-недельный цикл мастер-классов. Никаких скрытых сборов.",
    admPaymentLabel: "Порядок оплаты",
    admPaymentValue: "Предоплата 150 шекелей вносится заранее, оставшаяся часть платежа — в течение недели после первого занятия. Это время для принятия окончательного решения.",
    admBtnApply: "Подать заявку",

    // Venue Section
    venueTag: "Сотрудничество",
    venueTitle: "Поиск акустического зала",
    venueScoutTitle: "Мы ведём активный поиск альтернативной площадки в Тель-Авиве для проведения предстоящего цикла мастер-классов.",
    venueScoutText: "Если вы можете порекомендовать подходящую студию или представляете площадку с роялем, пожалуйста, свяжитесь с нами.",
    venueMailBtn: "Предложить площадку по Email",
    venueWaBtn: "Написать координатору",

    // Footer Section
    footerTag: "Осень 2026",
    footerDesc: "Предоставление бескомпромиссных стандартов вокального мастерства.",
    footerEmail: "Email:",
    footerCoordinator: "Координатор по WhatsApp:",
    footerCopyright: "Вокальная студия Станислава Давыдова. Все права защищены.",

    // Apply Form
    formTitle: "Заявка на прослушивание",
    formSub: "Заполните анкету ниже, выбрав интересующий формат обучения, а затем отправьте короткую вокальную запись через WhatsApp. Каждая заявка рассматривается лично маэстро.",
    formSubmittedTitle: "Письмо на Email сформировано",
    formSubmittedDesc: "Файл с вашими анкетными данными успешно подготовлен. В вашем почтовом приложении создано новое письмо. Пожалуйста, откройте его и нажмите кнопку «ОТПРАВИТЬ», чтобы завершить отправку анкеты!",
    formSubmittedNotice: "Если окно почты не открылось автоматически, отправьте вручную ваше ФИО и ответы на адрес stanidavydov@gmail.com.",
    formNextStep: "Следующий шаг:",
    formSendWaDemo: "Отправить вокальное демо в WhatsApp",
    formWaNotice: "Прикрепите ваше имя к сообщению с записью.",
    formGoBackEdit: "Вернуться назад и скорректировать анкету",

    // Sections
    formSec1Num: "1",
    formSec1Tag: "Раздел первый",
    formSec1Title: "Ваш профиль",
    formSec1Sub: "Пожалуйста, предоставьте ваши актуальные контакты для обратной связи.",
    formLabelName: "Имя и Фамилия",
    formLabelAge: "Возраст",
    formLabelEmail: "Электронная почта",
    formLabelPhone: "Номер телефона WhatsApp",

    formSec2Num: "2",
    formSec2Tag: "Раздел второй",
    formSec2Title: "Формат обучения",
    formTrackGroupTitle: "Групповой мастер-класс",
    formTrackGroupDesc: "По средам &bull; <a href=\"https://maps.app.goo.gl/NMWsWFQz1cDwq7816\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-gold hover:text-gold-light underline transition font-medium\">Хативат Ифтах, 7, Лод</a> &bull; 10-недельная академическая программа &bull; Зачисление по результатам аудио-отбора.",
    formTrackIndivTitle: "Индивидуальные уроки",
    formTrackIndivDesc: "Индивидуальные занятия с концертмейстером по 45 минут. 400 шек за урок",
    formGroupBackupLabel: "Если основная группа (по средам) будет заполнена, какие ещё дни недели вам подходят?",
    formGroupBackupDesc: "Это поможет подобрать вам параллельную учебную группу.",
    formIndivAvailLabel: "График коуча &bull; Удобное для вас время",
    formIndivAvailPlaceholder: "например: вечерами в будние после 17:00, либо по утрам в пятницу...",

    formSec3Num: "3",
    formSec3Tag: "Раздел третий",
    formSec3Title: "Ваш вокальный опыт",
    formLabelExp: "Предыдущий вокальный опыт",
    formLabelExpPlaceholder: "Выберите уровень подготовки",
    formExpNone: "Нет — новичок",
    formExpSelf: "Самоучка",
    formExpChoir: "Опыт пения в хоре",
    formExpPrivate: "Частные уроки",
    formExpCons: "Музыкальный колледж / Консерватория",
    formLabelNotation: "Умеете ли вы читать с листа (петь по нотам)?",
    formLabelNotationPlaceholder: "Выберите вариант ответа",
    formNotationYes: "Да",
    formNotationLittle: "Приблизительно / С трудом",
    formNotationNo: "Нет",
    formLabelVoiceType: "Певческий голос / Регистр (Опционально)",
    formVoiceAssess: "Предпочитаю определить на прослушивании / Не знаю",
    formLabelGoals: "Каковы ваши личные вокальные цели в рамках курса?",
    formGoalsPlaceholder: "Расскажите, почему вы хотите овладеть классическим искусством бельканто, или о произведениях, над которыми вы работали ранее...",

    formSec4Num: "4",
    formSec4Tag: "Раздел четвертый",
    formSec4Title: "Если нет готовой аудиозаписи или подготовленной песни:",
    formAuditionDesc: "Пришлите короткую акустическую аудиозапись:",
    formAuditionStep1: "Найдите тихое помещение и запустите диктофон в вашем телефоне.",
    formAuditionStep2: "Спойте простую восходящую и нисходящую вокальную гамму на любом гласном звуке.",
    formAuditionStep3: "Исполните фрагмент (около 30 секунд) любого классического произведения purely a cappella (без аккомпанемента фонограммы).",
    formAuditionStep4: "Голосом назовите ваше имя и фамилию в начале записи, чтобы мы легко идентифицировали вашу анкету!",
    formWaDispatchLabel: "Прямая отправка в Whatsapp",
    formWaRecipient: "Получатель:",
    formWaBtnSend: "Отправить аудиозапись",

    formSec5Num: "5",
    formSec5Tag: "Раздел пятый",
    formSec5Title: "Согласие с условиями приёма",
    formConfirmRecording: "Я обязуюсь отправить свою вокальную аудиозапись в WhatsApp по указанной ссылке.",
    formConfirmRoster: "Я понимаю, что предложение о зачислении требует от меня подтверждения ответа в течение 48 часов для фиксации места.",
    formQuote: "\"У вас есть огонь — у меня инструменты. Давайте работать.\"",
    formBtnSubmit: "Отправить анкету",
    formSubmitNotice: "При нажатии сформируется электронное письмо на адрес stanidavydov@gmail.com. Отправьте его из почтового клиента, а затем пришлите запись в WhatsApp!",

    // Days representation
    dayMonday: "Понедельник",
    dayTuesday: "Вторник",
    dayWednesday: "Среда",
    dayThursday: "Четверг",
    dayFriday: "Пятница",
    daySaturday: "Суббота",
    daySundayOnly: "Воскресенье"
  },
  he: {
    backToStudio: "חזרה לעמוד הראשי של הסטודיו",
    applyNow: "להגשת מועמדות",
    langName: "עברית",

    // Hero Section
    heroSubtitle: "לוד &middot; תל אביב &middot; סתיו 2026",
    heroTitle1: "סטודיו לזמרה",
    heroTitle2: "של סטניסלב דוידוב",
    heroVibe: "הכשרה קלאסית לפיתוח קול למסורים לאמנות",
    badgeWeeks: "10",
    badgeWeeksSub: "שבועות",
    badgePlaces: "10",
    badgePlacesSub: "מקומות בלבד",
    badgeAge: "16-36",
    badgeAgeSub: "גיל",

    // Curriculum Section
    currTag: "תוכנית הלימודים",
    currTitle: "מבנה המפגשים",
    currSub: "מחויבות שבועית: 3–4 שעות. כל מפגש הוא כיתת אמן אינטראקטיבית המשלבת עבודה אינטנסיבית עם המורה ליד הפסנתר והתבוננות בעבודתם של עמיתים.",
    currStep1Num: "01",
    currStep1Title: "עבודה אישית",
    currStep1Desc: "חימום אינטנסיבי וביצוע אריות – 20 דקות. המורה מכוון בעדינות את הנשימה והארטיקולציה שלך באמצעות הנחיות מילוליות והדגמה, ומציע תרגילים מגוונים להתגברות על מחסומים בהפקת הקול.",
    currStep2Num: "02",
    currStep2Title: "ניתוח קולי",
    currStep2Desc: "הקשבה פעילה – 1-3 שעות. בזמן שזמר אחד עובד על קולו, שאר המשתתפים מקשיבים ומנתחים באילו טכניקות המאסטרו משתמש כדי לתקן פגמים קוליים ספציפיים.",
    currStep3Num: "03",
    currStep3Title: "שיעורי בית",
    currStep3Desc: "דברי סיכום של המאסטרו, דיון אינטראקטיבי בתובנות קוליות מרכזיות ומשימות אישיות לשבוע הקרוב. אופציה למיני-קונצרט בקרב המשתתפים.",

    // Instructor Section
    instTag: "המורה שלך",
    instName: "סטניסלב דוידוב",
    instTitle: "זמר באס אופראי ומורה לפיתוח קול",
    instBio1: "מורה לפיתוח קול וזמר באס אופראי פעיל עם למעלה מ-15 שנות ניסיון בהוראה וניסיון בינלאומי עשיר על הבמה. מתמחה באבחון קולי פונקציונלי: זיהוי מתח שרירי, בעיות בתמיכת נשימה והעתקת תהודה.",
    instBio2: "הוכשר במסורת הבל קנטו הרוסית-איטלקית אצל המאסטרו לאוניד זימננקו (סולן בעל שם של תיאטרון הבולשוי), עם ניסיון מקצועי יישומי לאחר מכן בחמש מדינות.",
    instPerfTitle: "מבחר הופעות חיות וכיתות אמן:",
    instQuote: "אני משתף בניסיון העשיר שלי במחיר שאני שומר עליו נגיש במכוון, כי אני רוצה לעבוד עם אלה שבאמת נלהבים מהאמנות הזו.",

    // Testimonials
    testTag: "המלצות",
    testTitle: "מה אומרים התלמידים",
    test1Text: "«הגעתי לסטניסלב שנה לפני מבחן הקבלה שלי לגנסין. פחדתי פחד מוות מהרגיסטר הגבוה שלי. הוא בנה מחדש את תמיכת הנשימה שלי מאפס ולימד אותי לבטוח במעברים שלי. נכנסתי לחדר האודישנים רגועה ובטוחה בעצמי. והתקבלתי!»",
    test1Author: "כריסטינה פ.",
    test1Loc: "מוסקבה, רוסיה",
    test1Sub: "בוגרת האקדמיה הרוסית למוזיקה ע\"ש גנסין",
    test2Text: "«לפני שלמדתי WITH סטניסלב, שרתי נכון מבחינה טכנית אבל בצורה בטוחה מדי. הוא דחף אותי לקחת סיכונים עם גוונים ודינמיקות קוליות שלא ידעתי שקיימים בכלל. שלושה חודשים לאחר מכן, זכיתי בפרס הראשון בתחרות. הוא לא מחמיא לך סתם — הוא בונה את הקול שלך בצורה מקצועית.»",
    test2Author: "לי ווי",
    test2Loc: "טיינג'ין, סין",
    test2Sub: "בוגר קונסרבטוריון טיינג'ין וזוכה פרס ראשון בתחרות השירה Tianjin Lace",

    // Admission Section
    admTag: "תנאי קבלה",
    admTitle: "הרשמה ואודישן",
    admBoxTitle: "פרוטוקול האודישן",
    admBoxDesc: "עליך לשלוח הקלטה קולית קצרה של כל אריה קלאסית או שיר אמנותי. הסטודיו מוגבל לעשרת הקולות המסורים והחזקים ביותר.",
    admStartLabel: "לוח זמנים:",
    admStartValue: "מתחיל ב-2 בספטמבר, ולאחר מכן בכל יום רביעי החל מהשעה 17:00. 10 שבועות בסך הכל",
    admLocLabel: "מיקום:",
    admLocValue: "חטיבת יפתח, 7, לוד",
    admTuitionLabel: "שכר לימוד לקורס המלא",
    admTuitionPrice: "1,500",
    admTuitionCurrency: "₪",
    admTuitionSub: "מחזור כיתות אמן מקיף של 10 שבועות. ללא עלויות נסתרות.",
    admPaymentLabel: "סדר התשלום",
    admPaymentValue: "מקדמה של 150 ש\"ח משולמת מראש; יתרת התשלום תשולם תוך שבוע לאחר השיעור הראשון. תקופה זו מאפשרת לך לקבל את ההחלטה הסופית.",
    admBtnApply: "הגשת מועמדות",

    // Venue Section
    venueTag: "שיתוף פעולה",
    venueTitle: "חיפוש אולם אקוסטי",
    venueScoutTitle: "אנו מחפשים באופן פעיל חלל אקוסטי חלופי בתל אביב עבור מחזור כיתות האמן הבא.",
    venueScoutText: "אם יש לכם המלצה מאומתת או שאתם מייצגים מקום עם פסנתר כנף, אנא צרו איתנו קשר.",
    venueMailBtn: "הצעת מקום באמצעות אימייל",
    venueWaBtn: "פנייה לרכזת בוואטסאפ",

    // Footer Section
    footerTag: "סתיו 2026",
    footerDesc: "מתן סטנדרטים בלתי מתפשרים של מצוינות קולית.",
    footerEmail: "אימייל:",
    footerCoordinator: "רכזת בוואטסאפ:",
    footerCopyright: "סטודיו לזמרה של סטניסלב דוידוב. כל הזכויות שמורות.",

    // Apply Form
    formTitle: "בקשה לאודישן",
    formSub: "מלאו את הטופס להלן כדי לציין את מסלול ההכשרה הקלאסית המבוקש שלכם, ואז שלחו הודעה קולית קצרה של האודישן שלכם דרך הוואטסאפ. אנו בוחנים את כל הפניות באופן ידני.",
    formSubmittedTitle: "האימייל הופק בהצלחה",
    formSubmittedDesc: "קובץ נתוני הבקשה שלך הוגדר בהצלחה. טיוטת אימייל חדשה נוצרה בתוכנת הדואר שלך. אנא פתח אותה ולחץ על שלח (SEND) כדי להשלים את ההגשה!",
    formSubmittedNotice: "אם חלון האימייל לא נפתח באופן אוטומטי, שלחו אימייל ידני עם הפרטים לכתובת stanidavydov@gmail.com.",
    formNextStep: "השלב הבא:",
    formSendWaDemo: "שליחת דמו קולי בוואטסאפ",
    formWaNotice: "צרפו את שמכם להקלטה.",
    formGoBackEdit: "חזרה ועריכת פרטי הבקשה",

    // Sections
    formSec1Num: "1",
    formSec1Tag: "חלק ראשון",
    formSec1Title: "הפרופיל שלך",
    formSec1Sub: "אנא ספק את פרטי הקשר שלך כדי שנדע כיצד ליצור איתך קשר בחזרה.",
    formLabelName: "שם מלא",
    formLabelAge: "גיל",
    formLabelEmail: "כתובת אימייל",
    formLabelPhone: "מספר טלפון וואטסאפ",

    formSec2Num: "2",
    formSec2Tag: "חלק שני",
    formSec2Title: "מסלול לימודים",
    formTrackGroupTitle: "כיתת אמן קבוצתית",
    formTrackGroupDesc: "ימי רביעי &bull; <a href=\"https://maps.app.goo.gl/NMWsWFQz1cDwq7816\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-gold hover:text-gold-light underline transition font-medium\">חטיבת יפתח, 7, לוד</a> &bull; תוכנית אקדמיה של 10 שבועות &bull; קבלה לפי דירוג האודישן הקולי.",
    formTrackIndivTitle: "שיעורים פרטניים",
    formTrackIndivDesc: "ליווי אישי עם קורפטיטור, 45 דקות. 400 ש\"ח לשיעור",
    formGroupBackupLabel: "אם הקבוצה הראשית (ימי רביעי) מלאה, אילו ימים חלופיים יכולים להתאים לך?",
    formGroupBackupDesc: "עוזר לנו לשבץ אותך בקבוצות מקבילות.",
    formIndivAvailLabel: "לוח השנה של המורה &bull; זמינות שבועית",
    formIndivAvailPlaceholder: "למשל: ערבי ימי חול אחרי 17:00, או שישי בבוקר...",

    formSec3Num: "3",
    formSec3Tag: "חלק שלישי",
    formSec3Title: "רקע קולי",
    formLabelExp: "ניסיון קולי קודם",
    formLabelExpPlaceholder: "בחר רמת ניסיון",
    formExpNone: "ללא — מתחיל/ה",
    formExpSelf: "למידה עצמית",
    formExpChoir: "ניסיון בשירה במקהלה",
    formExpPrivate: "שיעורים פרטיים",
    formExpCons: "בית ספר למוזיקה / קונסרבטוריון / אקדמיה",
    formLabelNotation: "האם את/ה קורא/ת תווים (שר/ה מתווים)?",
    formLabelNotationPlaceholder: "בחר תשובה",
    formNotationYes: "כן",
    formNotationLittle: "קצת / בקושי",
    formNotationNo: "לא",
    formLabelVoiceType: "סוג קול / רגיסטר (אופציונלי)",
    formVoiceAssess: "מעדיף/ה שיבוצע אבחון באודישן / לא יודע/ת",
    formLabelGoals: "מהן המטרות האישיות שלך לקורס זה?",
    formGoalsPlaceholder: "ספרו לנו למה אתם רוצים ללמוד בל קנטו קלאסי, או על מה עבדתם בעבר...",

    formSec4Num: "4",
    formSec4Tag: "חלק רביעי",
    formSec4Title: "אם אין לך הקלטה מוכנה או שיר מוכן:",
    formAuditionDesc: "שלחו הקלטה קולית אקוסטית קצרה:",
    formAuditionStep1: "מצא מקום שקט והפעל את רשמקול הטלפון או המיקרופון שלך.",
    formAuditionStep2: "שיר סולם קולי פשוט עולה ויורד על כל צליל תנועה.",
    formAuditionStep3: "השלם WITH 30 שניות של כל שיר שתבחר — מבוצע א-קפלה לחלוטין (ללא פלייבק).",
    formAuditionStep4: "ציין את שמך המלא בתחילת ההקלטה כדי שנוכל לזהות בקלות את הבקשה שלך!",
    formWaDispatchLabel: "שליחה ישירה לוואטסאפ",
    formWaRecipient: "נמען:",
    formWaBtnSend: "שלח הודעת דמו קולית",

    formSec5Num: "5",
    formSec5Tag: "חלק חמישי",
    formSec5Title: "הסכם קבלה",
    formConfirmRecording: "אני מסכים/ה לשלוח את דמו ההקלטה הקולית שלי דרך קישור הוואטסאפ שלמעלה.",
    formConfirmRoster: "אני מבין/ה שהצעות קבלה דורשות אישור תגובה תוך 48 שעות כדי להבטיח את המקום בקבוצה.",
    formQuote: "\"יש לכם את האש, לי יש את הכלים. בואו נעבוד.\"",
    formBtnSubmit: "הגשת מועמדות",
    formSubmitNotice: "לחיצה מייצרת טיוטת אימייל הממוענת ישירות ל-stanidavydov@gmail.com. בדקו ושלחו אותה, ואז העבירו את הקלטת הוואטסאפ שלכם למעלה!",

    // Days representation
    dayMonday: "יום שני",
    dayTuesday: "יום שלישי",
    dayWednesday: "יום רביעי",
    dayThursday: "יום חמישי",
    dayFriday: "יום שישי",
    daySaturday: "יום שבת",
    daySundayOnly: "יום ראשון"
  }
};
