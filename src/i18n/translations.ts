import type { LanguageCode } from "./languages";

export interface UiTranslations {
  meta: {
    title: string;
    brandName: string;
    mallLabel: string;
    returnHomeAria: string;
    whatsAppAria: string;
    facebookAria: string;
    instagramAria: string;
    close: string;
  };
  nav: {
    home: string;
    menu: string;
    about: string;
    location: string;
    booking: string;
    bookViaWhatsApp: string;
    openMenuAria: string;
    closeMenuAria: string;
    siteMenuAria: string;
    primaryPagesAria: string;
  };
  langSelector: {
    buttonAria: string;
    menuButtonLabel: string;
  };
  hero: {
    heroAria: string;
    exploreMenu: string;
    featuredLead: string;
    featuredAccent: string;
    featuredSubtitle: string;
    openLabel: string;
    openingHoursAria: string;
    photoLabel: (index: number, total: number) => string;
    zoomImageAria: (index: number) => string;
    exteriorAlt: string;
  };
  menu: {
    ourWord: string;
    menuWord: string;
    subtitleLine1: string;
    subtitleLine2: string;
    categoriesAria: string;
    viewPhotoAria: (name: string) => string;
    emptyTitle: string;
    emptyBody: string;
    rights: string;
  };
  lightbox: {
    viewerAria: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
  };
  about: {
    aboutLead: string;
    restaurantAccent: string;
    bookViaWhatsApp: string;
    exploreMenu: string;
    emblemAlt: string;
    exteriorAlt: string;
    introHeading: string;
    introBody: string;
    viewHeading: string;
    viewBody: string;
    hoursHeading: string;
    hoursBody: string;
  };
  location: {
    title: string;
    venueName: string;
    floorLabel: string;
    highlight: string;
    cuisineLabel: string;
    accessibility: string;
    addressLine: string;
    dailyHoursLabel: string;
    priceRange: string;
    rating: string;
    cuisine: string;
    seafood: string;
    dailyHours: string;
    avgSpend: string;
    address: string;
    openingHours: string;
    telephone: string;
    whatsapp: string;
    facebook: string;
    instagram: string;
    chatDirectly: string;
    email: string;
    getDirections: string;
    bookOrderWhatsApp: string;
    howToGetThere: string;
    step1Title: string;
    step1Body: string;
    step2Title: string;
    step2Body: string;
    step3Title: string;
    step3Body: string;
    interactiveMapLabel: string;
    fullMap: string;
  };
  booking: {
    bookWord: string;
    nowWord: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    decreaseGuestsAria: string;
    increaseGuestsAria: string;
    person: string;
    people: string;
    selectedDishes: string;
    clearAll: string;
    removeDishAria: (name: string) => string;
    chooseDishes: string;
    editDishes: string;
    chooseDishesHint: string;
    messageLabel: string;
    messageHint: string;
    messagePlaceholder: string;
    sendWhatsApp: string;
    errorName: string;
    errorPhone: string;
    errorDate: string;
    errorTime: string;
    openingNotice: string;
    tapIfNeeded: string;
    whatsAppTitle: string;
    whatsAppName: string;
    whatsAppPhone: string;
    whatsAppDate: string;
    whatsAppTime: string;
    whatsAppGuests: string;
    whatsAppDishes: string;
    whatsAppMessage: string;
    defaultReservationMsg: string;
  };
  chooseDishes: {
    chooseWord: string;
    dishesWord: string;
    subtitle: string;
    backToBooking: string;
    searchPlaceholder: string;
    clearSearchAria: string;
    categoriesAria: string;
    noMatches: string;
    emptyTitle: string;
    emptyBody: string;
    showAll: string;
    tapToSelect: string;
    oneSelected: string;
    manySelected: string;
    addedAuto: string;
    done: string;
    clear: string;
  };
  errorBoundary: {
    message: string;
    reload: string;
  };
  pwa: {
    installApp: string;
    installOnIOS: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    offlineNotice: string;
  };
  cookies: {
    barAria: string;
    barText: string;
    accept: string;
    decline: string;
    preferences: string;
    closeAria: string;
  };
}

