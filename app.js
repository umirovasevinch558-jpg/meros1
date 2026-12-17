/* ==========================================================================
   MEROS — Two-Sided Historical Marketplace Logic (O'Z / RU / EN)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEYS = {
    lang: "meros_lang",
    cart: "meros_cart",
    userItems: "meros_user_items",
    users: "meros_users",
    currentUser: "meros_current_user",
    authSeen: "meros_auth_seen",
  };

  /* ------------------------------------------------------------------------
     Translations (O'zbek / Русский / English)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    uz: {
      brandTag: "Tarixiy buyumlar bozori",
      navBuy: "Sotib olish",
      navSell: "Sotish",
      navHow: "Qanday ishlaydi",
      navTrust: "Kafolat",
      cartBtn: "Savatcha",
      heroEyebrow: "O‘zbekistonning ishonchli antikvar va meros platformasi",
      heroTitle: 'O‘tmish qadriyatlarini <span class="accent">kashf eting</span>, asrang va bo‘lishing',
      heroSubtitle:
        "Meros — bu qadimiy tangalar, mis va sopol idishlar, qo‘lyozmalar hamda milliy san'at asarlarini ekspert tekshiruvi bilan xavfsiz sotib olish va sotish maydoni.",
      entryBuyTitle: "Sotib olish",
      entryBuyDesc: "Tasdiqlangan tarixiy buyumlar katalogini ko‘ring",
      entrySellTitle: "Buyum sotish",
      entrySellDesc: "Qadimiy buyumingizni baholating yoki e'lon bering",
      statAuth: "Ekspert tekshiruvi",
      statEra: "Asr namunalari",
      statDeal: "Xavfsiz bitim",
      showcaseBadge: "Tanlangan eksponat",
      showcaseEra: "XIX asr • Buxoro",
      showcaseName: "Naqshinkor mis choydish (Qumg‘on)",
      viewDetails: "Batafsil",
      catalogKicker: "Xaridorlar uchun",
      catalogTitle: "Tarixiy buyumlar katalogi",
      catalogDesc:
        "Har bir buyum mutaxassislar tomonidan ko‘rikdan o‘tkazilgan va kelib chiqish ma'lumoti bilan taqdim etilgan.",
      searchPlaceholder: "Buyum nomi, asr yoki shahar bo‘yicha qidirish...",
      sortLabel: "Saralash",
      sortFeatured: "Tavsiya etilgan",
      sortPriceAsc: "Narx: arzondan qimmatga",
      sortPriceDesc: "Narx: qimmatdan arzonga",
      sortNewest: "Yangi qo‘shilganlar",
      catAll: "Barchasi",
      catCoins: "Tangalar",
      catCeramics: "Sopol va mis",
      catJewelry: "Taqinchoqlar",
      catManuscripts: "Qo‘lyozma va san'at",
      catWatches: "Soat va anjomlar",
      emptyCatalog: "So‘rovingiz bo‘yicha buyum topilmadi. Filtrlarni o‘zgartirib ko‘ring.",
      resetFilters: "Barcha buyumlarni ko‘rsatish",
      howKicker: "Ikki tomonlama tizim",
      howTitle: "Meros qanday ishlaydi?",
      forBuyers: "Sotib oluvchilar uchun",
      buyerFlowTitle: "Ishonchli kolleksiya yig‘ing",
      bStep1Title: "Katalogdan tanlang",
      bStep1Desc: "Davr, toifa va byudjet bo‘yicha tarixiy buyumlarni saralang.",
      bStep2Title: "Ekspert xulosasini ko‘ring",
      bStep2Desc: "Har bir buyumning holati, kelib chiqishi va haqiqiyligi bilan tanishing.",
      bStep3Title: "Xavfsiz xarid qiling",
      bStep3Desc: "Savatcha orqali buyurtma bering — maxsus qadoqda yetkazib beriladi.",
      forSellers: "Sotuvchilar uchun",
      sellerFlowTitle: "Buyumingizga munosib xaridor toping",
      sStep1Title: "Ma'lumot va rasm yuklang",
      sStep1Desc: "Buyum haqida qisqacha ma'lumot va suratini quyidagi shaklga kiriting.",
      sStep2Title: "Bepul dastlabki baholash",
      sStep2Desc: "Tarixchi-ekspertlarimiz buyumning bozor qiymatini aniqlashda yordam beradi.",
      sStep3Title: "Katalogda sotuvga chiqaring",
      sStep3Desc: "E'loningiz kolleksionerlar va xaridorlarga darhol ko‘rinadi.",
      sellKicker: "Sotuvchilar uchun",
      sellTitle: "Tarixiy buyumingizni sotishga joylang",
      sellLead:
        "Uyingizda saqlanayotgan qadimiy tanga, mis idish, taqinchoq, eski soat yoki qo‘lyozmani sotmoqchimisiz? Ma'lumotlarni to‘ldiring — buyumingiz katalogga qo‘shiladi va mutaxassislarimiz siz bilan bog‘lanadi.",
      sellBen1: "Oldindan to‘lovsiz bepul maslahat va narx baholash",
      sellBen2: "Haqiqiy kolleksionerlar va muzey ixlosmandlariga chiqish",
      sellBen3: "Bitim yakunlangunga qadar to‘liq maxfiylik va xavfsizlik",
      yourListingsTitle: "Siz qo‘shgan e'lonlar",
      clearListings: "Tozalash",
      fItemName: "Buyum nomi *",
      fItemNamePh: "Masalan: XIX asr kumush bilaguzuk",
      fCategory: "Toifa *",
      fEra: "Taxminiy davri va hududi *",
      fEraPh: "Masalan: XIX asr, Samarqand",
      fCondition: "Holati",
      condExcellent: "A'lo (asliyatga yaqin)",
      condGood: "Yaxshi (vaqt izlari bor)",
      condRestored: "Restavratsiya qilingan",
      fPrice: "Narxi (USD) — ixtiyoriy",
      fPricePh: "Masalan: 350 (bo‘sh qoldirsangiz baholaymiz)",
      fContact: "Telefon yoki Telegram *",
      fContactPh: "+998 90 123 45 67 yoki @username",
      fDesc: "Buyum tarixi va tavsifi *",
      fDescPh: "O‘lchami, materiali, oilaviy tarixi yoki muhim belgilari haqida yozing...",
      fImage: "Buyum rasmi (ixtiyoriy)",
      fImageHint: "Rasm tanlang yoki shu yerga tashlang (JPG, PNG)",
      submitSellBtn: "E'lonni katalogga joylashtirish",
      trustKicker: "Ishonch va qonuniylik",
      trustTitle: "Nega Meros platformasini tanlashadi?",
      tCard1Title: "Ekspert autentifikatsiyasi",
      tCard1Desc: "Material, muhr, patina va ishlanish texnikasi mutaxassislar tomonidan tekshiriladi.",
      tCard2Title: "Adolatli bozor narxi",
      tCard2Desc: "Sotuvchilar ham, xaridorlar ham shaffof narxlash va ekspert bahosidan foydalanadi.",
      tCard3Title: "Madaniy qonunchilikka rioya",
      tCard3Desc: "Faqat qonuniy aylanmaga ruxsat etilgan xususiy kolleksiya va meros buyumlari qabul qilinadi.",
      footerDesc: "Tarixiy va madaniy buyumlarni sotib olish hamda sotish uchun yaratilgan zamonaviy meros galereyasi.",
      footerNav: "Bo‘limlar",
      footerContact: "Aloqa",
      footerRights: "Barcha huquqlar himoyalangan.",
      addToCart: "Savatchaga qo‘shish",
      cartTitle: "Tanlangan buyumlar",
      cartTotal: "Jami:",
      buyerNamePh: "Ismingiz",
      buyerPhonePh: "Telefon yoki Telegram (@username)",
      checkoutBtn: "Buyurtmani rasmiylashtirish",
      // Dynamic strings
      verifiedBadge: "Tekshirilgan",
      userBadge: "Yangi e'lon",
      buyShort: "Savatga",
      appraisalPrice: "Baholanmoqda",
      specCategory: "Toifa",
      specEra: "Davr va hudud",
      specCondition: "Holati",
      specSeller: "Sotuvchi / Aloqa",
      verifiedSeller: "Meros Galereyasi (Sertifikatlangan)",
      emptyCartText: "Savatchangiz bo‘sh. Katalogdan yoqqan tarixiy buyumni tanlang.",
      removeBtn: "O‘chirish",
      toastAddedCart: "Buyum savatchaga qo‘shildi",
      toastAlreadyCart: "Bu buyum allaqachon savatchada",
      toastSellRequired: "Iltimos, barcha majburiy (*) maydonlarni to‘ldiring",
      toastSellSuccess: "Buyumingiz katalogga qo‘shildi! Mutaxassislarimiz tez orada bog‘lanadi.",
      toastCheckoutEmpty: "Avval savatchaga kamida bitta buyum qo‘shing",
      toastCheckoutSuccess: "Buyurtmangiz qabul qilindi! Tez orada siz bilan bog‘lanamiz.",
      toastClearedListings: "Siz qo‘shgan e'lonlar tozalandi",
      userListingsCount: (n) => `Siz joylashtirgan ${n} ta buyum hozir katalogda ko‘rinmoqda.`,
      authNavBtn: "Kirish",
      authWelcomeTitle: "Meros platformasiga xush kelibsiz",
      authWelcomeSub:
        "Tarixiy buyumlarni xarid qilish yoki sotish uchun ro‘yxatdan o‘ting yoxud hisobingizga kiring.",
      authContinueBtn: "Platformaga o‘tish",
      authLogoutBtn: "Hisobdan chiqish",
      tabRegister: "Ro‘yxatdan o‘tish",
      tabLogin: "Kirish",
      regNameLabel: "Ism va familiya *",
      regNamePh: "Masalan: Dilnoza Karimova",
      regContactLabel: "Telefon yoki Email *",
      regContactPh: "+998 90 123 45 67",
      regPassLabel: "Parol *",
      regPassPh: "Kamida 4 ta belgi",
      regRoleLabel: "Maqsadingiz",
      roleBoth: "Sotib olish va sotish",
      roleBuyer: "Faqat sotib olish",
      roleSeller: "Faqat sotish",
      regSubmitBtn: "Ro‘yxatdan o‘tish",
      loginContactLabel: "Telefon yoki Email *",
      loginPassLabel: "Parol *",
      loginPassPh: "Parolingizni kiriting",
      loginSubmitBtn: "Tizimga kirish",
      guestSkip: "Hozircha mehmon sifatida ko‘rish →",
      toastRegRequired: "Iltimos, ism, telefon/email va parolni kiriting",
      toastRegPassShort: "Parol kamida 4 ta belgidan iborat bo‘lishi kerak",
      toastRegExists: "Bu telefon yoki email allaqachon ro‘yxatdan o‘tgan. Kirish bo‘limidan foydalaning.",
      toastRegSuccess: "Tabriklaymiz! Ro‘yxatdan muvaffaqiyatli o‘tdingiz.",
      toastLoginInvalid: "Telefon/email yoki parol noto‘g‘ri",
      toastLoginSuccess: "Xush kelibsiz! Tizimga kirdingiz.",
      toastLogoutSuccess: "Hisobingizdan chiqdingiz",
      viewCertificate: "QR Sertifikat / PDF",
      certGallerySub: "Tarixiy va madaniy meros galereyasi",
      certIdLabel: "Sertifikat №",
      certHeading: "HAQIQIYLIK SERTIFIKATI",
      certLead:
        "Ushbu hujjat quyidagi tarixiy eksponatning Meros platformasi katalogida ro‘yxatga olinganligini tasdiqlaydi.",
      certVerifiedSeal: "TASDIQLANGAN",
      certDateLabel: "Berilgan sana:",
      certQrHint: "Tekshirish uchun skanerlang",
      printCertBtn: "Chop etish / PDF saqlash",
      certStatusLabel: "Maqom",
      certStatusVerified: "Ekspert tasdiqlagan",
      certStatusPending: "Dastlabki ro‘yxat (tekshiruvda)",
    },
    ru: {
      brandTag: "Маркетплейс исторических ценностей",
      navBuy: "Купить",
      navSell: "Продать",
      navHow: "Как это работает",
      navTrust: "Гарантии",
      cartBtn: "Корзина",
      heroEyebrow: "Надёжная антикварная и культурная платформа Узбекистана",
      heroTitle: 'Откройте <span class="accent">историю</span>, сохраняйте и делитесь наследием',
      heroSubtitle:
        "Meros — это пространство для безопасной покупки и продажи старинных монет, медной и керамической посуды, рукописей и произведений искусства с экспертной проверкой.",
      entryBuyTitle: "Купить",
      entryBuyDesc: "Изучите каталог проверенных исторических предметов",
      entrySellTitle: "Продать предмет",
      entrySellDesc: "Оцените ваш антиквариат или разместите объявление",
      statAuth: "Экспертная проверка",
      statEra: "Образцы веков",
      statDeal: "Безопасная сделка",
      showcaseBadge: "Избранный экспонат",
      showcaseEra: "XIX век • Бухара",
      showcaseName: "Резной медный кувшин (Кумган)",
      viewDetails: "Подробнее",
      catalogKicker: "Для покупателей",
      catalogTitle: "Каталог исторических предметов",
      catalogDesc:
        "Каждый предмет прошёл осмотр специалистов и сопровождается историей происхождения.",
      searchPlaceholder: "Поиск по названию, веку или городу...",
      sortLabel: "Сортировка",
      sortFeatured: "Рекомендуемые",
      sortPriceAsc: "Цена: по возрастанию",
      sortPriceDesc: "Цена: по убыванию",
      sortNewest: "Сначала новые",
      catAll: "Все",
      catCoins: "Монеты",
      catCeramics: "Керамика и медь",
      catJewelry: "Украшения",
      catManuscripts: "Рукописи и искусство",
      catWatches: "Часы и приборы",
      emptyCatalog: "По вашему запросу ничего не найдено. Попробуйте изменить фильтры.",
      resetFilters: "Показать все предметы",
      howKicker: "Двусторонняя система",
      howTitle: "Как работает Meros?",
      forBuyers: "Для покупателей",
      buyerFlowTitle: "Собирайте надёжную коллекцию",
      bStep1Title: "Выберите в каталоге",
      bStep1Desc: "Фильтруйте исторические предметы по эпохе, категории и бюджету.",
      bStep2Title: "Изучите заключение эксперта",
      bStep2Desc: "Ознакомьтесь с состоянием, происхождением и подлинностью каждого лота.",
      bStep3Title: "Оформите безопасную покупку",
      bStep3Desc: "Оформите заказ через корзину — доставка в защитной упаковке.",
      forSellers: "Для продавцов",
      sellerFlowTitle: "Найдите достойного покупателя",
      sStep1Title: "Загрузите описание и фото",
      sStep1Desc: "Заполните краткую информацию и фотографию предмета в форме ниже.",
      sStep2Title: "Бесплатная предварительная оценка",
      sStep2Desc: "Наши историки-эксперты помогут определить рыночную стоимость.",
      sStep3Title: "Разместите в каталоге",
      sStep3Desc: "Ваше объявление сразу увидят коллекционеры и покупатели.",
      sellKicker: "Для продавцов",
      sellTitle: "Выставите исторический предмет на продажу",
      sellLead:
        "Хотите продать старинную монету, медный сосуд, украшение, часы или рукопись? Заполните форму — ваш предмет появится в каталоге, и наши специалисты свяжутся с вами.",
      sellBen1: "Бесплатная консультация и оценка без предоплаты",
      sellBen2: "Выход на реальных коллекционеров и ценителей искусства",
      sellBen3: "Полная конфиденциальность и безопасность сделки",
      yourListingsTitle: "Ваши объявления",
      clearListings: "Очистить",
      fItemName: "Название предмета *",
      fItemNamePh: "Например: серебряный браслет XIX века",
      fCategory: "Категория *",
      fEra: "Примерная эпоха и регион *",
      fEraPh: "Например: XIX век, Самарканд",
      fCondition: "Состояние",
      condExcellent: "Отличное (близко к оригиналу)",
      condGood: "Хорошее (следы времени)",
      condRestored: "Реставрировано",
      fPrice: "Цена (USD) — необязательно",
      fPricePh: "Например: 350 (оставьте пустым для оценки)",
      fContact: "Телефон или Telegram *",
      fContactPh: "+998 90 123 45 67 или @username",
      fDesc: "История и описание предмета *",
      fDescPh: "Укажите размеры, материал, семейную историю или важные клейма...",
      fImage: "Фотография предмета (необязательно)",
      fImageHint: "Выберите фото или перетащите сюда (JPG, PNG)",
      submitSellBtn: "Разместить в каталоге",
      trustKicker: "Доверие и законность",
      trustTitle: "Почему выбирают платформу Meros?",
      tCard1Title: "Экспертная аутентификация",
      tCard1Desc: "Специалисты проверяют материал, клейма, патину и технику исполнения.",
      tCard2Title: "Честная рыночная цена",
      tCard2Desc: "И продавцы, и покупатели получают прозрачную оценку и ценообразование.",
      tCard3Title: "Соблюдение культурного права",
      tCard3Desc: "Принимаются только частные и исторические предметы, разрешённые к обороту.",
      footerDesc: "Современная галерея наследия для покупки и продажи исторических и культурных ценностей.",
      footerNav: "Разделы",
      footerContact: "Контакты",
      footerRights: "Все права защищены.",
      addToCart: "Добавить в корзину",
      cartTitle: "Выбранные предметы",
      cartTotal: "Итого:",
      buyerNamePh: "Ваше имя",
      buyerPhonePh: "Телефон или Telegram (@username)",
      checkoutBtn: "Оформить заказ",
      verifiedBadge: "Проверено",
      userBadge: "Новое",
      buyShort: "В корзину",
      appraisalPrice: "На оценке",
      specCategory: "Категория",
      specEra: "Эпоха и регион",
      specCondition: "Состояние",
      specSeller: "Продавец / Контакт",
      verifiedSeller: "Галерея Meros (Сертифицировано)",
      emptyCartText: "Корзина пуста. Выберите понравившийся исторический предмет в каталоге.",
      removeBtn: "Удалить",
      toastAddedCart: "Предмет добавлен в корзину",
      toastAlreadyCart: "Этот предмет уже в корзине",
      toastSellRequired: "Пожалуйста, заполните все обязательные (*) поля",
      toastSellSuccess: "Предмет добавлен в каталог! Наш эксперт скоро свяжется с вами.",
      toastCheckoutEmpty: "Сначала добавьте хотя бы один предмет в корзину",
      toastCheckoutSuccess: "Заказ принят! Мы свяжемся с вами в ближайшее время.",
      toastClearedListings: "Добавленные вами объявления удалены",
      userListingsCount: (n) => `В каталоге сейчас отображается ${n} ваших объявлений.`,
      authNavBtn: "Войти",
      authWelcomeTitle: "Добро пожаловать на Meros",
      authWelcomeSub:
        "Зарегистрируйтесь или войдите в аккаунт, чтобы покупать и продавать исторические предметы.",
      authContinueBtn: "Перейти на платформу",
      authLogoutBtn: "Выйти из аккаунта",
      tabRegister: "Регистрация",
      tabLogin: "Вход",
      regNameLabel: "Имя и фамилия *",
      regNamePh: "Например: Дилноза Каримова",
      regContactLabel: "Телефон или Email *",
      regContactPh: "+998 90 123 45 67",
      regPassLabel: "Пароль *",
      regPassPh: "Минимум 4 символа",
      regRoleLabel: "Ваша цель",
      roleBoth: "Покупать и продавать",
      roleBuyer: "Только покупать",
      roleSeller: "Только продавать",
      regSubmitBtn: "Зарегистрироваться",
      loginContactLabel: "Телефон или Email *",
      loginPassLabel: "Пароль *",
      loginPassPh: "Введите пароль",
      loginSubmitBtn: "Войти в систему",
      guestSkip: "Продолжить как гость →",
      toastRegRequired: "Пожалуйста, введите имя, телефон/email и пароль",
      toastRegPassShort: "Пароль должен содержать минимум 4 символа",
      toastRegExists: "Этот контакт уже зарегистрирован. Перейдите во вкладку «Вход».",
      toastRegSuccess: "Поздравляем! Вы успешно зарегистрировались.",
      toastLoginInvalid: "Неверный телефон/email или пароль",
      toastLoginSuccess: "Добро пожаловать! Вы вошли в систему.",
      toastLogoutSuccess: "Вы вышли из аккаунта",
      viewCertificate: "QR Сертификат / PDF",
      certGallerySub: "Галерея исторического и культурного наследия",
      certIdLabel: "Сертификат №",
      certHeading: "СЕРТИФИКАТ ПОДЛИННОСТИ",
      certLead:
        "Настоящий документ подтверждает регистрацию следующего исторического экспоната в каталоге платформы Meros.",
      certVerifiedSeal: "ПОДТВЕРЖДЕНО",
      certDateLabel: "Дата выдачи:",
      certQrHint: "Сканируйте для проверки",
      printCertBtn: "Печать / Сохранить PDF",
      certStatusLabel: "Статус",
      certStatusVerified: "Проверено экспертом",
      certStatusPending: "Предварительная регистрация",
    },
    en: {
      brandTag: "Historical Heritage Marketplace",
      navBuy: "Buy",
      navSell: "Sell",
      navHow: "How It Works",
      navTrust: "Authenticity",
      cartBtn: "Cart",
      heroEyebrow: "Trusted antique & cultural heritage platform of Uzbekistan",
      heroTitle: 'Discover the <span class="accent">past</span>, preserve and share heritage',
      heroSubtitle:
        "Meros is a curated marketplace to safely buy and sell antique coins, copperware, ceramics, manuscripts, and heritage artworks with expert verification.",
      entryBuyTitle: "Buy Items",
      entryBuyDesc: "Browse verified historical & antique collections",
      entrySellTitle: "Sell Your Item",
      entrySellDesc: "Get an appraisal or list your antique item today",
      statAuth: "Expert verification",
      statEra: "Centuries covered",
      statDeal: "Secure transactions",
      showcaseBadge: "Curated Highlight",
      showcaseEra: "19th Century • Bukhara",
      showcaseName: "Engraved Copper Ewer (Qumgan)",
      viewDetails: "View Details",
      catalogKicker: "For Buyers",
      catalogTitle: "Historical Artifacts Catalog",
      catalogDesc:
        "Every artifact is inspected by specialists and presented with documented provenance.",
      searchPlaceholder: "Search by item name, century, or city...",
      sortLabel: "Sort by",
      sortFeatured: "Featured",
      sortPriceAsc: "Price: low to high",
      sortPriceDesc: "Price: high to low",
      sortNewest: "Newest listings",
      catAll: "All",
      catCoins: "Coins",
      catCeramics: "Ceramics & Copper",
      catJewelry: "Jewelry",
      catManuscripts: "Manuscripts & Art",
      catWatches: "Watches & Instruments",
      emptyCatalog: "No artifacts matched your search. Try adjusting the filters.",
      resetFilters: "Show all artifacts",
      howKicker: "Two-Sided Marketplace",
      howTitle: "How Meros Works",
      forBuyers: "For Buyers",
      buyerFlowTitle: "Collect with confidence",
      bStep1Title: "Browse the catalog",
      bStep1Desc: "Filter historical pieces by era, category, and budget.",
      bStep2Title: "Review expert notes",
      bStep2Desc: "Inspect condition, provenance, and authenticity details.",
      bStep3Title: "Purchase securely",
      bStep3Desc: "Place an order via your cart with protective museum packaging.",
      forSellers: "For Sellers",
      sellerFlowTitle: "Connect with serious collectors",
      sStep1Title: "Upload details & photo",
      sStep1Desc: "Enter your artifact's story and photo in the submission form below.",
      sStep2Title: "Free preliminary appraisal",
      sStep2Desc: "Our historians help determine fair market value.",
      sStep3Title: "Publish to the catalog",
      sStep3Desc: "Your listing immediately becomes visible to collectors and buyers.",
      sellKicker: "For Sellers",
      sellTitle: "List Your Historical Item for Sale",
      sellLead:
        "Have an antique coin, copper vessel, heirloom jewelry, vintage watch, or manuscript? Fill out the form — your item will appear in the catalog and our team will contact you.",
      sellBen1: "Free initial consultation and valuation with zero upfront fees",
      sellBen2: "Direct reach to genuine collectors and heritage enthusiasts",
      sellBen3: "Full privacy and secure transaction handling",
      yourListingsTitle: "Your Submitted Listings",
      clearListings: "Clear",
      fItemName: "Item Title *",
      fItemNamePh: "e.g., 19th-Century Silver Bracelet",
      fCategory: "Category *",
      fEra: "Approximate Era & Origin *",
      fEraPh: "e.g., 19th Century, Samarkand",
      fCondition: "Condition",
      condExcellent: "Excellent (near original)",
      condGood: "Good (authentic patina)",
      condRestored: "Restored",
      fPrice: "Asking Price (USD) — optional",
      fPricePh: "e.g., 350 (leave blank for appraisal)",
      fContact: "Phone or Telegram *",
      fContactPh: "+998 90 123 45 67 or @username",
      fDesc: "History & Description *",
      fDescPh: "Describe dimensions, material, family provenance, or markings...",
      fImage: "Item Photo (optional)",
      fImageHint: "Choose an image or drop it here (JPG, PNG)",
      submitSellBtn: "Publish Listing to Catalog",
      trustKicker: "Trust & Compliance",
      trustTitle: "Why Collectors & Sellers Choose Meros",
      tCard1Title: "Expert Authentication",
      tCard1Desc: "Specialists examine materials, hallmarks, patina, and craftsmanship.",
      tCard2Title: "Fair Market Valuation",
      tCard2Desc: "Both buyers and sellers benefit from transparent pricing and expert guidance.",
      tCard3Title: "Cultural Law Compliance",
      tCard3Desc: "Only privately held heritage items cleared for legal circulation are accepted.",
      footerDesc: "A modern heritage gallery built for buying and selling historical and cultural artifacts.",
      footerNav: "Navigation",
      footerContact: "Contact",
      footerRights: "All rights reserved.",
      addToCart: "Add to Cart",
      cartTitle: "Selected Artifacts",
      cartTotal: "Total:",
      buyerNamePh: "Your name",
      buyerPhonePh: "Phone or Telegram (@username)",
      checkoutBtn: "Submit Order Request",
      verifiedBadge: "Verified",
      userBadge: "New Listing",
      buyShort: "Add",
      appraisalPrice: "Pending Appraisal",
      specCategory: "Category",
      specEra: "Era & Origin",
      specCondition: "Condition",
      specSeller: "Seller / Contact",
      verifiedSeller: "Meros Gallery (Certified)",
      emptyCartText: "Your cart is empty. Pick a historical artifact from the catalog.",
      removeBtn: "Remove",
      toastAddedCart: "Item added to cart",
      toastAlreadyCart: "This item is already in your cart",
      toastSellRequired: "Please fill in all required (*) fields",
      toastSellSuccess: "Your item is now live in the catalog! Our specialists will contact you soon.",
      toastCheckoutEmpty: "Add at least one item to your cart first",
      toastCheckoutSuccess: "Order request received! We will contact you shortly.",
      toastClearedListings: "Your submitted listings have been cleared",
      userListingsCount: (n) => `You currently have ${n} submitted listing(s) visible in the catalog.`,
      authNavBtn: "Sign In",
      authWelcomeTitle: "Welcome to Meros",
      authWelcomeSub:
        "Register or sign in to buy and sell verified historical & cultural artifacts.",
      authContinueBtn: "Continue to Platform",
      authLogoutBtn: "Log Out",
      tabRegister: "Register",
      tabLogin: "Sign In",
      regNameLabel: "Full Name *",
      regNamePh: "e.g., Dilnoza Karimova",
      regContactLabel: "Phone or Email *",
      regContactPh: "+998 90 123 45 67",
      regPassLabel: "Password *",
      regPassPh: "At least 4 characters",
      regRoleLabel: "Your Role",
      roleBoth: "Buy & Sell",
      roleBuyer: "Buy Only",
      roleSeller: "Sell Only",
      regSubmitBtn: "Create Account",
      loginContactLabel: "Phone or Email *",
      loginPassLabel: "Password *",
      loginPassPh: "Enter your password",
      loginSubmitBtn: "Sign In",
      guestSkip: "Browse as guest for now →",
      toastRegRequired: "Please fill in name, phone/email, and password",
      toastRegPassShort: "Password must be at least 4 characters long",
      toastRegExists: "This phone or email is already registered. Please sign in.",
      toastRegSuccess: "Welcome! Your account has been created.",
      toastLoginInvalid: "Incorrect phone/email or password",
      toastLoginSuccess: "Welcome back! You are signed in.",
      toastLogoutSuccess: "You have signed out",
      viewCertificate: "QR Certificate / PDF",
      certGallerySub: "Historical & Cultural Heritage Gallery",
      certIdLabel: "Certificate No.",
      certHeading: "CERTIFICATE OF AUTHENTICITY",
      certLead:
        "This document certifies that the following historical artifact is registered in the Meros marketplace catalog.",
      certVerifiedSeal: "VERIFIED",
      certDateLabel: "Issue Date:",
      certQrHint: "Scan to verify",
      printCertBtn: "Print / Save as PDF",
      certStatusLabel: "Status",
      certStatusVerified: "Expert Verified",
      certStatusPending: "Initial Listing (Pending Review)",
    },
  };

  /* ------------------------------------------------------------------------
     Bespoke Museum SVG Artwork Generator
     ------------------------------------------------------------------------ */
  function getArtifactSVG(artKey) {
    const svgs = {
      ewer: `
        <svg viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="copperGrad" x1="70" y1="30" x2="190" y2="175" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#E5B76E"/>
              <stop offset="45%" stop-color="#B97B35"/>
              <stop offset="100%" stop-color="#6B4117"/>
            </linearGradient>
          </defs>
          <ellipse cx="130" cy="176" rx="56" ry="10" fill="rgba(0,0,0,0.16)"/>
          <path d="M105 168H155L148 152H112L105 168Z" fill="url(#copperGrad)" stroke="#4C2D0E" stroke-width="1.5"/>
          <path d="M90 118C90 92 108 78 118 68V46H142V68C152 78 170 92 170 118C170 140 154 154 130 154C106 154 90 140 90 118Z" fill="url(#copperGrad)" stroke="#4C2D0E" stroke-width="1.6"/>
          <path d="M115 46L130 24L145 46H115Z" fill="#D4A356" stroke="#4C2D0E" stroke-width="1.5"/>
          <circle cx="130" cy="21" r="4" fill="#E8C27A" stroke="#4C2D0E" stroke-width="1.4"/>
          <path d="M166 96C192 92 198 122 164 136" stroke="#9C6527" stroke-width="6" stroke-linecap="round"/>
          <path d="M96 105C72 96 64 72 56 64" stroke="#B97B35" stroke-width="5" stroke-linecap="round"/>
          <circle cx="130" cy="116" r="19" stroke="#F6DFB0" stroke-width="1.4" stroke-dasharray="3 3"/>
          <path d="M130 101L139 116L130 131L121 116L130 101Z" stroke="#F6DFB0" stroke-width="1.4"/>
        </svg>`,
      coin: `
        <svg viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="silverCoin" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#F2EFE8"/>
              <stop offset="55%" stop-color="#B9B2A2"/>
              <stop offset="100%" stop-color="#6F695D"/>
            </radialGradient>
          </defs>
          <ellipse cx="130" cy="172" rx="52" ry="9" fill="rgba(0,0,0,0.16)"/>
          <circle cx="130" cy="98" r="62" fill="url(#silverCoin)" stroke="#554F44" stroke-width="2.2"/>
          <circle cx="130" cy="98" r="52" stroke="#5A5347" stroke-width="1.3" stroke-dasharray="4 3"/>
          <circle cx="130" cy="98" r="36" stroke="#4C463B" stroke-width="1.5"/>
          <path d="M130 66L138 90L162 98L138 106L130 130L122 106L98 98L122 90L130 66Z" stroke="#4C463B" stroke-width="1.5" fill="rgba(255,255,255,0.2)"/>
          <circle cx="130" cy="98" r="7" fill="#5A5347"/>
        </svg>`,
      ceramics: `
        <svg viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="rishtonPlate" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stop-color="#FCFBF7"/>
              <stop offset="48%" stop-color="#58A4B3"/>
              <stop offset="82%" stop-color="#1E6677"/>
              <stop offset="100%" stop-color="#113F4C"/>
            </radialGradient>
            <radialGradient id="glazeShine" cx="30%" cy="28%" r="50%">
              <stop offset="0%" stop-color="rgba(255,255,255,0.45)"/>
              <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
            </radialGradient>
          </defs>
          <ellipse cx="130" cy="176" rx="64" ry="11" fill="rgba(0,0,0,0.28)"/>
          <circle cx="130" cy="98" r="68" fill="url(#rishtonPlate)" stroke="#0D313B" stroke-width="2.2"/>
          <circle cx="130" cy="98" r="56" stroke="#E8DFC5" stroke-width="1.6" stroke-dasharray="2 3"/>
          <circle cx="130" cy="98" r="40" fill="#F5F0E3" stroke="#185C6B" stroke-width="2"/>
          <path d="M130 64C138 78 148 88 164 98C148 108 138 118 130 132C122 118 112 108 96 98C112 88 122 78 130 64Z" fill="#227182"/>
          <path d="M106 74C118 82 122 86 130 98C122 110 118 114 106 122C112 110 112 86 106 74Z" fill="#174D5B" opacity="0.7"/>
          <path d="M154 74C142 82 138 86 130 98C138 110 142 114 154 122C148 110 148 86 154 74Z" fill="#174D5B" opacity="0.7"/>
          <circle cx="130" cy="98" r="10" fill="#C99944" stroke="#F5F0E3" stroke-width="1.5"/>
          <circle cx="130" cy="98" r="68" fill="url(#glazeShine)"/>
        </svg>`,
      jewelry: `
        <svg viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="silverBand" x1="65" y1="60" x2="195" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#EDEAE2"/>
              <stop offset="50%" stop-color="#ABA497"/>
              <stop offset="100%" stop-color="#6B655B"/>
            </linearGradient>
          </defs>
          <ellipse cx="130" cy="170" rx="58" ry="10" fill="rgba(0,0,0,0.16)"/>
          <ellipse cx="130" cy="104" rx="58" ry="44" stroke="url(#silverBand)" stroke-width="16"/>
          <ellipse cx="130" cy="104" rx="58" ry="44" stroke="#4E4940" stroke-width="1.4"/>
          <rect x="114" y="42" width="32" height="36" rx="12" fill="#A9342B" stroke="#DFC388" stroke-width="3"/>
          <circle cx="94" cy="65" r="7" fill="#2B7E84" stroke="#DFC388" stroke-width="2"/>
          <circle cx="166" cy="65" r="7" fill="#2B7E84" stroke="#DFC388" stroke-width="2"/>
        </svg>`,
      manuscript: `
        <svg viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="130" cy="174" rx="66" ry="9" fill="rgba(0,0,0,0.16)"/>
          <rect x="64" y="34" width="132" height="132" rx="6" fill="#EFE3C6" stroke="#6E4E26" stroke-width="2"/>
          <rect x="74" y="44" width="112" height="112" stroke="#B58938" stroke-width="2"/>
          <rect x="82" y="52" width="96" height="96" stroke="#224D43" stroke-width="1.3"/>
          <path d="M130 60L154 84L130 108L106 84L130 60Z" fill="#C2933E" opacity="0.85" stroke="#5E4016" stroke-width="1.3"/>
          <line x1="94" y1="120" x2="166" y2="120" stroke="#4B3B28" stroke-width="2" stroke-linecap="round"/>
          <line x1="100" y1="130" x2="160" y2="130" stroke="#4B3B28" stroke-width="2" stroke-linecap="round"/>
          <line x1="108" y1="140" x2="152" y2="140" stroke="#4B3B28" stroke-width="2" stroke-linecap="round"/>
        </svg>`,
      watch: `
        <svg viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="brassCase" x1="80" y1="40" x2="180" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#EAD091"/>
              <stop offset="50%" stop-color="#B98D3B"/>
              <stop offset="100%" stop-color="#6B4D18"/>
            </linearGradient>
          </defs>
          <ellipse cx="130" cy="174" rx="46" ry="9" fill="rgba(0,0,0,0.16)"/>
          <circle cx="130" cy="36" r="10" stroke="url(#brassCase)" stroke-width="3.5"/>
          <rect x="124" y="44" width="12" height="10" rx="2" fill="#9D7327"/>
          <circle cx="130" cy="108" r="56" fill="url(#brassCase)" stroke="#553C10" stroke-width="2"/>
          <circle cx="130" cy="108" r="45" fill="#FBF6EA" stroke="#7A5A1E" stroke-width="1.5"/>
          <circle cx="130" cy="108" r="3.5" fill="#2A2117"/>
          <line x1="130" y1="108" x2="130" y2="76" stroke="#2A2117" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="130" y1="108" x2="152" y2="118" stroke="#2A2117" stroke-width="2" stroke-linecap="round"/>
          <circle cx="130" cy="70" r="2" fill="#7A5A1E"/>
          <circle cx="168" cy="108" r="2" fill="#7A5A1E"/>
          <circle cx="130" cy="146" r="2" fill="#7A5A1E"/>
          <circle cx="92" cy="108" r="2" fill="#7A5A1E"/>
        </svg>`,
    };
    return svgs[artKey] || svgs.ewer;
  }

  /* ------------------------------------------------------------------------
     Curated Default Catalog Data
     ------------------------------------------------------------------------ */
  const DEFAULT_ITEMS = [
    {
      id: "meros-1",
      category: "ceramics",
      art: "ewer",
      imageUrl: "images/ewer.jpg",
      price: 480,
      featured: true,
      createdAt: 1001,
      title: {
        uz: "Naqshinkor mis choydish (Qumg‘on)",
        ru: "Резной медный кувшин (Кумган)",
        en: "Engraved Copper Ewer (Qumgan)",
      },
      era: {
        uz: "XIX asr • Buxoro",
        ru: "XIX век • Бухара",
        en: "19th Century • Bukhara",
      },
      origin: {
        uz: "Buxoro maktabi",
        ru: "Бухарская школа",
        en: "Bukhara Guild",
      },
      condition: {
        uz: "A'lo (tabiiy patina)",
        ru: "Отличное (естественная патина)",
        en: "Excellent (natural patina)",
      },
      desc: {
        uz: "Qo‘lda o‘ymakorlik usulida islimiy naqshlar bilan bezatilgan qalaylangan mis qumg‘on. Kolleksiya uchun nodir namuna.",
        ru: "Лужёный медный кумган с ручной гравировкой в стиле ислими. Редкий коллекционный экземпляр.",
        en: "Hand-engraved tinned copper ewer adorned with traditional islimi floral motifs. Rare collector piece.",
      },
    },
    {
      id: "meros-2",
      category: "coins",
      art: "coin",
      imageUrl: "images/coin.jpg",
      price: 290,
      featured: true,
      createdAt: 1002,
      title: {
        uz: "Temuriylar davri kumush tangasi",
        ru: "Серебряная монета эпохи Тимуридов",
        en: "Timurid Era Silver Tanga Coin",
      },
      era: {
        uz: "XV asr • Samarqand",
        ru: "XV век • Самарканд",
        en: "15th Century • Samarkand",
      },
      origin: {
        uz: "Samarqand zarbxonasi",
        ru: "Самаркандский монетный двор",
        en: "Samarkand Mint",
      },
      condition: {
        uz: "Yaxshi (yozuvlari aniq)",
        ru: "Хорошее (чёткая легенда)",
        en: "Good (clear calligraphy)",
      },
      desc: {
        uz: "Samarqand zarbxonasida zarb qilingan asl kumush tanga. Numizmatika ekspertizasi xulosasi mavjud.",
        ru: "Подлинная серебряная монета самаркандской чеканки. Имеется заключение нумизматической экспертизы.",
        en: "Authentic silver tanga struck at the Samarkand mint, accompanied by numismatic verification.",
      },
    },
    {
      id: "meros-3",
      category: "ceramics",
      art: "ceramics",
      price: 220,
      featured: false,
      createdAt: 1003,
      title: {
        uz: "Rishton moviy lagan (XIX asr oxiri)",
        ru: "Риштанский лаган (конец XIX века)",
        en: "Rishtan Turquoise Lagan Plate",
      },
      era: {
        uz: "XIX asr oxiri • Farg‘ona",
        ru: "Конец XIX века • Фергана",
        en: "Late 19th Century • Fergana",
      },
      origin: {
        uz: "Rishton kulolchiligi",
        ru: "Риштанская керамика",
        en: "Rishtan Pottery",
      },
      condition: {
        uz: "Yaxshi",
        ru: "Хорошее",
        en: "Good",
      },
      desc: {
        uz: "Ishqoriy sir (ishkor) bilan qoplangan an'anaviy Farg‘ona sopol lagani. Tabiiy kobalt va feruza ranglar.",
        ru: "Традиционный керамический лаган с ишкоровой глазурью. Природные оттенки кобальта и бирюзы.",
        en: "Traditional ceramic platter finished with natural plant-ash alkaline glaze in cobalt and turquoise.",
      },
    },
    {
      id: "meros-4",
      category: "jewelry",
      art: "jewelry",
      imageUrl: "images/jewelry.jpg",
      price: 360,
      featured: true,
      createdAt: 1004,
      title: {
        uz: "Aqiq ko‘zli kumush bilaguzuk",
        ru: "Серебряный браслет с сердоликом",
        en: "Silver & Carnelian Cuff Bracelet",
      },
      era: {
        uz: "XX asr boshi • Xiva",
        ru: "Начало XX века • Хива",
        en: "Early 20th Century • Khiva",
      },
      origin: {
        uz: "Xorazm zargarligi",
        ru: "Хорезмское ювелирное дело",
        en: "Khorezm Silversmithing",
      },
      condition: {
        uz: "A'lo",
        ru: "Отличное",
        en: "Excellent",
      },
      desc: {
        uz: "Qo‘l mehnati bilan kumushdan yasalgan, markazida tabiiy qizil aqiq va yonlarida feruza toshlar joylashtirilgan.",
        ru: "Браслет ручной работы из серебра со вставкой природного сердолика и бирюзы по бокам.",
        en: "Handcrafted Khorezm silver cuff inlaid with natural carnelian centerpiece and turquoise accents.",
      },
    },
    {
      id: "meros-5",
      category: "manuscripts",
      art: "manuscript",
      imageUrl: "images/manuscript.jpg",
      price: 750,
      featured: true,
      createdAt: 1005,
      title: {
        uz: "Toshbosma devon va xattotlik sahifasi",
        ru: "Литографический диван и лист каллиграфии",
        en: "Lithographic Divan & Calligraphy Folio",
      },
      era: {
        uz: "1894-yil • Toshkent",
        ru: "1894 год • Ташкент",
        en: "1894 • Tashkent",
      },
      origin: {
        uz: "Toshkent matbaasi",
        ru: "Ташкентская литография",
        en: "Tashkent Press",
      },
      condition: {
        uz: "Yaxshi (himoya qutisida)",
        ru: "Хорошее (в защитном футляре)",
        en: "Good (archival box)",
      },
      desc: {
        uz: "Nasta'liq xatida chop etilgan mumtoz she'riyat to‘plami. Qog‘oz sifati va muqovasi yaxshi saqlangan.",
        ru: "Сборник классической поэзии почерком насталик. Бумага и переплёт сохранились в достойном состоянии.",
        en: "Classical poetry edition printed in nasta'liq script with well-preserved rag paper and binding.",
      },
    },
    {
      id: "meros-6",
      category: "watches",
      art: "watch",
      imageUrl: "images/watch.jpg",
      price: 410,
      featured: false,
      createdAt: 1006,
      title: {
        uz: "Mexanik cho‘ntak soati (Latun korpus)",
        ru: "Механические карманные часы (латунь)",
        en: "Antique Brass Mechanical Pocket Watch",
      },
      era: {
        uz: "1912-yil • Kolleksiya",
        ru: "1912 год • Коллекция",
        en: "1912 • Private Collection",
      },
      origin: {
        uz: "Shveytsariya / Turkiston",
        ru: "Швейцария / Туркестан",
        en: "Swiss / Turkestan",
      },
      condition: {
        uz: "Ishlaydigan holatda",
        ru: "На ходу",
        en: "Working condition",
      },
      desc: {
        uz: "Emal siferblatli va Rim raqamli qadimiy mexanik cho‘ntak soati. Soat ustasi tomonidan tozalanib sozlangan.",
        ru: "Старинные карманные часы с эмалевым циферблатом и римскими цифрами. Обслужены часовым мастером.",
        en: "Vintage pocket watch featuring an enamel dial and Roman numerals, recently serviced.",
      },
    },
  ];

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || "uz",
    category: "all",
    search: "",
    sort: "featured",
    cart: loadJSON(STORAGE_KEYS.cart, []),
    userItems: loadJSON(STORAGE_KEYS.userItems, []),
    users: loadJSON(STORAGE_KEYS.users, []),
    currentUser: loadJSON(STORAGE_KEYS.currentUser, null),
    activeModalItemId: null,
    activeCertItemId: null,
    pendingImageDataUrl: null,
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function t(key) {
    return TRANSLATIONS[state.lang]?.[key] ?? TRANSLATIONS.uz[key] ?? key;
  }

  function getLocalizedField(field) {
    if (typeof field === "string") return field;
    return field?.[state.lang] || field?.uz || field?.en || "";
  }

  function getCategoryLabel(cat) {
    const map = {
      coins: "catCoins",
      ceramics: "catCeramics",
      jewelry: "catJewelry",
      manuscripts: "catManuscripts",
      watches: "catWatches",
    };
    return t(map[cat] || "catAll");
  }

  function getAllItems() {
    return [...state.userItems, ...DEFAULT_ITEMS];
  }

  function formatPrice(price) {
    if (!price || Number(price) <= 0) return t("appraisalPrice");
    return `$${Number(price).toLocaleString("en-US")}`;
  }

  /* ------------------------------------------------------------------------
     DOM Elements
     ------------------------------------------------------------------------ */
  const els = {
    catalogGrid: document.getElementById("catalogGrid"),
    emptyCatalog: document.getElementById("emptyCatalog"),
    searchInput: document.getElementById("searchInput"),
    sortSelect: document.getElementById("sortSelect"),
    categoryFilters: document.getElementById("categoryFilters"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    heroShowcaseArt: document.getElementById("heroShowcaseArt"),
    heroInspectBtn: document.getElementById("heroInspectBtn"),
    cartCount: document.getElementById("cartCount"),
    openCartBtn: document.getElementById("openCartBtn"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartDrawer: document.getElementById("cartDrawer"),
    cartDrawerBackdrop: document.getElementById("cartDrawerBackdrop"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartTotalAmount: document.getElementById("cartTotalAmount"),
    checkoutForm: document.getElementById("checkoutForm"),
    buyerName: document.getElementById("buyerName"),
    buyerPhone: document.getElementById("buyerPhone"),
    itemModal: document.getElementById("itemModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalMedia: document.getElementById("modalMedia"),
    modalBadges: document.getElementById("modalBadges"),
    modalTitle: document.getElementById("modalTitle"),
    modalPrice: document.getElementById("modalPrice"),
    modalDesc: document.getElementById("modalDesc"),
    modalSpecs: document.getElementById("modalSpecs"),
    modalAddToCartBtn: document.getElementById("modalAddToCartBtn"),
    modalCertBtn: document.getElementById("modalCertBtn"),
    certModal: document.getElementById("certModal"),
    closeCertBtn: document.getElementById("closeCertBtn"),
    certNumber: document.getElementById("certNumber"),
    certMedia: document.getElementById("certMedia"),
    certItemTitle: document.getElementById("certItemTitle"),
    certSpecs: document.getElementById("certSpecs"),
    certDate: document.getElementById("certDate"),
    certQrCode: document.getElementById("certQrCode"),
    printCertBtn: document.getElementById("printCertBtn"),
    sellForm: document.getElementById("sellForm"),
    sellName: document.getElementById("sellName"),
    sellCategory: document.getElementById("sellCategory"),
    sellEra: document.getElementById("sellEra"),
    sellCondition: document.getElementById("sellCondition"),
    sellPrice: document.getElementById("sellPrice"),
    sellContact: document.getElementById("sellContact"),
    sellDesc: document.getElementById("sellDesc"),
    sellImage: document.getElementById("sellImage"),
    imagePreview: document.getElementById("imagePreview"),
    uploadPlaceholder: document.getElementById("uploadPlaceholder"),
    userListingsBox: document.getElementById("userListingsBox"),
    userListingsCountText: document.getElementById("userListingsCountText"),
    clearUserListingsBtn: document.getElementById("clearUserListingsBtn"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),
    openAuthBtn: document.getElementById("openAuthBtn"),
    authAvatar: document.getElementById("authAvatar"),
    authBtnLabel: document.getElementById("authBtnLabel"),
    mobileAuthBtn: document.getElementById("mobileAuthBtn"),
    authModal: document.getElementById("authModal"),
    closeAuthBtn: document.getElementById("closeAuthBtn"),
    authLoggedInView: document.getElementById("authLoggedInView"),
    authFormsView: document.getElementById("authFormsView"),
    profileInitial: document.getElementById("profileInitial"),
    profileName: document.getElementById("profileName"),
    profileContact: document.getElementById("profileContact"),
    profileRole: document.getElementById("profileRole"),
    continueAppBtn: document.getElementById("continueAppBtn"),
    logoutBtn: document.getElementById("logoutBtn"),
    registerForm: document.getElementById("registerForm"),
    regName: document.getElementById("regName"),
    regContact: document.getElementById("regContact"),
    regPassword: document.getElementById("regPassword"),
    regRole: document.getElementById("regRole"),
    loginForm: document.getElementById("loginForm"),
    loginContact: document.getElementById("loginContact"),
    loginPassword: document.getElementById("loginPassword"),
    guestSkipBtn: document.getElementById("guestSkipBtn"),
    toast: document.getElementById("toast"),
    yearNow: document.getElementById("yearNow"),
  };

  /* ------------------------------------------------------------------------
     Language Rendering
     ------------------------------------------------------------------------ */
  function applyTranslations() {
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") {
        if (val.includes("<span")) {
          node.innerHTML = val;
        } else {
          node.textContent = val;
        }
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      node.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    renderCatalog();
    renderCart();
    renderUserListingsBanner();
    updateAuthUI();
    if (state.activeModalItemId) {
      openItemModal(state.activeModalItemId);
    }
    if (state.activeCertItemId) {
      openCertificateModal(state.activeCertItemId);
    }
  }

  /* ------------------------------------------------------------------------
     Catalog Rendering
     ------------------------------------------------------------------------ */
  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    let list = getAllItems().filter((item) => {
      if (state.category !== "all" && item.category !== state.category) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        getLocalizedField(item.title),
        getLocalizedField(item.era),
        getLocalizedField(item.origin),
        getLocalizedField(item.desc),
        getCategoryLabel(item.category),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (state.sort === "price-asc") {
      list.sort((a, b) => (a.price || 999999) - (b.price || 999999));
    } else if (state.sort === "price-desc") {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (state.sort === "newest") {
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    } else {
      list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    return list;
  }

  function renderItemMedia(item) {
    const src = item.imageDataUrl || item.imageUrl;
    if (src) {
      return `<img src="${escapeHtml(src)}" alt="${escapeHtml(getLocalizedField(item.title))}" />`;
    }
    return getArtifactSVG(item.art || mapCategoryToArt(item.category));
  }

  function mapCategoryToArt(cat) {
    const map = {
      coins: "coin",
      ceramics: "ceramics",
      jewelry: "jewelry",
      manuscripts: "manuscript",
      watches: "watch",
    };
    return map[cat] || "ewer";
  }

  function renderCatalog() {
    const items = getFilteredItems();
    els.catalogGrid.innerHTML = "";

    if (items.length === 0) {
      els.emptyCatalog.hidden = false;
      return;
    }

    els.emptyCatalog.hidden = true;
    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "item-card";
      const title = escapeHtml(getLocalizedField(item.title));
      const era = escapeHtml(getLocalizedField(item.era));
      const origin = escapeHtml(getLocalizedField(item.origin));
      const desc = escapeHtml(getLocalizedField(item.desc));
      const statusText = item.isUserListing ? t("userBadge") : t("verifiedBadge");
      const statusClass = item.isUserListing ? "item-status-tag user-added" : "item-status-tag";

      card.innerHTML = `
        <div class="item-media">
          ${renderItemMedia(item)}
          <span class="item-era-tag">${era}</span>
          <span class="${statusClass}">${escapeHtml(statusText)}</span>
        </div>
        <div class="item-body">
          <div class="item-origin">${origin} • ${escapeHtml(getCategoryLabel(item.category))}</div>
          <h3 class="item-title">${title}</h3>
          <p class="item-excerpt">${desc}</p>
          <div class="item-footer">
            <span class="item-price">${escapeHtml(formatPrice(item.price))}</span>
            <div class="item-actions">
              <button type="button" class="btn btn-outline btn-sm" data-action="inspect" data-id="${item.id}">
                ${escapeHtml(t("viewDetails"))}
              </button>
              <button type="button" class="btn btn-gold btn-sm" data-action="add" data-id="${item.id}">
                ${escapeHtml(t("buyShort"))}
              </button>
            </div>
          </div>
        </div>
      `;
      fragment.appendChild(card);
    });

    els.catalogGrid.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     Modal Details
     ------------------------------------------------------------------------ */
  function openItemModal(itemId) {
    const item = getAllItems().find((entry) => entry.id === itemId);
    if (!item) return;

    state.activeModalItemId = itemId;
    els.modalMedia.innerHTML = renderItemMedia(item);
    els.modalBadges.innerHTML = `
      <span class="modal-badge">${escapeHtml(getCategoryLabel(item.category))}</span>
      <span class="modal-badge">${escapeHtml(item.isUserListing ? t("userBadge") : t("verifiedBadge"))}</span>
    `;
    els.modalTitle.textContent = getLocalizedField(item.title);
    els.modalPrice.textContent = formatPrice(item.price);
    els.modalDesc.textContent = getLocalizedField(item.desc);

    const sellerInfo = item.isUserListing ? item.contact : t("verifiedSeller");
    els.modalSpecs.innerHTML = `
      <div><dt>${escapeHtml(t("specCategory"))}</dt><dd>${escapeHtml(getCategoryLabel(item.category))}</dd></div>
      <div><dt>${escapeHtml(t("specEra"))}</dt><dd>${escapeHtml(getLocalizedField(item.era))}</dd></div>
      <div><dt>${escapeHtml(t("specCondition"))}</dt><dd>${escapeHtml(getLocalizedField(item.condition))}</dd></div>
      <div><dt>${escapeHtml(t("specSeller"))}</dt><dd>${escapeHtml(sellerInfo)}</dd></div>
    `;

    els.itemModal.hidden = false;
  }

  function closeItemModal() {
    state.activeModalItemId = null;
    els.itemModal.hidden = true;
  }

  /* ------------------------------------------------------------------------
     Shopping Cart Drawer
     ------------------------------------------------------------------------ */
  function addToCart(itemId) {
    const exists = state.cart.includes(itemId);
    if (exists) {
      showToast(t("toastAlreadyCart"));
      return;
    }
    state.cart.push(itemId);
    saveJSON(STORAGE_KEYS.cart, state.cart);
    renderCart();
    showToast(t("toastAddedCart"));
  }

  function removeFromCart(itemId) {
    state.cart = state.cart.filter((id) => id !== itemId);
    saveJSON(STORAGE_KEYS.cart, state.cart);
    renderCart();
  }

  function renderCart() {
    const allItems = getAllItems();
    const cartObjects = state.cart
      .map((id) => allItems.find((item) => item.id === id))
      .filter(Boolean);

    // Clean orphaned IDs if user cleared listings
    if (cartObjects.length !== state.cart.length) {
      state.cart = cartObjects.map((i) => i.id);
      saveJSON(STORAGE_KEYS.cart, state.cart);
    }

    els.cartCount.textContent = String(cartObjects.length);

    if (cartObjects.length === 0) {
      els.cartItemsContainer.innerHTML = `<p style="color: var(--text-muted); font-size: 0.92rem;">${escapeHtml(
        t("emptyCartText")
      )}</p>`;
      els.cartTotalAmount.textContent = "$0";
      return;
    }

    let total = 0;
    els.cartItemsContainer.innerHTML = cartObjects
      .map((item) => {
        if (item.price > 0) total += Number(item.price);
        return `
          <div class="cart-item">
            <div class="cart-item-info">
              <strong>${escapeHtml(getLocalizedField(item.title))}</strong>
              <span>${escapeHtml(formatPrice(item.price))}</span>
            </div>
            <button type="button" class="remove-cart-btn" data-remove-id="${item.id}">
              ${escapeHtml(t("removeBtn"))}
            </button>
          </div>
        `;
      })
      .join("");

    els.cartTotalAmount.textContent = `$${total.toLocaleString("en-US")}`;
  }

  function openCart() {
    els.cartDrawerBackdrop.hidden = false;
    els.cartDrawer.hidden = false;
  }

  function closeCart() {
    els.cartDrawerBackdrop.hidden = true;
    els.cartDrawer.hidden = true;
  }

  /* ------------------------------------------------------------------------
     Seller Submission Form
     ------------------------------------------------------------------------ */
  function renderUserListingsBanner() {
    const count = state.userItems.length;
    if (count === 0) {
      els.userListingsBox.hidden = true;
      return;
    }
    els.userListingsBox.hidden = false;
    els.userListingsCountText.textContent = TRANSLATIONS[state.lang].userListingsCount(count);
  }

  function handleSellSubmit(e) {
    e.preventDefault();

    const name = els.sellName.value.trim();
    const category = els.sellCategory.value;
    const era = els.sellEra.value.trim();
    const conditionKey = els.sellCondition.value;
    const priceRaw = els.sellPrice.value.trim();
    const contact = els.sellContact.value.trim();
    const desc = els.sellDesc.value.trim();

    if (!name || !era || !contact || !desc) {
      showToast(t("toastSellRequired"));
      return;
    }

    const condMap = {
      excellent: {
        uz: TRANSLATIONS.uz.condExcellent,
        ru: TRANSLATIONS.ru.condExcellent,
        en: TRANSLATIONS.en.condExcellent,
      },
      good: {
        uz: TRANSLATIONS.uz.condGood,
        ru: TRANSLATIONS.ru.condGood,
        en: TRANSLATIONS.en.condGood,
      },
      restored: {
        uz: TRANSLATIONS.uz.condRestored,
        ru: TRANSLATIONS.ru.condRestored,
        en: TRANSLATIONS.en.condRestored,
      },
    };

    const newItem = {
      id: `user-${Date.now()}`,
      category,
      art: mapCategoryToArt(category),
      price: priceRaw ? Number(priceRaw) : 0,
      featured: false,
      createdAt: Date.now(),
      isUserListing: true,
      contact,
      imageDataUrl: state.pendingImageDataUrl || null,
      title: name,
      era,
      origin: era,
      condition: condMap[conditionKey] || condMap.good,
      desc,
    };

    state.userItems.unshift(newItem);
    saveJSON(STORAGE_KEYS.userItems, state.userItems);

    // Reset form & preview
    els.sellForm.reset();
    state.pendingImageDataUrl = null;
    els.imagePreview.hidden = true;
    els.imagePreview.src = "";
    els.uploadPlaceholder.hidden = false;

    // Show updated catalog sorted by newest so user sees their item
    state.category = "all";
    state.sort = "newest";
    els.sortSelect.value = "newest";
    document.querySelectorAll("#categoryFilters .pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.category === "all");
    });

    renderCatalog();
    renderUserListingsBanner();
    showToast(t("toastSellSuccess"));
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     Authentication (Registration & Login)
     ------------------------------------------------------------------------ */
  function getRoleLabel(role) {
    const map = {
      both: "roleBoth",
      buyer: "roleBuyer",
      seller: "roleSeller",
    };
    return t(map[role] || "roleBoth");
  }

  function updateAuthUI() {
    const user = state.currentUser;
    if (user) {
      const initial = (user.name || "M").trim().charAt(0).toUpperCase();
      const firstName = (user.name || "").trim().split(/\s+/)[0];
      els.openAuthBtn.classList.add("logged-in");
      els.authAvatar.textContent = initial;
      els.authBtnLabel.textContent = firstName || t("authNavBtn");
      els.mobileAuthBtn.textContent = `${user.name} (${getRoleLabel(user.role)})`;

      els.authLoggedInView.hidden = false;
      els.authFormsView.hidden = true;
      els.profileInitial.textContent = initial;
      els.profileName.textContent = user.name;
      els.profileContact.textContent = user.contact;
      els.profileRole.textContent = getRoleLabel(user.role);

      if (!els.sellContact.value) els.sellContact.value = user.contact;
      if (!els.buyerName.value) els.buyerName.value = user.name;
      if (!els.buyerPhone.value) els.buyerPhone.value = user.contact;
    } else {
      els.openAuthBtn.classList.remove("logged-in");
      els.authAvatar.innerHTML = `
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9">
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 20c1.7-3.4 4.5-5 7.5-5s5.8 1.6 7.5 5" />
        </svg>
      `;
      els.authBtnLabel.textContent = t("authNavBtn");
      els.mobileAuthBtn.textContent = t("authNavBtn");
      els.authLoggedInView.hidden = true;
      els.authFormsView.hidden = false;
    }
  }

  function switchAuthTab(tabName) {
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.authTab === tabName);
    });
    els.registerForm.hidden = tabName !== "register";
    els.loginForm.hidden = tabName !== "login";
  }

  function openAuthModal(defaultTab = "register") {
    updateAuthUI();
    if (!state.currentUser) {
      switchAuthTab(defaultTab);
    }
    els.authModal.hidden = false;
  }

  function closeAuthModal() {
    els.authModal.hidden = true;
    try {
      sessionStorage.setItem(STORAGE_KEYS.authSeen, "1");
    } catch {
      // Ignore storage errors
    }
  }

  function handleRegister(e) {
    e.preventDefault();
    const name = els.regName.value.trim();
    const contact = els.regContact.value.trim();
    const password = els.regPassword.value;
    const role = els.regRole.value;

    if (!name || !contact || !password) {
      showToast(t("toastRegRequired"));
      return;
    }
    if (password.length < 4) {
      showToast(t("toastRegPassShort"));
      return;
    }

    const exists = state.users.some(
      (u) => u.contact.toLowerCase() === contact.toLowerCase()
    );
    if (exists) {
      showToast(t("toastRegExists"));
      switchAuthTab("login");
      els.loginContact.value = contact;
      return;
    }

    const newUser = {
      id: `u-${Date.now()}`,
      name,
      contact,
      password,
      role,
    };

    state.users.push(newUser);
    state.currentUser = {
      id: newUser.id,
      name: newUser.name,
      contact: newUser.contact,
      role: newUser.role,
    };
    saveJSON(STORAGE_KEYS.users, state.users);
    saveJSON(STORAGE_KEYS.currentUser, state.currentUser);

    els.registerForm.reset();
    updateAuthUI();
    closeAuthModal();
    showToast(t("toastRegSuccess"));
  }

  function handleLogin(e) {
    e.preventDefault();
    const contact = els.loginContact.value.trim();
    const password = els.loginPassword.value;

    const match = state.users.find(
      (u) =>
        u.contact.toLowerCase() === contact.toLowerCase() &&
        u.password === password
    );

    if (!match) {
      showToast(t("toastLoginInvalid"));
      return;
    }

    state.currentUser = {
      id: match.id,
      name: match.name,
      contact: match.contact,
      role: match.role,
    };
    saveJSON(STORAGE_KEYS.currentUser, state.currentUser);

    els.loginForm.reset();
    updateAuthUI();
    closeAuthModal();
    showToast(t("toastLoginSuccess"));
  }

  function handleLogout() {
    state.currentUser = null;
    saveJSON(STORAGE_KEYS.currentUser, null);
    updateAuthUI();
    closeAuthModal();
    showToast(t("toastLogoutSuccess"));
  }

  /* ------------------------------------------------------------------------
     Authenticity Certificate & Scannable QR Code
     ------------------------------------------------------------------------ */
  function buildQrFallbackSvg(seedText) {
    let hash = 0;
    for (let i = 0; i < seedText.length; i += 1) {
      hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
    }
    let cells = "";
    const size = 7;
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        const isCorner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
        const bit = ((hash >> ((r * size + c) % 24)) & 1) === 1;
        if (isCorner || bit) {
          cells += `<rect x="${c * 10 + 5}" y="${r * 10 + 5}" width="8" height="8" rx="1.5" fill="#18201c"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${cells}</svg>`;
  }

  function renderQrSvg(urlText) {
    if (typeof window.qrcode === "function") {
      try {
        const qr = window.qrcode(0, "M");
        qr.addData(urlText);
        qr.make();
        return qr.createSvgTag({ scalable: true, margin: 1 });
      } catch {
        // Fallback below if library fails
      }
    }
    return buildQrFallbackSvg(urlText);
  }

  function formatCertCode(itemId) {
    const clean = String(itemId).replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    return `MRS-${new Date().getFullYear()}-${clean.slice(-6).padStart(6, "0")}`;
  }

  function openCertificateModal(itemId) {
    const item = getAllItems().find((entry) => entry.id === itemId);
    if (!item) return;

    state.activeCertItemId = itemId;
    const certCode = formatCertCode(item.id);
    const baseHref = window.location.href.split("?")[0].split("#")[0];
    const verifyUrl = `${baseHref}?item=${encodeURIComponent(item.id)}`;

    els.certNumber.textContent = certCode;
    els.certMedia.innerHTML = renderItemMedia(item);
    els.certItemTitle.textContent = getLocalizedField(item.title);
    els.certDate.textContent = new Date().toLocaleDateString(
      state.lang === "ru" ? "ru-RU" : state.lang === "en" ? "en-US" : "uz-UZ"
    );

    const statusLabel = item.isUserListing
      ? t("certStatusPending")
      : t("certStatusVerified");

    els.certSpecs.innerHTML = `
      <div><dt>${escapeHtml(t("specCategory"))}</dt><dd>${escapeHtml(getCategoryLabel(item.category))}</dd></div>
      <div><dt>${escapeHtml(t("specEra"))}</dt><dd>${escapeHtml(getLocalizedField(item.era))}</dd></div>
      <div><dt>${escapeHtml(t("specCondition"))}</dt><dd>${escapeHtml(getLocalizedField(item.condition))}</dd></div>
      <div><dt>${escapeHtml(t("certStatusLabel"))}</dt><dd>${escapeHtml(statusLabel)}</dd></div>
    `;

    els.certQrCode.innerHTML = renderQrSvg(verifyUrl);
    els.certModal.hidden = false;
  }

  function closeCertificateModal() {
    state.activeCertItemId = null;
    els.certModal.hidden = true;
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     Event Listeners & Init
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Language Switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem(STORAGE_KEYS.lang, state.lang);
        applyTranslations();
      });
    });

    // Hero Showcase inspect button
    els.heroInspectBtn.addEventListener("click", () => openItemModal("meros-1"));

    // Search & Sort
    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalog();
    });

    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    // Category Pills
    els.categoryFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      state.category = btn.dataset.category;
      els.categoryFilters.querySelectorAll(".pill").forEach((p) => {
        p.classList.toggle("active", p === btn);
      });
      renderCatalog();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.category = "all";
      state.search = "";
      els.searchInput.value = "";
      els.categoryFilters.querySelectorAll(".pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.category === "all");
      });
      renderCatalog();
    });

    // Catalog Card Actions
    els.catalogGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === "inspect") openItemModal(id);
      if (action === "add") addToCart(id);
    });

    // Modal
    els.closeModalBtn.addEventListener("click", closeItemModal);
    els.itemModal.addEventListener("click", (e) => {
      if (e.target === els.itemModal) closeItemModal();
    });
    els.modalAddToCartBtn.addEventListener("click", () => {
      if (state.activeModalItemId) {
        addToCart(state.activeModalItemId);
        closeItemModal();
      }
    });
    els.modalCertBtn.addEventListener("click", () => {
      if (state.activeModalItemId) {
        const id = state.activeModalItemId;
        closeItemModal();
        openCertificateModal(id);
      }
    });

    // Certificate Modal Events
    els.closeCertBtn.addEventListener("click", closeCertificateModal);
    els.certModal.addEventListener("click", (e) => {
      if (e.target === els.certModal) closeCertificateModal();
    });
    els.printCertBtn.addEventListener("click", () => window.print());

    // Cart Drawer
    els.openCartBtn.addEventListener("click", openCart);
    els.closeCartBtn.addEventListener("click", closeCart);
    els.cartDrawerBackdrop.addEventListener("click", closeCart);
    els.cartItemsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-remove-id]");
      if (btn) removeFromCart(btn.dataset.removeId);
    });

    els.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.cart.length === 0) {
        showToast(t("toastCheckoutEmpty"));
        return;
      }
      state.cart = [];
      saveJSON(STORAGE_KEYS.cart, state.cart);
      els.checkoutForm.reset();
      renderCart();
      closeCart();
      showToast(t("toastCheckoutSuccess"));
    });

    // Sell Form & Image Upload
    els.sellImage.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        state.pendingImageDataUrl = ev.target?.result || null;
        if (state.pendingImageDataUrl) {
          els.imagePreview.src = state.pendingImageDataUrl;
          els.imagePreview.hidden = false;
          els.uploadPlaceholder.hidden = true;
        }
      };
      reader.readAsDataURL(file);
    });

    els.sellForm.addEventListener("submit", handleSellSubmit);

    els.clearUserListingsBtn.addEventListener("click", () => {
      state.userItems = [];
      saveJSON(STORAGE_KEYS.userItems, []);
      renderCatalog();
      renderCart();
      renderUserListingsBanner();
      showToast(t("toastClearedListings"));
    });

    // Mobile Menu
    els.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !els.mobileNav.hidden;
      els.mobileNav.hidden = isOpen;
      els.mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    els.mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.mobileNav.hidden = true;
        els.mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Auth Modal Events
    els.openAuthBtn.addEventListener("click", () => openAuthModal("register"));
    els.mobileAuthBtn.addEventListener("click", () => {
      els.mobileNav.hidden = true;
      els.mobileMenuBtn.setAttribute("aria-expanded", "false");
      openAuthModal("register");
    });
    els.closeAuthBtn.addEventListener("click", closeAuthModal);
    els.guestSkipBtn.addEventListener("click", closeAuthModal);
    els.continueAppBtn.addEventListener("click", closeAuthModal);
    els.authModal.addEventListener("click", (e) => {
      if (e.target === els.authModal) closeAuthModal();
    });
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchAuthTab(tab.dataset.authTab));
    });
    els.registerForm.addEventListener("submit", handleRegister);
    els.loginForm.addEventListener("submit", handleLogin);
    els.logoutBtn.addEventListener("click", handleLogout);

    // ESC closes modals/drawers
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeItemModal();
        closeCertificateModal();
        closeCart();
        closeAuthModal();
      }
    });
  }

  function init() {
    els.yearNow.textContent = String(new Date().getFullYear());
    els.heroShowcaseArt.innerHTML = renderItemMedia(DEFAULT_ITEMS[0]);
    bindEvents();
    applyTranslations();

    const params = new URLSearchParams(window.location.search);
    const linkedItemId = params.get("item");
    if (linkedItemId && getAllItems().some((entry) => entry.id === linkedItemId)) {
      openItemModal(linkedItemId);
      return;
    }

    if (!state.currentUser && !sessionStorage.getItem(STORAGE_KEYS.authSeen)) {
      openAuthModal("register");
    }
  }

  init();
})();
