// src/data/tours.js
// To add a tour: copy an object, update fields, push to tours array.
// Photos: add JPG to src/assets/photos/, add key to photoCatalog below.

export const photoCatalog = {}  // populated at runtime by HomePage/TourPage

export const tours = [
  // ── 1: Combo 5 locations ──────────────────────────────
  {
    id: 1, slug: 'combo-5-locations',
    type: 'day', country: 'KZ', countryFlag: '🇰🇿',
    days: 1, nights: 0, price: 11000, currency: '₸', maxPersons: 40,
    emoji: '🏜️', tagColor: 'orange', featured: true,
    departure: { ru:'Алматы', en:'Almaty', kz:'Алматы' },
    tag:    { ru:'Хит продаж', en:'Bestseller', kz:'Хит' },
    title:  { ru:'Комбо тур: 5 Локаций', en:'Combo Tour: 5 Locations', kz:'Комбо тур: 5 Локация' },
    subtitle:{ ru:'Кольсай · Чарын · Чёрный · Лунный · Река Чарын', en:'Kolsai · Charyn · Black · Moon · River', kz:'Қолсай · Шарын · Қара · Ай · Шарын Өзені' },
    description:{
      ru:'5 топовых локаций Казахстана за один незабываемый день по супер цене.',
      en:'5 top Kazakhstan locations in one epic day at an unbeatable price.',
      kz:'Қазақстанның 5 топ локациясы — бір ерекше күнде.',
    },
    highlights:{
      ru:['Озеро Кольсай — бирюзовый рай','Чарынский каньон — долина замков','Чёрный и Лунный каньоны','Вход в нац. парки включён'],
      en:['Kolsai Lake — turquoise paradise','Charyn Canyon — Valley of Castles','Black & Moon Canyons','Park tickets included'],
      kz:['Қолсай Көлі — фируза жұмақ','Шарын шатқалы — сарайлар алқабы','Қара және Ай шатқалдары','Ұлттық паркке кіру кіреді'],
    },
    includes:{
      ru:['Комфортабельный трансфер по всем локациям','Входные билеты в национальные парки','Услуги гида-сопровождающего','Все сборы и налоги'],
      en:['Comfortable transfer to all locations','National park entrance tickets','Guide and escort services','All fees and taxes'],
      kz:['Барлық локацияларға трансфер','Ұлттық паркке кіру билеттері','Гид-жолсерік қызметтері','Барлық алымдар мен салықтар'],
    },
    excludes:{
      ru:['Обед в посёлке Саты (~3 000–3 500 ₸)','Личные расходы'],
      en:['Lunch in Saty village (~3 000–3 500 ₸)','Personal expenses'],
      kz:['Сәты ауылында түскі ас (~3 000–3 500 ₸)','Жеке шығындар'],
    },
    schedule:{
      ru:[{time:'5:00',desc:'Сбор на Байтурсынова 100'},{time:'5:30',desc:'Выезд из Алматы'},{time:'9:00',desc:'⬛ Чёрный Каньон'},{time:'11:00',desc:'💧 Озеро Кольсай — прогулка'},{time:'14:00',desc:'🍽️ Обед в Саты (за свой счёт)'},{time:'15:00',desc:'Выезд на Кайынды'},{time:'15:30',desc:'🌲 Кайынды — затопленный лес'},{time:'18:30',desc:'Выезд в город'},{time:'23:00',desc:'🏠 Прибытие в Алматы'}],
      en:[{time:'5:00',desc:'Meet at Baitursynova 100'},{time:'5:30',desc:'Depart from Almaty'},{time:'9:00',desc:'⬛ Black Canyon'},{time:'11:00',desc:'💧 Kolsai Lake — guided walk'},{time:'14:00',desc:'🍽️ Lunch in Saty (own expense)'},{time:'15:00',desc:'Head to Kaiyndy'},{time:'15:30',desc:'🌲 Kaiyndy — submerged forest'},{time:'18:30',desc:'Return to city'},{time:'23:00',desc:'🏠 Arrive Almaty'}],
      kz:[{time:'5:00',desc:'Байтурсынова 100-де жиналу'},{time:'5:30',desc:'Алматыдан шығу'},{time:'9:00',desc:'⬛ Қара Шатқал'},{time:'11:00',desc:'💧 Қолсай Көлі'},{time:'14:00',desc:'🍽️ Сәты ауылында түскі ас'},{time:'15:00',desc:'Қайыңдыға шығу'},{time:'15:30',desc:'🌲 Қайыңды'},{time:'18:30',desc:'Қалаға шығу'},{time:'23:00',desc:'🏠 Алматыға жету'}],
    },
    dates:{
      ru:[{month:'Апрель',dates:'2,4,5,6,7,9,11,12,13,14,16,18,19,20,21,23,25,26,27,28,30'},{month:'Май',dates:'1-5,7,9-12,14,16-19,21,23-26,28,30,31'},{month:'Июнь',dates:'1,2,4,6-9,11,13-16,18,20-23,25,27-30'}],
      en:[{month:'April',dates:'2,4,5,6,7,9,11,12,13,14,16,18,19,20,21,23,25,26,27,28,30'},{month:'May',dates:'1-5,7,9-12,14,16-19,21,23-26,28,30,31'},{month:'June',dates:'1,2,4,6-9,11,13-16,18,20-23,25,27-30'}],
      kz:[{month:'Сәуір',dates:'2,4,5,6,7,9,11,12,13,14,16,18,19,20,21,23,25,26,27,28,30'},{month:'Мамыр',dates:'1-5,7,9-12,14,16-19,21,23-26,28,30,31'},{month:'Маусым',dates:'1,2,4,6-9,11,13-16,18,20-23,25,27-30'}],
    },
    meetPoint:{ru:'Байтурсынова 100 (угол Абая), напротив Renion Zyliha',en:'Baitursynova 100 (corner Abay), opposite Renion Zyliha Hotel',kz:'Байтурсынова 100 (Абай бұрышы), Renion Zyliha қонақүйіне қарама-қарсы'},
    photos:['charyn1','charyn_river','black_canyon'],
    coverPhoto:'charyn1',
  },

  // ── 2: Uzbekistan 3 cities ────────────────────────────
  {
    id: 2, slug: 'uzbekistan-3-cities',
    type: 'multi', country: 'UZ', countryFlag: '🇺🇿',
    days: 6, nights: 5, price: 120000, currency: '₸', maxPersons: 45,
    emoji: '🕌', tagColor: 'blue', featured: true,
    priceKids:{ru:'Дети до 13 лет — скидка 5 000 ₸. До 5 лет — бесплатно (без места и питания)',en:'Kids under 13 — 5 000 ₸ discount. Under 5 — free (no seat/meals)',kz:'13 жасқа дейін — 5 000 ₸ жеңілдік. 5 жасқа дейін — тегін'},
    departure:{ru:'Алматы / Шымкент',en:'Almaty / Shymkent',kz:'Алматы / Шымкент'},
    tag:{ru:'Популярный',en:'Popular',kz:'Танымал'},
    title:{ru:'Солнечный Узбекистан',en:'Sunny Uzbekistan',kz:'Күнгей Өзбекстан'},
    subtitle:{ru:'Ташкент · Самарканд · Бухара',en:'Tashkent · Samarkand · Bukhara',kz:'Ташкент · Самарқанд · Бұхара'},
    description:{
      ru:'Три жемчужины Шёлкового пути — Ташкент, Самарканд и Бухара. Незабываемое путешествие в сердце Востока на спальных автобусах.',
      en:'Three pearls of the Silk Road — Tashkent, Samarkand and Bukhara. An unforgettable journey to the heart of the East on sleeper buses from Almaty.',
      kz:'Жібек жолының үш інжу-маржаны — Ташкент, Самарқанд және Бұхара. Жататын автобуспен ұмытылмас саяхат.',
    },
    highlights:{
      ru:['Площадь Регистан — сердце Самарканда','Бухарская крепость Арк','Современный Ташкент','Спальный автобус из Алматы','Отели + завтраки включены'],
      en:['Registan Square — heart of Samarkand','Bukhara Ark Fortress','Modern Tashkent','Sleeper bus from Almaty','Hotels + breakfasts included'],
      kz:['Регистан алаңы — Самарқанд жүрегі','Бұхара Арк қамалы','Заманауи Ташкент','Жататын автобус','Қонақүй + таңғы ас кіреді'],
    },
    includes:{
      ru:['Спальный автобус Алматы–граница–Алматы (лежачие места)','Комфортный автобус внутри Узбекистана','Проживание в отелях (5 ночей)','Завтраки при отелях','Профессиональный гид во всех городах','Сопровождение с Алматы'],
      en:['Sleeper bus Almaty–border–Almaty (reclining berths)','Comfortable bus inside Uzbekistan','Hotel accommodation (5 nights)','Hotel breakfasts','Professional guide in all cities','Escort from Almaty'],
      kz:['Алматы–шекара–Алматы жататын автобус','Өзбекстан ішінде ыңғайлы автобус','Қонақүйде тұру (5 түн)','Қонақүй таңғы астары','Барлық қалаларда кәсіби гид','Алматыдан жолсерік'],
    },
    excludes:{
      ru:['Завтрак в 1-й день','Обеды и ужины','Входные билеты (~13 000 ₸)'],
      en:['Breakfast on day 1','Lunches and dinners','Attraction tickets (~13 000 ₸)'],
      kz:['1-күні таңғы ас','Түскі және кешкі астар','Кіру билеттері (~13 000 ₸)'],
    },
    schedule:{
      ru:[{time:'19:00',desc:'День 1 — Сбор в Алматы'},{time:'19:30',desc:'Выезд на спальном автобусе'},{time:'—',desc:'День 2 — Ташкент, экскурсия'},{time:'—',desc:'День 3 — Самарканд: Регистан, Шахи-Зинда, Гур-Эмир'},{time:'—',desc:'День 4 — Бухара: Арк, Калян, Ляби-Хауз'},{time:'—',desc:'День 5 — Бухара, ночной выезд'},{time:'11:00',desc:'День 6 — Прибытие в Алматы'}],
      en:[{time:'19:00',desc:'Day 1 — Meet in Almaty'},{time:'19:30',desc:'Depart on sleeper bus'},{time:'—',desc:'Day 2 — Tashkent city tour'},{time:'—',desc:'Day 3 — Samarkand: Registan, Shah-i-Zinda, Gur-e-Amir'},{time:'—',desc:'Day 4 — Bukhara: Ark, Kalyan, Lyabi-Hauz'},{time:'—',desc:'Day 5 — Bukhara, night departure'},{time:'11:00',desc:'Day 6 — Arrive Almaty'}],
      kz:[{time:'19:00',desc:'1-күн — Алматыда жиналу'},{time:'19:30',desc:'Жататын автобуспен шығу'},{time:'—',desc:'2-күн — Ташкент қала экскурсиясы'},{time:'—',desc:'3-күн — Самарқанд: Регистан, Шахи-Зинда'},{time:'—',desc:'4-күн — Бұхара: Арк, Қалян, Ляби-Хауз'},{time:'—',desc:'5-күн — Бұхара, түнгі шығу'},{time:'11:00',desc:'6-күн — Алматыға жету'}],
    },
    dates:{
      ru:[{month:'Май',dates:'6–11, 16–21, 23–28, 30 мая–4 июня'},{month:'Июнь',dates:'6–11, 20–25'},{month:'Август',dates:'15–20, 22–27, 29 авг–3 сент'},{month:'Сентябрь',dates:'12–17, 19–24, 26 сент–1 окт'},{month:'Октябрь',dates:'3–8, 10–15, 17–22, 24–29'},{month:'Ноябрь',dates:'7–12'}],
      en:[{month:'May',dates:'6–11, 16–21, 23–28, May 30–Jun 4'},{month:'June',dates:'6–11, 20–25'},{month:'August',dates:'15–20, 22–27, Aug 29–Sep 3'},{month:'September',dates:'12–17, 19–24, Sep 26–Oct 1'},{month:'October',dates:'3–8, 10–15, 17–22, 24–29'},{month:'November',dates:'7–12'}],
      kz:[{month:'Мамыр',dates:'6–11, 16–21, 23–28'},{month:'Маусым',dates:'6–11, 20–25'},{month:'Тамыз',dates:'15–20, 22–27'},{month:'Қыркүйек',dates:'12–17, 19–24'},{month:'Қазан',dates:'3–8, 10–15, 17–22, 24–29'},{month:'Қараша',dates:'7–12'}],
    },
    meetPoint:{ru:'г. Алматы, БЦ Квартал, офис 410/1',en:'Almaty, BC Kvartal, office 410/1',kz:'Алматы, БЦ Квартал, кеңсе 410/1'},
    photos:['group_samarkand','group_tashkent','guide_castle'],
    coverPhoto:'group_samarkand',
  },

  // ── 3: Kyrgyzstan WOW (SUP) ──────────────────────────
  {
    id: 3, slug: 'kyrgyzstan-wow-day',
    type: 'day', country: 'KG', countryFlag: '🇰🇬',
    days: 1, nights: 0, price: 29000, currency: '₸', maxPersons: 17,
    emoji: '🏄', tagColor: 'blue', featured: true,
    departure:{ru:'Алматы',en:'Almaty',kz:'Алматы'},
    tag:{ru:'Адреналин 🔥',en:'Adventure 🔥',kz:'Шытырман 🔥'},
    title:{ru:'WOW Тур в Кыргызстан',en:'WOW Tour to Kyrgyzstan',kz:'WOW Тур Қырғызстанға'},
    subtitle:{ru:'Небесный мост · SUP · Зиплайн · Мечеть',en:'Sky Bridge · SUP · Zipline · Mosque',kz:'Аспан көпірі · SUP · Зиплайн · Мешіт'},
    description:{
      ru:'Всего за сутки — то, что другие не проживают за неделю. SUP-бординг среди затонувших деревьев, небесный мост, зиплайн и восточная архитектура.',
      en:'In just 24 hours — what others can\'t experience in a week. SUP boarding through flooded trees, sky bridge, zipline and Eastern architecture.',
      kz:'Бір тәулікте — басқалар аптасына сыйдыра алмайтын нәрсе.',
    },
    highlights:{
      ru:['Небесный подвесной мост','SUP-бординг среди затонувших деревьев','Зиплайн + канатная дорога','Мечеть им. Сарахси (осман. стиль)','Голубиный водопад и Чунгурчак'],
      en:['Sky Suspension Bridge','SUP boarding in flooded forest','Zipline + cable car','Sarakhsi Mosque (Ottoman)','Pigeon Waterfall & Chungurchak'],
      kz:['Аспан ілмелі көпір','Су астындағы ормандағы SUP','Зиплайн + канат жолы','Сарахси мешіті','Көгершін сарқырамасы'],
    },
    includes:{
      ru:['Трансфер Алматы–Кыргызстан–Алматы (микроавтобус 17 мест)','Аренда SUP-бордов','Обучение инструктора','Водонепроницаемые чехлы','Услуги гида'],
      en:['Transfer Almaty–Kyrgyzstan–Almaty (17-seat minibus)','SUP board rental','SUP instructor session','Waterproof bags','Guide services'],
      kz:['Алматы–Қырғызстан–Алматы трансфер (17 орынды)','SUP-борд жалдау','Нұсқаушы оқуы','Су өткізбейтін қаптар','Гид қызметтері'],
    },
    excludes:{
      ru:['Зиплайн + канатная (~1 000 сом)','Небесный мост (~500 сом)','Питание','Личные расходы'],
      en:['Zipline + cable car (~1 000 KGS)','Sky Bridge (~500 KGS)','Meals','Personal expenses'],
      kz:['Зиплайн + канат жолы (~1 000 сом)','Аспан көпірі (~500 сом)','Тамақтану','Жеке шығындар'],
    },
    schedule:{
      ru:[{time:'2:30',desc:'Сбор на Байтурсынова 100'},{time:'3:00',desc:'Выезд'},{time:'6:00',desc:'Граница'},{time:'8:00',desc:'Завтрак'},{time:'9:30',desc:'🤸 Зиплайн + канатная + качели'},{time:'14:00',desc:'🌉 Небесный мост + Голубиный водопад'},{time:'16:30',desc:'🏄 SUP-бординг'},{time:'18:30',desc:'🍽️ Ужин'},{time:'20:00',desc:'🕌 Мечеть Сарахси'},{time:'21:00',desc:'Выезд на границу'},{time:'24:00',desc:'🏠 Алматы'}],
      en:[{time:'2:30',desc:'Meet at Baitursynova 100'},{time:'3:00',desc:'Depart'},{time:'6:00',desc:'Border crossing'},{time:'8:00',desc:'Breakfast'},{time:'9:30',desc:'🤸 Zipline + cable car + swings'},{time:'14:00',desc:'🌉 Sky Bridge + Pigeon Waterfall'},{time:'16:30',desc:'🏄 SUP boarding'},{time:'18:30',desc:'🍽️ Dinner'},{time:'20:00',desc:'🕌 Sarakhsi Mosque'},{time:'21:00',desc:'Head to border'},{time:'24:00',desc:'🏠 Almaty'}],
      kz:[{time:'2:30',desc:'Байтурсынова 100'},{time:'3:00',desc:'Шығу'},{time:'6:00',desc:'Шекара'},{time:'8:00',desc:'Таңғы ас'},{time:'9:30',desc:'🤸 Зиплайн + канат + теңселмелі'},{time:'14:00',desc:'🌉 Аспан көпірі'},{time:'16:30',desc:'🏄 SUP'},{time:'18:30',desc:'🍽️ Кешкі ас'},{time:'20:00',desc:'🕌 Сарахси мешіті'},{time:'21:00',desc:'Шекараға шығу'},{time:'24:00',desc:'🏠 Алматы'}],
    },
    dates:{
      ru:[{month:'Март',dates:'21–25, 27–29'},{month:'Апрель',dates:'3–5, 10–12, 17–19, 24–26'},{month:'Май',dates:'1–3, 7–11, 15–17, 22–24, 27, 29–31'}],
      en:[{month:'March',dates:'21–25, 27–29'},{month:'April',dates:'3–5, 10–12, 17–19, 24–26'},{month:'May',dates:'1–3, 7–11, 15–17, 22–24, 27, 29–31'}],
      kz:[{month:'Наурыз',dates:'21–25, 27–29'},{month:'Сәуір',dates:'3–5, 10–12, 17–19, 24–26'},{month:'Мамыр',dates:'1–3, 7–11, 15–17, 22–24, 27, 29–31'}],
    },
    tips:{
      ru:'💡 Возьмите: кепку, SPF, перекус, воду, наличные, power bank, сменную одежду. Нужно удостоверение личности.',
      en:'💡 Bring: hat, SPF, snacks, water, cash, power bank, spare clothes. ID required for border.',
      kz:'💡 Алыңыз: қалпақ, SPF, тамақ, су, қолма-қол ақша, power bank. Жеке куәлік қажет.',
    },
    meetPoint:{ru:'Байтурсынова 100 (угол Абая), напротив Renion Zyliha',en:'Baitursynova 100 (corner Abay), opposite Renion Zyliha',kz:'Байтурсынова 100 (Абай бұрышы)'},
    photos:['kyrg_bridge','kaiyndy1','kolsai2'],
    coverPhoto:'kyrg_bridge',
  },

  // ── 4: Extra Tour 3 locations ─────────────────────────
  {
    id: 4, slug: 'extra-3-locations',
    type: 'day', country: 'KZ', countryFlag: '🇰🇿',
    days: 1, nights: 0, price: 12000, currency: '₸', maxPersons: 40,
    emoji: '⛰️', tagColor: 'green', featured: true,
    priceKids:{ru:'Дети до 13 лет — скидка 500 ₸',en:'Kids under 13 — 500 ₸ discount',kz:'13 жасқа дейін — 500 ₸ жеңілдік'},
    departure:{ru:'Алматы',en:'Almaty',kz:'Алматы'},
    tag:{ru:'Экстра тур',en:'Extra Tour',kz:'Экстра тур'},
    title:{ru:'Экстра тур: 3 Локации',en:'Extra Tour: 3 Locations',kz:'Экстра тур: 3 Локация'},
    subtitle:{ru:'Кольсай · Кайынды · Чёрный Каньон',en:'Kolsai · Kaiyndy · Black Canyon',kz:'Қолсай · Қайыңды · Қара Шатқал'},
    description:{
      ru:'Три жемчужины Алматинской области за один день — бирюзовые озёра Кольсай и Кайынды плюс загадочный Чёрный Каньон. Вход во все парки включён!',
      en:'Three gems of the Almaty region in one day — turquoise Kolsai and Kaiyndy lakes plus the mysterious Black Canyon. All park tickets included!',
      kz:'Алматы облысының үш інжу-маржаны бір күнде. Барлық паркке кіру кіреді!',
    },
    highlights:{
      ru:['Озеро Кольсай — бирюзовый рай','Озеро Кайынды — затопленный лес','Чёрный Каньон — дикая природа','Вход в нац. парки включён','Никаких скрытых доплат'],
      en:['Kolsai Lake — turquoise paradise','Kaiyndy Lake — submerged forest','Black Canyon — wild nature','Park tickets included','No hidden fees'],
      kz:['Қолсай Көлі','Қайыңды Көлі — батып кеткен орман','Қара Шатқал','Паркке кіру кіреді','Жасырын төлем жоқ'],
    },
    includes:{
      ru:['Комфортабельный трансфер по всем локациям','Доп. трансфер до Кайынды','Входные билеты в нац. парки','Услуги гида','Все сборы и налоги'],
      en:['Transfer to all locations','Extra transfer to Kaiyndy','National park tickets','Guide services','All fees and taxes'],
      kz:['Барлық локацияларға трансфер','Қайыңдыға қосымша трансфер','Паркке кіру билеттері','Гид қызметтері','Барлық алымдар'],
    },
    excludes:{
      ru:['Обед в Саты (~3 000–3 500 ₸)','Личные расходы'],
      en:['Lunch in Saty (~3 000–3 500 ₸)','Personal expenses'],
      kz:['Сәты ауылында түскі ас (~3 000–3 500 ₸)','Жеке шығындар'],
    },
    schedule:{
      ru:[{time:'5:00',desc:'Сбор на Байтурсынова 100'},{time:'5:30',desc:'Выезд'},{time:'9:00',desc:'⬛ Чёрный Каньон'},{time:'11:00',desc:'💧 Кольсай — прогулка'},{time:'14:00',desc:'🍽️ Обед в Саты'},{time:'15:00',desc:'Выезд на Кайынды'},{time:'15:30',desc:'🌲 Кайынды — затопленный лес'},{time:'18:30',desc:'Выезд в город'},{time:'23:00',desc:'🏠 Алматы'}],
      en:[{time:'5:00',desc:'Meet at Baitursynova 100'},{time:'5:30',desc:'Depart'},{time:'9:00',desc:'⬛ Black Canyon'},{time:'11:00',desc:'💧 Kolsai Lake walk'},{time:'14:00',desc:'🍽️ Lunch in Saty'},{time:'15:00',desc:'Head to Kaiyndy'},{time:'15:30',desc:'🌲 Kaiyndy submerged forest'},{time:'18:30',desc:'Return'},{time:'23:00',desc:'🏠 Almaty'}],
      kz:[{time:'5:00',desc:'Жиналу'},{time:'5:30',desc:'Шығу'},{time:'9:00',desc:'⬛ Қара Шатқал'},{time:'11:00',desc:'💧 Қолсай'},{time:'14:00',desc:'🍽️ Сәтыда түскі ас'},{time:'15:00',desc:'Қайыңдыға шығу'},{time:'15:30',desc:'🌲 Қайыңды'},{time:'18:30',desc:'Шығу'},{time:'23:00',desc:'🏠 Алматы'}],
    },
    dates:{
      ru:[{month:'Апрель',dates:'2,4-7,9,11-14,16,18-21,23,25-28,30'},{month:'Май',dates:'1-5,7,9-12,14,16-19,21,23-26,28,30,31'},{month:'Июнь',dates:'1,2,4,6-9,11,13-16,18,20-23,25,27-30'}],
      en:[{month:'April',dates:'2,4-7,9,11-14,16,18-21,23,25-28,30'},{month:'May',dates:'1-5,7,9-12,14,16-19,21,23-26,28,30,31'},{month:'June',dates:'1,2,4,6-9,11,13-16,18,20-23,25,27-30'}],
      kz:[{month:'Сәуір',dates:'2,4-7,9,11-14,16,18-21,23,25-28,30'},{month:'Мамыр',dates:'1-5,7,9-12,14,16-19,21,23-26,28,30,31'},{month:'Маусым',dates:'1,2,4,6-9,11,13-16,18,20-23,25,27-30'}],
    },
    tips:{
      ru:'💡 Обязательно: удостоверение личности, наличные, кепка, тёплая одежда, SPF, power bank, дождевик.',
      en:'💡 Must bring: ID, cash, hat, warm jacket, SPF, power bank, rain jacket.',
      kz:'💡 Міндетті: жеке куәлік, қолма-қол ақша, қалпақ, жылы киім, SPF, power bank, жаңбыр плащы.',
    },
    meetPoint:{ru:'Байтурсынова 100 (угол Абая), напротив Renion Zyliha',en:'Baitursynova 100, opposite Renion Zyliha Hotel',kz:'Байтурсынова 100 (Абай бұрышы)'},
    photos:['kaiyndy1','kolsai2','kaiyndy2','kolsai3','black_canyon','charyn_river'],
    coverPhoto:'kolsai2',
  },

  // ── 5: City Tour Almaty ───────────────────────────────
  {
    id: 5, slug: 'almaty-city-tour',
    type: 'day', country: 'KZ', countryFlag: '🇰🇿',
    days: 1, nights: 0, price: 15000, currency: '₸', maxPersons: 40,
    emoji: '🏙️', tagColor: 'orange', featured: true,
    departure:{ru:'Алматы',en:'Almaty',kz:'Алматы'},
    tag:{ru:'Сити-тур',en:'City Tour',kz:'Сити-тур'},
    title:{ru:'City Tour: Алматы',en:'City Tour: Almaty',kz:'City Tour: Алматы'},
    subtitle:{ru:'Медеу · Чимбулак · Кок-Тобе · Панфиловцев',en:'Medeu · Shymbulak · Kok-Tobe · Panfilov',kz:'Медеу · Шымбұлақ · Кок-Тобе · Панфилов'},
    description:{
      ru:'Лучшие локации Алматы за один день — высокогорный каток Медеу, горнолыжный курорт Чимбулак, панорамный Кок-Тобе и исторический парк 28 панфиловцев.',
      en:'The best of Almaty in one day — high-altitude Medeu, Shymbulak ski resort, panoramic Kok-Tobe park and the historic Panfilov Guardsmen Park.',
      kz:'Бір күнде Алматының ең жақсы жерлері — Медеу, Шымбұлақ, Кок-Тобе және Панфилов гвардияшылары паркі.',
    },
    highlights:{
      ru:['Медеу — высокогорный каток','Чимбулак — горнолыжный курорт','Кок-Тобе — панорама города','Парк 28 гвардейцев-панфиловцев','Все билеты включены'],
      en:['Medeu — high-altitude rink','Shymbulak — ski resort','Kok-Tobe — city panorama','Panfilov Guardsmen Park','All tickets included'],
      kz:['Медеу — биік тауда мұз айдыны','Шымбұлақ — шаңғы курорты','Кок-Тобе — қала панорамасы','Панфилов гвардияшылары паркі','Барлық билеттер кіреді'],
    },
    includes:{
      ru:['Трансфер на протяжении всего тура','Входные билеты','Трансфер на Чимбулак','Проезд на Кок-Тобе','Услуги гида'],
      en:['Transfer throughout the tour','Entrance tickets','Transfer to Shymbulak','Kok-Tobe ride','Guide services'],
      kz:['Тур бойы трансфер','Кіру билеттері','Шымбұлаққа трансфер','Кок-Тобе жолы','Гид қызметтері'],
    },
    excludes:{ru:['Обед и ужин (за свой счёт)','Личные расходы'],en:['Lunch and dinner (own expense)','Personal expenses'],kz:['Түскі және кешкі ас','Жеке шығындар']},
    schedule:{
      ru:[{time:'8:00',desc:'Сбор'},{time:'8:30',desc:'Выезд на Медеу'},{time:'9:00',desc:'⛸️ Медеу — прогулка'},{time:'10:00',desc:'🏔️ Чимбулак — горные виды'},{time:'13:00',desc:'🍽️ Обед (за свой счёт)'},{time:'14:00',desc:'🌟 Кок-Тобе — панорама'},{time:'18:00',desc:'🌳 Парк 28 панфиловцев'},{time:'20:30',desc:'🏁 Завершение тура'}],
      en:[{time:'8:00',desc:'Meet up'},{time:'8:30',desc:'Head to Medeu'},{time:'9:00',desc:'⛸️ Medeu walk'},{time:'10:00',desc:'🏔️ Shymbulak mountain views'},{time:'13:00',desc:'🍽️ Lunch (own expense)'},{time:'14:00',desc:'🌟 Kok-Tobe panorama'},{time:'18:00',desc:'🌳 Panfilov Park'},{time:'20:30',desc:'🏁 Tour ends'}],
      kz:[{time:'8:00',desc:'Жиналу'},{time:'8:30',desc:'Медеуге шығу'},{time:'9:00',desc:'⛸️ Медеу серуені'},{time:'10:00',desc:'🏔️ Шымбұлақ — тау көрінісі'},{time:'13:00',desc:'🍽️ Түскі ас (өз есебіңізге)'},{time:'14:00',desc:'🌟 Кок-Тобе панорамасы'},{time:'18:00',desc:'🌳 Панфилов паркі'},{time:'20:30',desc:'🏁 Тур аяқталады'}],
    },
    dates:{
      ru:[{month:'Сентябрь',dates:'30'},{month:'Октябрь',dates:'3,7,10,14,17,21,24,28,31'}],
      en:[{month:'September',dates:'30'},{month:'October',dates:'3,7,10,14,17,21,24,28,31'}],
      kz:[{month:'Қыркүйек',dates:'30'},{month:'Қазан',dates:'3,7,10,14,17,21,24,28,31'}],
    },
    meetPoint:{ru:'г. Алматы — точка сбора уточняется при бронировании',en:'Almaty — meeting point confirmed upon booking',kz:'Алматы — брондау кезінде нақтыланады'},
    photos:['almaty_koktobe','almaty_medeu','almaty_city'],
    coverPhoto:'almaty_medeu',
  },

  // ── 6: Drive Tour Kyrgyzstan ──────────────────────────
  {
    id: 6, slug: 'drive-kyrgyzstan',
    type: 'day', country: 'KG', countryFlag: '🇰🇬',
    days: 1, nights: 0, price: 22000, currency: '₸', maxPersons: 20,
    emoji: '🚀', tagColor: 'green', featured: true,
    departure:{ru:'Алматы',en:'Almaty',kz:'Алматы'},
    tag:{ru:'Драйв тур',en:'Drive Tour',kz:'Драйв тур'},
    title:{ru:'Драйв Тур в Кыргызстан',en:'Drive Tour to Kyrgyzstan',kz:'Драйв Тур Қырғызстанға'},
    subtitle:{ru:'Небесный мост · Качели · Зиплайн · Мечеть · Супара',en:'Sky Bridge · Swings · Zipline · Mosque · Supara',kz:'Аспан көпірі · Теңселмелі · Зиплайн · Мешіт · Супара'},
    description:{
      ru:'Однодневный тур — максимум эмоций! Настоящий перезаряд: небесный мост, небесные качели, зиплайн, osmanская мечеть, этнокомплекс Супара и горные пейзажи, которые влюбят с первого взгляда.',
      en:'One-day tour — maximum emotions! A real recharge: sky bridge, sky swings, zipline, an Ottoman mosque, Supara ethno-complex and mountain views you\'ll fall for at first sight.',
      kz:'Бір күндік тур — ең жоғары эмоция! Шынайы перезарядка: аспан көпірі, теңселмелі, зиплайн, осман мешіті, Супара этнокешені.',
    },
    highlights:{
      ru:['Небесный мост — вызов себе','Небесные качели','Зиплайн + канатная дорога','Мечеть Сарахси — османская архитектура','Этнокомплекс Супара','Горы, воздух, свобода 🏔️'],
      en:['Sky Bridge — challenge yourself','Sky swings','Zipline + cable car','Sarakhsi Mosque — Ottoman architecture','Supara ethno-complex','Mountains, air, freedom 🏔️'],
      kz:['Аспан көпірі — өзіңізге сын','Аспан теңселмелі','Зиплайн + канат жолы','Сарахси мешіті — осман сәулеті','Супара этнокешені','Тау, ауа, еркіндік 🏔️'],
    },
    bonusLocations:{
      ru:['Голубиный водопад','Ущелье Чунгурчак'],
      en:['Pigeon Waterfall','Chungurchak Gorge'],
      kz:['Көгершін сарқырамасы','Чунгурчак шатқалы'],
    },
    includes:{
      ru:['Трансфер Алматы–Кыргызстан–Алматы (комф. микроавтобус)','Услуги гида','Все сборы и налоги'],
      en:['Transfer Almaty–Kyrgyzstan–Almaty (comfortable minibus)','Guide services','All fees and taxes'],
      kz:['Алматы–Қырғызстан–Алматы трансфер (ыңғайлы микроавтобус)','Гид қызметтері','Барлық алымдар мен салықтар'],
    },
    excludes:{
      ru:['Зиплайн + канатная + качели (по факту)','Небесный мост (по факту)','Питание','Личные расходы'],
      en:['Zipline + cable car + swings (at venue)','Sky Bridge (at venue)','Meals','Personal expenses'],
      kz:['Зиплайн + канат + теңселмелі (жерінде)','Аспан көпірі (жерінде)','Тамақтану','Жеке шығындар'],
    },
    schedule:{
      ru:[{time:'2:30',desc:'Сбор на Байтурсынова 100 (угол Абая)'},{time:'3:00',desc:'Выезд'},{time:'6:00',desc:'Граница'},{time:'8:00',desc:'Завтрак'},{time:'9:00',desc:'🤸 Зиплайн + канатная + качели'},{time:'14:00',desc:'🌉 Небесный мост + Голубиный водопад'},{time:'16:30',desc:'🕌 Мечеть им. Сарахси'},{time:'18:00',desc:'🍽️ Ужин'},{time:'19:00',desc:'Выезд с границы'},{time:'23:00',desc:'🏠 Алматы'}],
      en:[{time:'2:30',desc:'Meet at Baitursynova 100 (corner Abay)'},{time:'3:00',desc:'Depart'},{time:'6:00',desc:'Border crossing'},{time:'8:00',desc:'Breakfast'},{time:'9:00',desc:'🤸 Zipline + cable car + swings'},{time:'14:00',desc:'🌉 Sky Bridge + Pigeon Waterfall'},{time:'16:30',desc:'🕌 Sarakhsi Mosque'},{time:'18:00',desc:'🍽️ Dinner'},{time:'19:00',desc:'Head back to border'},{time:'23:00',desc:'🏠 Almaty'}],
      kz:[{time:'2:30',desc:'Байтурсынова 100 (Абай бұрышы)'},{time:'3:00',desc:'Шығу'},{time:'6:00',desc:'Шекара'},{time:'8:00',desc:'Таңғы ас'},{time:'9:00',desc:'🤸 Зиплайн + канат + теңселмелі'},{time:'14:00',desc:'🌉 Аспан көпірі + сарқырама'},{time:'16:30',desc:'🕌 Сарахси мешіті'},{time:'18:00',desc:'🍽️ Кешкі ас'},{time:'19:00',desc:'Шекараға шығу'},{time:'23:00',desc:'🏠 Алматы'}],
    },
    dates:{
      ru:[{month:'Март',dates:'21–25, 27–29'},{month:'Апрель',dates:'3–5, 10–12, 17–19, 24–26'},{month:'Май',dates:'1–3, 7–11, 15–17, 22–24, 27, 29–31'}],
      en:[{month:'March',dates:'21–25, 27–29'},{month:'April',dates:'3–5, 10–12, 17–19, 24–26'},{month:'May',dates:'1–3, 7–11, 15–17, 22–24, 27, 29–31'}],
      kz:[{month:'Наурыз',dates:'21–25, 27–29'},{month:'Сәуір',dates:'3–5, 10–12, 17–19, 24–26'},{month:'Мамыр',dates:'1–3, 7–11, 15–17, 22–24, 27, 29–31'}],
    },
    meetPoint:{ru:'Байтурсынова 100 (угол Абая), напротив Renion Zyliha',en:'Baitursynova 100, opposite Renion Zyliha Hotel',kz:'Байтурсынова 100 (Абай бұрышы)'},
    photos:['drive_mountains','drive_mosque','drive_kyrg'],
    coverPhoto:'drive_mountains',
  },

  // ── 7: WOW 2 days 6 locations ─────────────────────────
  {
    id: 7, slug: 'wow-2days-6locations',
    type: 'multi', country: 'KZ', countryFlag: '🇰🇿',
    days: 3, nights: 2, price: 25000, currency: '₸', maxPersons: 30,
    emoji: '😍', tagColor: 'green', featured: true,
    departure:{ru:'Алматы',en:'Almaty',kz:'Алматы'},
    tag:{ru:'Всё включено',en:'All Inclusive',kz:'Бәрі кіреді'},
    title:{ru:'WOW: 2 дня · 6 Локаций',en:'WOW: 2 Days · 6 Locations',kz:'WOW: 2 күн · 6 Локация'},
    subtitle:{ru:'Кольсай · Кайынды · Чарын · Чёрный · Лунный · Река',en:'Kolsai · Kaiyndy · Charyn · Black · Moon · River',kz:'Қолсай · Қайыңды · Шарын · Қара · Ай · Өзен'},
    description:{
      ru:'2 дня — 6 топовых локаций, проживание у местных жителей, питание по программе, вечерний костёр с гитарой. Полное погружение в природу Алматинской области.',
      en:'2 days — 6 top locations, local guesthouse accommodation, meals included, evening campfire with guitar. Full immersion in the nature of the Almaty region.',
      kz:'2 күн — 6 топ локация, жергілікті тұрғындарда тұру, тамақтану, кешкі от жағу. Алматы облысының табиғатына толық сүңгу.',
    },
    highlights:{
      ru:['6 локаций за 2 дня','Проживание в гостевом доме у местных','Питание по программе включено','Вечерняя программа: костёр, гитара','Поездка на УАЗиках до Кайынды','Вход в нац. парки включён'],
      en:['6 locations in 2 days','Local family guesthouse stay','All meals included','Evening programme: campfire, guitar','UAZ jeep ride to Kaiyndy','National park tickets included'],
      kz:['2 күнде 6 локация','Жергілікті отбасыда тұру','Тамақтану кіреді','Кешкі бағдарлама: от, гитара','Қайыңдыға УАЗ сапары','Паркке кіру кіреді'],
    },
    includes:{
      ru:['Трансфер туда и обратно','Вход в нац. парки','Проезд на УАЗиках до Кайынды','Проживание в гостевом доме (мужчины и женщины раздельно)','Питание по программе','Услуги гида','Вечерняя программа: костёр, дискотека'],
      en:['Round-trip transfer','National park tickets','UAZ jeep ride to Kaiyndy','Guesthouse accommodation (separate for men/women)','Meals per programme','Guide services','Evening programme: campfire, disco'],
      kz:['Екі жақты трансфер','Ұлттық паркке кіру билеттері','Қайыңдыға УАЗ','Қонақ үйде тұру (ер/әйел бөлек)','Бағдарлама бойынша тамақтану','Гид қызметтері','Кешкі бағдарлама: от, дискотека'],
    },
    excludes:{
      ru:['Улучшенный номер с душем/туалетом (+5 000 ₸)','2-местное размещение (+3 000 ₸)','Личные расходы'],
      en:['Upgraded room with shower/toilet (+5 000 ₸)','Double room (+3 000 ₸)','Personal expenses'],
      kz:['Жаксартылған бөлме (+5 000 ₸)','2 орынды бөлме (+3 000 ₸)','Жеке шығындар'],
    },
    accommodation:{
      ru:'Мужчины и женщины раздельно. За доп. плату 5 000 ₸ — улучшенный дом с душем и туалетом. За 3 000 ₸ — 2-местное размещение.',
      en:'Separate accommodation for men and women. Upgraded room with shower/toilet: +5 000 ₸. Double room: +3 000 ₸.',
      kz:'Ер және әйел бөлек. Жаксартылған бөлме (душ, туалет ішінде): +5 000 ₸. 2 орынды бөлме: +3 000 ₸.',
    },
    schedule:{
      ru:[
        {time:'День 1',desc:''},
        {time:'20:00',desc:'Сбор в Алматы'},{time:'20:30',desc:'Выезд'},{time:'2:00',desc:'Прибытие в посёлок'},{time:'2:30',desc:'Размещение в гостевых домах'},
        {time:'День 2',desc:''},
        {time:'7:00',desc:'Подъём'},{time:'7:30',desc:'Завтрак'},{time:'8:00',desc:'🌲 Выезд на Кайынды'},{time:'8:30',desc:'Экскурсия по Кайынды'},{time:'12:00',desc:'Возвращение в посёлок'},{time:'13:00',desc:'🍽️ Обед'},{time:'14:00',desc:'💧 Выезд на Кольсай'},{time:'14:30',desc:'Прибытие, экскурсия, свободное время'},{time:'17:30',desc:'Сбор, выезд в посёлок'},{time:'18:30',desc:'🍽️ Ужин и отдых'},{time:'21:30',desc:'🔥 Вечерняя программа: игры, гитара, костёр'},
        {time:'День 3',desc:''},
        {time:'8:00',desc:'Подъём'},{time:'8:30',desc:'Завтрак'},{time:'9:00',desc:'⬛ Чёрный Каньон'},{time:'11:00',desc:'🌙 Лунный Каньон'},{time:'12:00',desc:'🏜️ Чарынский Каньон'},{time:'15:00',desc:'Выезд в город'},{time:'19:00',desc:'🏠 Алматы'},
      ],
      en:[
        {time:'Day 1',desc:''},{time:'20:00',desc:'Meet in Almaty'},{time:'20:30',desc:'Depart'},{time:'2:00',desc:'Arrive at village'},{time:'2:30',desc:'Check-in guesthouse'},
        {time:'Day 2',desc:''},{time:'7:00',desc:'Wake up'},{time:'7:30',desc:'Breakfast'},{time:'8:00',desc:'🌲 Kaiyndy Lake'},{time:'8:30',desc:'Excursion'},{time:'12:00',desc:'Return to village'},{time:'13:00',desc:'🍽️ Lunch'},{time:'14:00',desc:'💧 Kolsai Lake'},{time:'14:30',desc:'Excursion, free time'},{time:'17:30',desc:'Return to guesthouse'},{time:'18:30',desc:'🍽️ Dinner'},{time:'21:30',desc:'🔥 Campfire, games, guitar'},
        {time:'Day 3',desc:''},{time:'8:00',desc:'Wake up'},{time:'8:30',desc:'Breakfast'},{time:'9:00',desc:'⬛ Black Canyon'},{time:'11:00',desc:'🌙 Moon Canyon'},{time:'12:00',desc:'🏜️ Charyn Canyon'},{time:'15:00',desc:'Head to Almaty'},{time:'19:00',desc:'🏠 Arrive Almaty'},
      ],
      kz:[
        {time:'1-күн',desc:''},{time:'20:00',desc:'Алматыда жиналу'},{time:'20:30',desc:'Шығу'},{time:'2:00',desc:'Ауылға жету'},{time:'2:30',desc:'Тұру'},
        {time:'2-күн',desc:''},{time:'7:00',desc:'Тұру'},{time:'7:30',desc:'Таңғы ас'},{time:'8:00',desc:'🌲 Қайыңды'},{time:'12:00',desc:'Ауылға оралу'},{time:'13:00',desc:'🍽️ Түскі ас'},{time:'14:00',desc:'💧 Қолсай'},{time:'18:30',desc:'🍽️ Кешкі ас'},{time:'21:30',desc:'🔥 Кешкі бағдарлама'},
        {time:'3-күн',desc:''},{time:'9:00',desc:'⬛ Қара Шатқал'},{time:'11:00',desc:'🌙 Ай Шатқалы'},{time:'12:00',desc:'🏜️ Шарын Шатқалы'},{time:'15:00',desc:'Алматыға шығу'},{time:'19:00',desc:'🏠 Алматы'},
      ],
    },
    dates:{
      ru:[{month:'Октябрь',dates:'3–5, 7–9, 10–12, 14–16, 17–19, 21–23, 24–26, 28–30'}],
      en:[{month:'October',dates:'3–5, 7–9, 10–12, 14–16, 17–19, 21–23, 24–26, 28–30'}],
      kz:[{month:'Қазан',dates:'3–5, 7–9, 10–12, 14–16, 17–19, 21–23, 24–26, 28–30'}],
    },
    tips:{
      ru:'💡 Обязательно: удостоверение личности, перекус, удобная обувь, тёплая одежда, дождевик, носки, наличные деньги.',
      en:'💡 Must bring: ID, snacks, comfortable shoes, warm clothes, rain jacket, socks, cash.',
      kz:'💡 Міндетті: жеке куәлік, тамақ, ыңғайлы аяқ киім, жылы киім, жаңбыр плащы, шұлық, қолма-қол ақша.',
    },
    meetPoint:{ru:'г. Алматы — точка сбора уточняется при бронировании',en:'Almaty — meeting point confirmed upon booking',kz:'Алматы — брондау кезінде нақтыланады'},
    photos:['wow2d_kaiyndy','wow2d_charyn','wow2d_charyn2'],
    coverPhoto:'wow2d_kaiyndy',
  },
]