export const EN_TRANSLATIONS: UiTranslations = {
  meta: {
    title: "Eng Seng Restaurant — 永成餐室 | Singapore",
    brandName: "Eng Seng Restaurant",
    mallLabel: "Tampines, Singapore",
    returnHomeAria: "Return to Eng Seng Restaurant homepage",
    whatsAppAria: "Eng Seng Restaurant on WhatsApp",
    facebookAria: "Eng Seng Restaurant on Facebook",
    instagramAria: "Eng Seng Restaurant on Instagram",
    close: "Close",
  },
  nav: {
    home: "Home",
    menu: "Menu",
    about: "About the Restaurant",
    location: "Location",
    booking: "Booking",
    bookViaWhatsApp: "Book via WhatsApp",
    openMenuAria: "Open navigation menu",
    closeMenuAria: "Close navigation menu",
    siteMenuAria: "Site navigation menu",
    primaryPagesAria: "Primary pages",
  },
  langSelector: {
    buttonAria: "Select language",
    menuButtonLabel: "Language",
  },
  hero: {
    heroAria: "Eng Seng Restaurant Hero",
    exploreMenu: "Explore Menu",
    featuredLead: "FEATURED",
    featuredAccent: "DISHES",
    featuredSubtitle: "A selection of our signature seafood dishes",
    openLabel: "Open",
    openingHoursAria: "Opening Hours and Social Links",
    photoLabel: (i, total) => `Photograph ${i} of ${total}`,
    zoomImageAria: (i) => `Enlarge image ${i}`,
    exteriorAlt: "Eng Seng Restaurant (永成餐室) exterior at 9007 Tampines Street 93, Singapore",
  },
  menu: {
    ourWord: "Our",
    menuWord: "Menu",
    subtitleLine1: "Classic Singapore seafood",
    subtitleLine2: "and zi char specialties",
    categoriesAria: "Menu categories",
    viewPhotoAria: (name) => `View ${name} photograph`,
    emptyTitle: "Menu coming soon",
    emptyBody: "Updated dishes and photos for Eng Seng Restaurant will be added here shortly.",
    rights: "© 2026 Eng Seng Restaurant. All rights reserved.",
  },
  lightbox: {
    viewerAria: "Dish photograph viewer",
    closeAria: "Close photograph viewer",
    prevAria: "Previous photograph",
    nextAria: "Next photograph",
  },
  about: {
    aboutLead: "ABOUT THE",
    restaurantAccent: "RESTAURANT",
    bookViaWhatsApp: "Book via WhatsApp",
    exploreMenu: "Explore Menu",
    emblemAlt: "Eng Seng Restaurant emblem",
    exteriorAlt: "Eng Seng Restaurant storefront at 9007 Tampines Street 93, Singapore",
    introHeading: "Restaurant Introduction",
    introBody:
      "Eng Seng Restaurant (永成餐室) is a well-loved seafood restaurant in Singapore rated 4.1 stars across 802 reviews, famous for its signature Black Pepper Crab, Chilli Crab, and classic zi char specialties.",
    viewHeading: "Tampines Industrial Park A",
    viewBody:
      "Located at 9007 Tampines Street 93, Tampines Industrial Park A, Singapore 528841. Reach us on WhatsApp or phone ahead to check availability and reserve your table or crabs.",
    hoursHeading: "Opening Hours & Pricing",
    hoursBody:
      "Closed on Mondays. Tuesday – Friday: 11:00–14:00 & 16:00–20:30. Saturday – Sunday: 14:00–21:30. Average spend ranges between SGD 20 and 80 per person.",
  },
  location: {
    title: "LOCATION",
    venueName: "Eng Seng Restaurant",
    floorLabel: "Tampines Industrial Park A · Singapore",
    highlight: "9007 Tampines Street 93",
    cuisineLabel: "Seafood Restaurant",
    accessibility: "Dine-in & Takeaway",
    addressLine: "Tampines Industrial Park A, 9007 Tampines St 93, Singapore 528841, Singapore",
    dailyHoursLabel: "Mon: Closed · Tue–Fri: 11:00–14:00, 16:00–20:30 · Sat–Sun: 14:00–21:30",
    priceRange: "SGD 20 – 80",
    rating: "Rating",
    cuisine: "Cuisine",
    seafood: "Seafood",
    dailyHours: "Opening Hours",
    avgSpend: "Avg. Spend",
    address: "Address",
    openingHours: "Opening Hours",
    telephone: "Telephone",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    instagram: "Instagram",
    chatDirectly: "Chat directly",
    email: "Email",
    getDirections: "Get Directions on Google Maps",
    bookOrderWhatsApp: "Book / Order via WhatsApp",
    howToGetThere: "How to Get There",
    step1Title: "1. BY ROAD & PARKING",
    step1Body:
      "Drive via Pan-Island Expressway (PIE) Exit 4B toward Tampines Street 93 and Tampines Industrial Park A.",
    step2Title: "2. FINDING THE RESTAURANT",
    step2Body:
      "Look for the bright orange corner unit with the black signage reading 永成餐室 ENG SENG RESTAURANT at Block 9007.",
    step3Title: "3. DINE-IN & RESERVATIONS",
    step3Body:
      "Open Tuesday to Sunday (closed Mondays). Message us on WhatsApp at +65 8611 2247 to reserve early.",
    interactiveMapLabel: "INTERACTIVE MAP · TAMPINES, SINGAPORE",
    fullMap: "Full Map",
  },
  booking: {
    bookWord: "Book",
    nowWord: "Now",
    subtitle:
      "Fill in your details, pick your dishes, and send your message straight to WhatsApp.",
    nameLabel: "Your Name *",
    namePlaceholder: "Full name",
    phoneLabel: "Phone / WhatsApp Number *",
    phonePlaceholder: "+65 8000 0000",
    dateLabel: "Date *",
    timeLabel: "Time *",
    guestsLabel: "Number of Guests *",
    decreaseGuestsAria: "Decrease guests",
    increaseGuestsAria: "Increase guests",
    person: "person",
    people: "people",
    selectedDishes: "Selected Dishes",
    clearAll: "Clear all",
    removeDishAria: (name) => `Remove ${name}`,
    chooseDishes: "Choose Dishes",
    editDishes: "Choose Dishes (Edit Selection)",
    chooseDishesHint: "Tap Choose Dishes to pick items once the menu is uploaded.",
    messageLabel: "Your Message",
    messageHint:
      "Write how many crabs or dishes you would like, preferred spice level, and any requests.",
    messagePlaceholder:
      "e.g., 2 Black Pepper Crabs, 1 Chilli Crab — table for 4 people at 7:00 PM.",
    sendWhatsApp: "Send via WhatsApp",
    errorName: "Please enter your name.",
    errorPhone: "Please enter a valid phone or WhatsApp number.",
    errorDate: "Please select a date for your reservation.",
    errorTime: "Please select a time for your reservation.",
    openingNotice: "Opening WhatsApp with your message to",
    tapIfNeeded: "Tap here if needed.",
    whatsAppTitle: "Eng Seng Restaurant (Singapore)",
    whatsAppName: "Name",
    whatsAppPhone: "Phone",
    whatsAppDate: "Date",
    whatsAppTime: "Time",
    whatsAppGuests: "Guests",
    whatsAppDishes: "Selected Dishes",
    whatsAppMessage: "Message",
    defaultReservationMsg:
      "Hello Eng Seng Restaurant (9007 Tampines Street 93), I would like to make a reservation / order.",
  },
  chooseDishes: {
    chooseWord: "Choose",
    dishesWord: "Dishes",
    subtitle: "Tap every dish you want to include in your WhatsApp message.",
    backToBooking: "Back to Booking",
    searchPlaceholder: "Search dishes...",
    clearSearchAria: "Clear search",
    categoriesAria: "Dish categories",
    noMatches: "No dishes matched",
    emptyTitle: "Menu items coming soon",
    emptyBody: "Once Eng Seng Restaurant dishes are added, you can pick them here for your WhatsApp message.",
    showAll: "Show All Dishes",
    tapToSelect: "Tap dishes to select",
    oneSelected: "1 dish selected",
    manySelected: "dishes selected",
    addedAuto: "Added automatically to your booking",
    done: "Done",
    clear: "Clear",
  },
  errorBoundary: {
    message: "Something went wrong while loading this page. Please reload to continue.",
    reload: "Reload Page",
  },
  pwa: {
    installApp: "Install App",
    installOnIOS: "Add to Home Screen",
    iosTitle: "Install on iPhone / iPad",
    iosStep1: "1. Tap the Share button in Safari.",
    iosStep2: "2. Choose Add to Home Screen.",
    offlineNotice: "Offline mode — showing saved content",
  },
  cookies: {
    barAria: "Cookie notice",
    barText: "We use cookies to enhance your browsing experience.",
    accept: "Accept",
    decline: "Decline",
    preferences: "Cookie Preferences",
    closeAria: "Close cookie notice",
  },
};

export const ZH_TRANSLATIONS: UiTranslations = {
  meta: {
    title: "永成餐室 Eng Seng Restaurant | 新加坡",
    brandName: "永成餐室",
    mallLabel: "淡滨尼 · 新加坡",
    returnHomeAria: "返回永成餐室首页",
    whatsAppAria: "通过 WhatsApp 联系永成餐室",
    facebookAria: "永成餐室 Facebook",
    instagramAria: "永成餐室 Instagram",
    close: "关闭",
  },
  nav: {
    home: "首页",
    menu: "菜单",
    about: "关于餐室",
    location: "位置",
    booking: "预订",
    bookViaWhatsApp: "WhatsApp 预订",
    openMenuAria: "打开导航菜单",
    closeMenuAria: "关闭导航菜单",
    siteMenuAria: "网站导航菜单",
    primaryPagesAria: "主要页面",
  },
  langSelector: {
    buttonAria: "选择语言",
    menuButtonLabel: "语言",
  },
  hero: {
    heroAria: "永成餐室主视觉",
    exploreMenu: "浏览菜单",
    featuredLead: "招牌",
    featuredAccent: "菜品",
    featuredSubtitle: "精选海鲜与煮炒佳肴",
    openLabel: "营业",
    openingHoursAria: "营业时间与社交链接",
    photoLabel: (i, total) => `第 ${i} 张照片，共 ${total} 张`,
    zoomImageAria: (i) => `放大图片 ${i}`,
    exteriorAlt: "新加坡淡滨尼 93 街 9007 号永成餐室外景",
  },
  menu: {
    ourWord: "我们的",
    menuWord: "菜单",
    subtitleLine1: "经典新加坡海鲜",
    subtitleLine2: "与传统煮炒美味",
    categoriesAria: "菜单分类",
    viewPhotoAria: (name) => `查看${name}照片`,
    emptyTitle: "菜单即将更新",
    emptyBody: "永成餐室的最新菜品与照片即将上传。",
    rights: "© 2026 永成餐室 Eng Seng Restaurant 版权所有。",
  },
  lightbox: {
    viewerAria: "菜品照片浏览器",
    closeAria: "关闭照片浏览器",
    prevAria: "上一张",
    nextAria: "下一张",
  },
  about: {
    aboutLead: "关于",
    restaurantAccent: "餐室",
    bookViaWhatsApp: "WhatsApp 预订",
    exploreMenu: "浏览菜单",
    emblemAlt: "永成餐室标志",
    exteriorAlt: "新加坡淡滨尼 93 街 9007 号永成餐室外景",
    introHeading: "餐室简介",
    introBody:
      "永成餐室（Eng Seng Restaurant）是新加坡广受欢迎的海鲜餐室，在 802 条评价中获得 4.1 星好评，以招牌黑胡椒螃蟹、辣椒螃蟹及传统煮炒闻名。",
    viewHeading: "淡滨尼工业园 A",
    viewBody:
      "地址：9007 Tampines Street 93, Tampines Industrial Park A, Singapore 528841。欢迎提前致电或通过 WhatsApp 预订座位与螃蟹。",
    hoursHeading: "营业时间与价格",
    hoursBody:
      "星期一休息。星期二至星期五：11:00–14:00 及 16:00–20:30。星期六至星期日：14:00–21:30。人均消费约 SGD 20–80。",
  },
  location: {
    title: "位置",
    venueName: "永成餐室 Eng Seng Restaurant",
    floorLabel: "淡滨尼工业园 A · 新加坡",
    highlight: "9007 Tampines Street 93",
    cuisineLabel: "海鲜餐室",
    accessibility: "堂食与外带",
    addressLine: "Tampines Industrial Park A, 9007 Tampines St 93, Singapore 528841, Singapore",
    dailyHoursLabel: "周一：休息 · 周二至周五：11:00–14:00, 16:00–20:30 · 周六至周日：14:00–21:30",
    priceRange: "SGD 20 – 80",
    rating: "评分",
    cuisine: "菜系",
    seafood: "海鲜",
    dailyHours: "营业时间",
    avgSpend: "人均消费",
    address: "地址",
    openingHours: "营业时间",
    telephone: "电话",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    instagram: "Instagram",
    chatDirectly: "直接联系",
    email: "邮箱",
    getDirections: "在 Google 地图导航",
    bookOrderWhatsApp: "通过 WhatsApp 预订 / 点餐",
    howToGetThere: "如何前往",
    step1Title: "1. 自驾与路线",
    step1Body: "经由泛岛快速公路（PIE）4B 出口驶向淡滨尼 93 街及淡滨尼工业园 A。",
    step2Title: "2. 寻找店面",
    step2Body: "在 9007 号寻找醒目的橙色转角店面与黑色「永成餐室 ENG SENG RESTAURANT」招牌。",
    step3Title: "3. 堂食与预订",
    step3Body: "周二至周日营业（周一休息）。欢迎通过 WhatsApp +65 8611 2247 提前预订。",
    interactiveMapLabel: "互动地图 · 新加坡淡滨尼",
    fullMap: "完整地图",
  },
  booking: {
    bookWord: "立即",
    nowWord: "预订",
    subtitle: "填写您的资料，选择菜品并直接发送至 WhatsApp。",
    nameLabel: "您的姓名 *",
    namePlaceholder: "请输入姓名",
    phoneLabel: "电话 / WhatsApp 号码 *",
    phonePlaceholder: "+65 8000 0000",
    dateLabel: "日期 *",
    timeLabel: "时间 *",
    guestsLabel: "用餐人数 *",
    decreaseGuestsAria: "减少人数",
    increaseGuestsAria: "增加人数",
    person: "位",
    people: "位",
    selectedDishes: "已选菜品",
    clearAll: "清空",
    removeDishAria: (name) => `移除 ${name}`,
    chooseDishes: "选择菜品",
    editDishes: "选择菜品（修改）",
    chooseDishesHint: "菜单更新后，可点击此处选择您想要的菜品。",
    messageLabel: "留言备注",
    messageHint: "请填写所需菜品数量、口味偏好或其他要求。",
    messagePlaceholder: "例如：黑胡椒螃蟹 2 只，辣椒螃蟹 1 只，晚上 7 点 4 位。",
    sendWhatsApp: "通过 WhatsApp 发送",
    errorName: "请输入您的姓名。",
    errorPhone: "请输入有效的电话或 WhatsApp 号码。",
    errorDate: "请选择预订日期。",
    errorTime: "请选择预订时间。",
    openingNotice: "正在打开 WhatsApp 发送消息至",
    tapIfNeeded: "如未打开请点击这里。",
    whatsAppTitle: "永成餐室 Eng Seng Restaurant（新加坡）",
    whatsAppName: "姓名",
    whatsAppPhone: "电话",
    whatsAppDate: "日期",
    whatsAppTime: "时间",
    whatsAppGuests: "人数",
    whatsAppDishes: "已选菜品",
    whatsAppMessage: "备注",
    defaultReservationMsg: "您好，永成餐室（9007 Tampines Street 93），我想预订座位或点餐。",
  },
  chooseDishes: {
    chooseWord: "选择",
    dishesWord: "菜品",
    subtitle: "点击想要加入 WhatsApp 预订信息的菜品。",
    backToBooking: "返回预订",
    searchPlaceholder: "搜索菜品...",
    clearSearchAria: "清除搜索",
    categoriesAria: "菜品分类",
    noMatches: "未找到匹配的菜品",
    emptyTitle: "菜品即将上线",
    emptyBody: "永成餐室菜品上传后，您可在此直接勾选。",
    showAll: "显示全部菜品",
    tapToSelect: "点击选择菜品",
    oneSelected: "已选 1 道菜",
    manySelected: "道菜已选",
    addedAuto: "将自动加入您的预订信息",
    done: "完成",
    clear: "清空",
  },
  errorBoundary: {
    message: "页面加载时出错，请刷新页面后重试。",
    reload: "刷新页面",
  },
  pwa: {
    installApp: "安装应用",
    installOnIOS: "添加到主屏幕",
    iosTitle: "在 iPhone / iPad 上安装",
    iosStep1: "1. 点击 Safari 的分享按钮。",
    iosStep2: "2. 选择「添加到主屏幕」。",
    offlineNotice: "离线模式 — 正在显示已保存内容",
  },
  cookies: {
    barAria: "Cookie 提示",
    barText: "我们使用 Cookie 以提升您的浏览体验。",
    accept: "接受",
    decline: "拒绝",
    preferences: "Cookie 偏好",
    closeAria: "关闭 Cookie 提示",
  },
};

export const MS_TRANSLATIONS: UiTranslations = {
  meta: {
    title: "Eng Seng Restaurant — 永成餐室 | Singapura",
    brandName: "Eng Seng Restaurant",
    mallLabel: "Tampines, Singapura",
    returnHomeAria: "Kembali ke laman utama Eng Seng Restaurant",
    whatsAppAria: "Eng Seng Restaurant di WhatsApp",
    facebookAria: "Eng Seng Restaurant di Facebook",
    instagramAria: "Eng Seng Restaurant di Instagram",
    close: "Tutup",
  },
  nav: {
    home: "Utama",
    menu: "Menu",
    about: "Tentang Restoran",
    location: "Lokasi",
    booking: "Tempahan",
    bookViaWhatsApp: "Tempah melalui WhatsApp",
    openMenuAria: "Buka menu navigasi",
    closeMenuAria: "Tutup menu navigasi",
    siteMenuAria: "Menu navigasi laman",
    primaryPagesAria: "Halaman utama",
  },
  langSelector: {
    buttonAria: "Pilih bahasa",
    menuButtonLabel: "Bahasa",
  },
  hero: {
    heroAria: "Paparan Utama Eng Seng Restaurant",
    exploreMenu: "Terokai Menu",
    featuredLead: "HIDANGAN",
    featuredAccent: "ISTIMEWA",
    featuredSubtitle: "Pilihan hidangan makanan laut kegemaran kami",
    openLabel: "Buka",
    openingHoursAria: "Waktu Operasi dan Pautan Sosial",
    photoLabel: (i, total) => `Foto ${i} daripada ${total}`,
    zoomImageAria: (i) => `Besarkan imej ${i}`,
    exteriorAlt: "Bahagian luar Eng Seng Restaurant (永成餐室) di 9007 Tampines Street 93, Singapura",
  },
  menu: {
    ourWord: "Menu",
    menuWord: "Kami",
    subtitleLine1: "Makanan laut klasik Singapura",
    subtitleLine2: "dan sajian zi char asli",
    categoriesAria: "Kategori menu",
    viewPhotoAria: (name) => `Lihat foto ${name}`,
    emptyTitle: "Menu akan datang",
    emptyBody: "Senarai hidangan dan foto terkini Eng Seng Restaurant akan ditambah di sini.",
    rights: "© 2026 Eng Seng Restaurant. Hak cipta terpelihara.",
  },
  lightbox: {
    viewerAria: "Pemapar foto hidangan",
    closeAria: "Tutup pemapar foto",
    prevAria: "Foto sebelumnya",
    nextAria: "Foto seterusnya",
  },
  about: {
    aboutLead: "TENTANG",
    restaurantAccent: "RESTORAN",
    bookViaWhatsApp: "Tempah melalui WhatsApp",
    exploreMenu: "Terokai Menu",
    emblemAlt: "Lambang Eng Seng Restaurant",
    exteriorAlt: "Hadapan kedai Eng Seng Restaurant di 9007 Tampines Street 93, Singapura",
    introHeading: "Pengenalan Restoran",
    introBody:
      "Eng Seng Restaurant (永成餐室) ialah restoran makanan laut popular di Singapura dengan penarafan 4.1 bintang daripada 802 ulasan, terkenal dengan Ketam Lada Hitam, Ketam Cili dan hidangan zi char klasik.",
    viewHeading: "Tampines Industrial Park A",
    viewBody:
      "Terletak di 9007 Tampines Street 93, Tampines Industrial Park A, Singapore 528841. Hubungi kami melalui WhatsApp atau telefon lebih awal untuk tempahan meja atau ketam.",
    hoursHeading: "Waktu Operasi & Harga",
    hoursBody:
      "Tutup pada hari Isnin. Selasa – Jumaat: 11:00–14:00 & 16:00–20:30. Sabtu – Ahad: 14:00–21:30. Purata perbelanjaan sekitar SGD 20 hingga 80 seorang.",
  },
  location: {
    title: "LOKASI",
    venueName: "Eng Seng Restaurant",
    floorLabel: "Tampines Industrial Park A · Singapura",
    highlight: "9007 Tampines Street 93",
    cuisineLabel: "Restoran Makanan Laut",
    accessibility: "Makan di tempat & Bawa pulang",
    addressLine: "Tampines Industrial Park A, 9007 Tampines St 93, Singapore 528841, Singapore",
    dailyHoursLabel: "Isnin: Tutup · Sel–Jum: 11:00–14:00, 16:00–20:30 · Sab–Ahd: 14:00–21:30",
    priceRange: "SGD 20 – 80",
    rating: "Penarafan",
    cuisine: "Masakan",
    seafood: "Makanan Laut",
    dailyHours: "Waktu Operasi",
    avgSpend: "Purata Belanja",
    address: "Alamat",
    openingHours: "Waktu Operasi",
    telephone: "Telefon",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    instagram: "Instagram",
    chatDirectly: "Sembang terus",
    email: "E-mel",
    getDirections: "Dapatkan Arah di Google Maps",
    bookOrderWhatsApp: "Tempah / Pesan melalui WhatsApp",
    howToGetThere: "Cara Ke Sini",
    step1Title: "1. LALUAN JALAN RAYA",
    step1Body:
      "Gunakan Lebuhraya PIE (Susur Keluar 4B) menuju ke Tampines Street 93 dan Tampines Industrial Park A.",
    step2Title: "2. LOKASI RESTORAN",
    step2Body:
      "Cari unit sudut berwarna oren terang dengan papan tanda hitam 永成餐室 ENG SENG RESTAURANT di Blok 9007.",
    step3Title: "3. KUNJUNGAN & TEMPAHAN",
    step3Body:
      "Buka Selasa hingga Ahad (tutup Isnin). Mesej kami di WhatsApp +65 8611 2247 untuk tempahan awal.",
    interactiveMapLabel: "PETA INTERAKTIF · TAMPINES, SINGAPURA",
    fullMap: "Peta Penuh",
  },
  booking: {
    bookWord: "Tempah",
    nowWord: "Sekarang",
    subtitle:
      "Isi butiran anda, pilih hidangan dan hantar mesej terus ke WhatsApp.",
    nameLabel: "Nama Anda *",
    namePlaceholder: "Nama penuh",
    phoneLabel: "Nombor Telefon / WhatsApp *",
    phonePlaceholder: "+65 8000 0000",
    dateLabel: "Tarikh *",
    timeLabel: "Masa *",
    guestsLabel: "Bilangan Tetamu *",
    decreaseGuestsAria: "Kurangkan tetamu",
    increaseGuestsAria: "Tambah tetamu",
    person: "orang",
    people: "orang",
    selectedDishes: "Hidangan Dipilih",
    clearAll: "Kosongkan semua",
    removeDishAria: (name) => `Buang ${name}`,
    chooseDishes: "Pilih Hidangan",
    editDishes: "Pilih Hidangan (Ubah Pilihan)",
    chooseDishesHint: "Ketik Pilih Hidangan setelah menu dimuat naik.",
    messageLabel: "Mesej Anda",
    messageHint: "Nyatakan kuantiti hidangan, tahap kepedasan dan permintaan khas.",
    messagePlaceholder:
      "cth., 2 Ketam Lada Hitam, 1 Ketam Cili — meja untuk 4 orang jam 7:00 malam.",
    sendWhatsApp: "Hantar melalui WhatsApp",
    errorName: "Sila masukkan nama anda.",
    errorPhone: "Sila masukkan nombor telefon atau WhatsApp yang sah.",
    errorDate: "Sila pilih tarikh tempahan.",
    errorTime: "Sila pilih masa tempahan.",
    openingNotice: "Membuka WhatsApp dengan mesej anda ke",
    tapIfNeeded: "Ketik di sini jika perlu.",
    whatsAppTitle: "Eng Seng Restaurant (Singapura)",
    whatsAppName: "Nama",
    whatsAppPhone: "Telefon",
    whatsAppDate: "Tarikh",
    whatsAppTime: "Masa",
    whatsAppGuests: "Tetamu",
    whatsAppDishes: "Hidangan Dipilih",
    whatsAppMessage: "Mesej",
    defaultReservationMsg:
      "Helo Eng Seng Restaurant (9007 Tampines Street 93), saya ingin membuat tempahan / pesanan.",
  },
  chooseDishes: {
    chooseWord: "Pilih",
    dishesWord: "Hidangan",
    subtitle: "Ketik setiap hidangan untuk dimasukkan ke dalam mesej WhatsApp anda.",
    backToBooking: "Kembali ke Tempahan",
    searchPlaceholder: "Cari hidangan...",
    clearSearchAria: "Padam carian",
    categoriesAria: "Kategori hidangan",
    noMatches: "Tiada hidangan sepadan",
    emptyTitle: "Menu akan datang",
    emptyBody: "Apabila hidangan Eng Seng Restaurant ditambah, anda boleh memilihnya di sini.",
    showAll: "Papar Semua Hidangan",
    tapToSelect: "Ketik hidangan untuk memilih",
    oneSelected: "1 hidangan dipilih",
    manySelected: "hidangan dipilih",
    addedAuto: "Ditambah secara automatik ke tempahan anda",
    done: "Selesai",
    clear: "Kosongkan",
  },
  errorBoundary: {
    message: "Berlaku ralat semasa memuatkan halaman ini. Sila muat semula untuk meneruskan.",
    reload: "Muat Semula Halaman",
  },
  pwa: {
    installApp: "Pasang Aplikasi",
    installOnIOS: "Tambah ke Skrin Utama",
    iosTitle: "Pasang pada iPhone / iPad",
    iosStep1: "1. Ketik butang Kongsi dalam Safari.",
    iosStep2: "2. Pilih Tambah ke Skrin Utama.",
    offlineNotice: "Mod luar talian — memaparkan kandungan tersimpan",
  },
  cookies: {
    barAria: "Notis kuki",
    barText: "Kami menggunakan kuki untuk meningkatkan pengalaman melayari anda.",
    accept: "Terima",
    decline: "Tolak",
    preferences: "Tetapan Kuki",
    closeAria: "Tutup notis kuki",
  },
};

export const TA_TRANSLATIONS: UiTranslations = {
  meta: {
    title: "Eng Seng Restaurant — 永成餐室 | சிங்கப்பூர்",
    brandName: "Eng Seng Restaurant",
    mallLabel: "டம்பைன்ஸ், சிங்கப்பூர்",
    returnHomeAria: "Eng Seng Restaurant முகப்புப் பக்கத்திற்குத் திரும்பவும்",
    whatsAppAria: "WhatsApp இல் Eng Seng Restaurant",
    facebookAria: "Facebook இல் Eng Seng Restaurant",
    instagramAria: "Instagram இல் Eng Seng Restaurant",
    close: "மூடு",
  },
  nav: {
    home: "முகப்பு",
    menu: "பட்டியல்",
    about: "உணவகம் பற்றி",
    location: "இடம்",
    booking: "முன்பதிவு",
    bookViaWhatsApp: "WhatsApp மூலம் முன்பதிவு",
    openMenuAria: "வழிசெலுத்தல் மெனுவைத் திறக்கவும்",
    closeMenuAria: "வழிசெலுத்தல் மெனுவை மூடவும்",
    siteMenuAria: "தள வழிசெலுத்தல் மெனு",
    primaryPagesAria: "முக்கிய பக்கங்கள்",
  },
  langSelector: {
    buttonAria: "மொழியைத் தேர்ந்தெடுக்கவும்",
    menuButtonLabel: "மொழி",
  },
  hero: {
    heroAria: "Eng Seng Restaurant முகப்பு",
    exploreMenu: "உணவுப் பட்டியலைப் பார்க்க",
    featuredLead: "சிறப்பு",
    featuredAccent: "உணவுகள்",
    featuredSubtitle: "எங்கள் சிறப்பு கடல் உணவுகளின் தேர்வு",
    openLabel: "திறந்திருக்கும்",
    openingHoursAria: "திறக்கும் நேரம் மற்றும் சமூக இணைப்புகள்",
    photoLabel: (i, total) => `புகைப்படம் ${i} / ${total}`,
    zoomImageAria: (i) => `படம் ${i} ஐப் பெரிதாக்கவும்`,
    exteriorAlt: "சிங்கப்பூர் 9007 டம்பைன்ஸ் தெரு 93 இல் உள்ள Eng Seng Restaurant (永成餐室)",
  },
  menu: {
    ourWord: "எங்கள்",
    menuWord: "பட்டியல்",
    subtitleLine1: "பாரம்பரிய சிங்கப்பூர் கடல் உணவுகள்",
    subtitleLine2: "மற்றும் ஸி சார் சிறப்பு உணவுகள்",
    categoriesAria: "உணவுப் பிரிவுகள்",
    viewPhotoAria: (name) => `${name} புகைப்படத்தைப் பார்க்க`,
    emptyTitle: "உணவுப் பட்டியல் விரைவில்",
    emptyBody: "Eng Seng Restaurant உணவுப் பட்டியல் மற்றும் புகைப்படங்கள் விரைவில் சேர்க்கப்படும்.",
    rights: "© 2026 Eng Seng Restaurant. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  },
  lightbox: {
    viewerAria: "உணவுப் புகைப்படப் பார்வையாளர்",
    closeAria: "படப் பார்வையாளரை மூடு",
    prevAria: "முந்தைய படம்",
    nextAria: "அடுத்த படம்",
  },
  about: {
    aboutLead: "உணவகம்",
    restaurantAccent: "பற்றி",
    bookViaWhatsApp: "WhatsApp மூலம் முன்பதிவு",
    exploreMenu: "உணவுப் பட்டியல்",
    emblemAlt: "Eng Seng Restaurant சின்னம்",
    exteriorAlt: "சிங்கப்பூர் 9007 டம்பைன்ஸ் தெரு 93 இல் உள்ள Eng Seng Restaurant",
    introHeading: "உணவக அறிமுகம்",
    introBody:
      "Eng Seng Restaurant (永成餐室) என்பது சிங்கப்பூரில் 802 மதிப்பாய்வுகளில் 4.1 நட்சத்திர மதிப்பீடு பெற்ற பிரபல கடல் உணவு உணவகமாகும். கருப்பு மிளகு நண்டு, சில்லி நண்டு மற்றும் பாரம்பரிய ஸி சார் உணவுகளுக்குப் பெயர் பெற்றது.",
    viewHeading: "டம்பைன்ஸ் தொழில்துறை பூங்கா A",
    viewBody:
      "முகவரி: 9007 Tampines Street 93, Tampines Industrial Park A, Singapore 528841. மேசை அல்லது நண்டுகளை முன்பதிவு செய்ய WhatsApp அல்லது தொலைபேசியில் முன்கூட்டியே தொடர்பு கொள்ளுங்கள்.",
    hoursHeading: "திறக்கும் நேரம் & விலை",
    hoursBody:
      "திங்கள் விடுமுறை. செவ்வாய் – வெள்ளி: 11:00–14:00 & 16:00–20:30. சனி – ஞாயிறு: 14:00–21:30. சராசரி செலவு ஒருவருக்கு SGD 20 முதல் 80 வரை.",
  },
  location: {
    title: "இடம்",
    venueName: "Eng Seng Restaurant",
    floorLabel: "Tampines Industrial Park A · சிங்கப்பூர்",
    highlight: "9007 Tampines Street 93",
    cuisineLabel: "கடல் உணவு உணவகம்",
    accessibility: "உணவகத்தில் அமர்ந்து & எடுத்துச் செல்லுதல்",
    addressLine: "Tampines Industrial Park A, 9007 Tampines St 93, Singapore 528841, Singapore",
    dailyHoursLabel: "திங்கள்: விடுமுறை · செவ்–வெள்ளி: 11:00–14:00, 16:00–20:30 · சனி–ஞாயிறு: 14:00–21:30",
    priceRange: "SGD 20 – 80",
    rating: "மதிப்பீடு",
    cuisine: "உணவு வகை",
    seafood: "கடல் உணவு",
    dailyHours: "நேரம்",
    avgSpend: "சராசரி செலவு",
    address: "முகவரி",
    openingHours: "திறக்கும் நேரம்",
    telephone: "தொலைபேசி",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    instagram: "Instagram",
    chatDirectly: "நேரடியாக உரையாட",
    email: "மின்னஞ்சல்",
    getDirections: "Google Maps இல் வழி காண்க",
    bookOrderWhatsApp: "WhatsApp மூலம் முன்பதிவு / ஆர்டர்",
    howToGetThere: "இங்கு வருவது எப்படி",
    step1Title: "1. சாலை வழி",
    step1Body:
      "PIE விரைவுச்சாலையின் வெளியேற்றம் 4B வழியாக டம்பைன்ஸ் தெரு 93 மற்றும் தொழில்துறை பூங்கா A நோக்கி வாருங்கள்.",
    step2Title: "2. உணவகத்தை அடையாளம் காண்க",
    step2Body:
      "பிளாக் 9007 இல் கருப்பு பலகையில் 永成餐室 ENG SENG RESTAURANT என உள்ள பிரகாசமான ஆரஞ்சு நிற உணவகத்தைப் பாருங்கள்.",
    step3Title: "3. வருகை & முன்பதிவு",
    step3Body:
      "செவ்வாய் முதல் ஞாயிறு வரை திறந்திருக்கும் (திங்கள் விடுமுறை). +65 8611 2247 என்ற WhatsApp எண்ணில் முன்கூட்டியே முன்பதிவு செய்யுங்கள்.",
    interactiveMapLabel: "வரைபடம் · டம்பைன்ஸ், சிங்கப்பூர்",
    fullMap: "முழு வரைபடம்",
  },
  booking: {
    bookWord: "இப்போதே",
    nowWord: "முன்பதிவு",
    subtitle: "உங்கள் விவரங்களைப் பூர்த்தி செய்து WhatsApp மூலம் நேரடியாக அனுப்புங்கள்.",
    nameLabel: "உங்கள் பெயர் *",
    namePlaceholder: "முழுப் பெயர்",
    phoneLabel: "தொலைபேசி / WhatsApp எண் *",
    phonePlaceholder: "+65 8000 0000",
    dateLabel: "தேதி *",
    timeLabel: "நேரம் *",
    guestsLabel: "விருந்தினர் எண்ணிக்கை *",
    decreaseGuestsAria: "எண்ணிக்கையைக் குறை",
    increaseGuestsAria: "எண்ணிக்கையைக் கூட்டு",
    person: "நபர்",
    people: "நபர்கள்",
    selectedDishes: "தேர்ந்தெடுத்த உணவுகள்",
    clearAll: "அனைத்தையும் நீக்கு",
    removeDishAria: (name) => `${name} ஐ நீக்கு`,
    chooseDishes: "உணவுகளைத் தேர்ந்தெடு",
    editDishes: "உணவுகளைத் திருத்து",
    chooseDishesHint: "பட்டியல் பதிவேற்றப்பட்டதும் உணவுகளை இங்கே தேர்ந்தெடுக்கலாம்.",
    messageLabel: "உங்கள் செய்தி",
    messageHint: "தேவையான உணவுகளின் எண்ணிக்கை மற்றும் சிறப்பு வேண்டுகோள்களைக் குறிப்பிடவும்.",
    messagePlaceholder: "உதா: 2 கருப்பு மிளகு நண்டு, 1 சில்லி நண்டு — 4 நபர்களுக்கு மாலை 7 மணிக்கு.",
    sendWhatsApp: "WhatsApp மூலம் அனுப்பு",
    errorName: "தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.",
    errorPhone: "சரியான தொலைபேசி அல்லது WhatsApp எண்ணை உள்ளிடவும்.",
    errorDate: "முன்பதிவு தேதியைத் தேர்ந்தெடுக்கவும்.",
    errorTime: "முன்பதிவு நேரத்தைத் தேர்ந்தெடுக்கவும்.",
    openingNotice: "WhatsApp திறக்கப்படுகிறது:",
    tapIfNeeded: "தேவைப்பட்டால் இங்கே தட்டவும்.",
    whatsAppTitle: "Eng Seng Restaurant (சிங்கப்பூர்)",
    whatsAppName: "பெயர்",
    whatsAppPhone: "தொலைபேசி",
    whatsAppDate: "தேதி",
    whatsAppTime: "நேரம்",
    whatsAppGuests: "விருந்தினர்கள்",
    whatsAppDishes: "தேர்ந்தெடுத்த உணவுகள்",
    whatsAppMessage: "செய்தி",
    defaultReservationMsg:
      "வணக்கம் Eng Seng Restaurant (9007 Tampines Street 93), நான் முன்பதிவு / ஆர்டர் செய்ய விரும்புகிறேன்.",
  },
  chooseDishes: {
    chooseWord: "உணவுகளைத்",
    dishesWord: "தேர்ந்தெடு",
    subtitle: "உங்கள் WhatsApp செய்தியில் சேர்க்க விரும்பும் உணவுகளைத் தட்டவும்.",
    backToBooking: "முன்பதிவுக்குத் திரும்பு",
    searchPlaceholder: "உணவுகளைத் தேடு...",
    clearSearchAria: "தேடலை அழி",
    categoriesAria: "உணவுப் பிரிவுகள்",
    noMatches: "பொருந்தும் உணவுகள் இல்லை",
    emptyTitle: "உணவுகள் விரைவில்",
    emptyBody: "Eng Seng Restaurant உணவுகள் சேர்க்கப்பட்டதும் இங்கே தேர்ந்தெடுக்கலாம்.",
    showAll: "அனைத்தையும் காட்டு",
    tapToSelect: "தேர்ந்தெடுக்கத் தட்டவும்",
    oneSelected: "1 உணவு தேர்ந்தெடுக்கப்பட்டது",
    manySelected: "உணவுகள் தேர்ந்தெடுக்கப்பட்டன",
    addedAuto: "முன்பதிவில் தானாகச் சேர்க்கப்பட்டது",
    done: "முடிந்தது",
    clear: "அழி",
  },
  errorBoundary: {
    message: "இந்தப் பக்கத்தை ஏற்றும்போது பிழை ஏற்பட்டது. தொடர மீண்டும் ஏற்றவும்.",
    reload: "பக்கத்தை மீண்டும் ஏற்று",
  },
  pwa: {
    installApp: "ஆப்பை நிறுவு",
    installOnIOS: "முகப்புத் திரையில் சேர்",
    iosTitle: "iPhone / iPad இல் நிறுவ",
    iosStep1: "1. Safari இல் Share பொத்தானைத் தட்டவும்.",
    iosStep2: "2. Add to Home Screen என்பதைத் தேர்ந்தெடுக்கவும்.",
    offlineNotice: "ஆஃப்லைன் பயன்முறை — சேமிக்கப்பட்ட உள்ளடக்கம்",
  },
  cookies: {
    barAria: "குக்கீ அறிவிப்பு",
    barText: "உங்கள் உலாவல் அனுபவத்தை மேம்படுத்த குக்கீகளைப் பயன்படுத்துகிறோம்.",
    accept: "ஏற்கிறேன்",
    decline: "நிராகரி",
    preferences: "குக்கீ விருப்பங்கள்",
    closeAria: "குக்கீ அறிவிப்பை மூடு",
  },
};

export const TRANSLATIONS: Record<LanguageCode, UiTranslations> = {
  en: EN_TRANSLATIONS,
  zh: ZH_TRANSLATIONS,
  ms: MS_TRANSLATIONS,
  ta: TA_TRANSLATIONS,
};

export function getTranslationsForCode(code: string): UiTranslations {
  if (code === "zh" || code === "zh-SG" || code === "zh-CN") return ZH_TRANSLATIONS;
  if (code === "ms" || code === "ms-SG" || code === "ms-MY") return MS_TRANSLATIONS;
  if (code === "ta" || code === "ta-SG" || code === "ta-IN") return TA_TRANSLATIONS;
  return EN_TRANSLATIONS;
}
