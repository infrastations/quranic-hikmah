export interface Article {
  id: string;
  title: {
    en: string;
    bn: string;
    ar: string;
  };
  summary: {
    en: string;
    bn: string;
    ar: string;
  };
  content: {
    en: string;
    bn: string;
    ar: string;
  };
  image: string;
  date: string;
  author: {
    en: string;
    bn: string;
    ar: string;
  };
  category: string;
}

export const articlesData: Article[] = [
  {
    id: 'light-in-darkness',
    title: {
      en: "Finding Light in the Darkness of the Quran",
      bn: "আমার আলোয় ছড়ানো কুরআনের তিনটি আয়াত",
      ar: "العثور على النور في ظلام القرآن"
    },
    summary: {
      en: "Discover three powerful verses from the Quran that bring light and guidance to our lives during difficult times.",
      bn: "কুরআন থেকে তিনটি শক্তিশালী আয়াত আবিষ্কার করুন যা কঠিন সময়ে আমাদের জীবনে আলো এবং দিকনির্দেশনা নিয়ে আসে।",
      ar: "اكتشف ثلاث آيات قوية من القرآن"
    },
    content: {
      en: "The Holy Quran contains verses that illuminate our path during the darkest moments of life. These three verses specifically address finding peace, understanding divine wisdom, and maintaining faith during trials...",
      bn: "পবিত্র কুরআন এমন আয়াত ধারণ করে যা জীবনের সবচেয়ে অন্ধকার মুহূর্তে আমাদের পথ আলোকিত করে। এই তিনটি আয়াত বিশেষভাবে শান্তি খোঁজা, ঐশ্বরিক প্রজ্ঞা বোঝা এবং পরীক্ষার সময় বিশ্বাস বজায় রাখার কথা বলে...",
      ar: "يحتوي القرآن الكريم على آيات تنير طريقنا"
    },
    image: "article-prayer",
    date: "2025-09-15",
    author: {
      en: "Dr. Talha Tasnim",
      bn: "ড. তালহা তাসনিম",
      ar: "د. طلحة تسنيم"
    },
    category: "Spiritual"
  },
  {
    id: 'time-management',
    title: {
      en: "What is Ism Al-Zarf? How to Use It?",
      bn: "ইসমুল মাকান اسم المكان কী? কীভাবে ব্যবহার হয়?",
      ar: "ما هو اسم الظرف؟ كيفية استخدامه؟"
    },
    summary: {
      en: "Learn about the grammatical concept of Ism Al-Zarf (noun of time and place) in Arabic and its usage in Quranic context.",
      bn: "আরবি ভাষায় ইসমুল জ়র্ফ (সময় এবং স্থানের বিশেষ্য) এর ব্যাকরণগত ধারণা এবং কুরআনিক প্রসঙ্গে এর ব্যবহার সম্পর্কে জানুন।",
      ar: "تعلم عن المفهوم النحوي لاسم الظرف"
    },
    content: {
      en: "Ism Al-Zarf is an essential concept in Arabic grammar that refers to nouns indicating time or place. Understanding this grammatical structure is crucial for properly comprehending Quranic verses...",
      bn: "ইসমুল জ়র্ফ আরবি ব্যাকরণের একটি অপরিহার্য ধারণা যা সময় বা স্থান নির্দেশকারী বিশেষ্যকে বোঝায়। কুরআনিক আয়াত সঠিকভাবে বোঝার জন্য এই ব্যাকরণগত কাঠামো বোঝা অত্যন্ত গুরুত্বপূর্ণ...",
      ar: "اسم الظرف مفهوم أساسي في النحو العربي"
    },
    image: "article-time",
    date: "2025-09-10",
    author: {
      en: "Prof. Ruhul Amin Rushd",
      bn: "অধ্যাপক রুহুল আমিন রুশদ",
      ar: "البروفيسور رحول أمين رشد"
    },
    category: "Grammar"
  },
  {
    id: 'madrasah-teaching',
    title: {
      en: "Successful Madrasah Teaching Methods",
      bn: "মাদ্রাসায় পড়েও যা শিখতে পারিনি!",
      ar: "طرق التدريس الناجحة في المدرسة"
    },
    summary: {
      en: "Exploring modern teaching methodologies that can enhance traditional Islamic education in madrasahs.",
      bn: "ঐতিহ্যবাহী ইসলামী শিক্ষাকে উন্নত করতে পারে এমন আধুনিক শিক্ষা পদ্ধতি অন্বেষণ করা।",
      ar: "استكشاف منهجيات التدريس الحديثة"
    },
    content: {
      en: "Traditional madrasah education has immense value, but incorporating modern pedagogical approaches can significantly enhance learning outcomes. This article explores effective teaching methods...",
      bn: "ঐতিহ্যবাহী মাদ্রাসা শিক্ষার অপরিসীম মূল্য রয়েছে, তবে আধুনিক শিক্ষাগত পদ্ধতি অন্তর্ভুক্ত করা শেখার ফলাফলকে উল্লেখযোগ্যভাবে বৃদ্ধি করতে পারে...",
      ar: "التعليم التقليدي في المدرسة له قيمة هائلة"
    },
    image: "article-mosque",
    date: "2025-09-05",
    author: {
      en: "Abu Salam",
      bn: "আবু সালাম",
      ar: "أبو سلام"
    },
    category: "Education"
  },
  {
    id: 'understand-quran',
    title: {
      en: "Understanding the Quran in a New Light",
      bn: "কুরআনকে নতুনভাবে জানতে পেরেছি",
      ar: "فهم القرآن في ضوء جديد"
    },
    summary: {
      en: "Personal journey of discovering deeper meanings and wisdom within the verses of the Holy Quran through proper Arabic understanding.",
      bn: "সঠিক আরবি বোঝার মাধ্যমে পবিত্র কুরআনের আয়াতের মধ্যে গভীর অর্থ এবং প্রজ্ঞা আবিষ্কারের ব্যক্তিগত যাত্রা।",
      ar: "رحلة شخصية لاكتشاف معاني أعمق"
    },
    content: {
      en: "Many Muslims read the Quran without fully understanding its Arabic text. This article shares insights from students who discovered the profound beauty of the Quran after learning Arabic...",
      bn: "অনেক মুসলমান আরবি পাঠ্য সম্পূর্ণভাবে না বুঝেই কুরআন পড়েন। এই নিবন্ধটি এমন শিক্ষার্থীদের অন্তর্দৃষ্টি শেয়ার করে যারা আরবি শেখার পরে কুরআনের গভীর সৌন্দর্য আবিষ্কার করেছেন...",
      ar: "يقرأ الكثير من المسلمين القرآن"
    },
    image: "article-4",
    date: "2025-08-28",
    author: {
      en: "Mariam Aasila",
      bn: "মারিয়াম আসিলা",
      ar: "مريم أصيلة"
    },
    category: "Testimonial"
  },
  {
    id: 'general-students',
    title: {
      en: "Islamic Education for General Students",
      bn: "জেনারেল স্টুডেন্টদের জন্য উপযোগী",
      ar: "التعليم الإسلامي للطلاب العامين"
    },
    summary: {
      en: "How students from general education backgrounds can effectively learn Quranic Arabic and Islamic studies.",
      bn: "সাধারণ শিক্ষা পটভূমির শিক্ষার্থীরা কীভাবে কার্যকরভাবে কুরআনিক আরবি এবং ইসলামিক স্টাডিজ শিখতে পারে।",
      ar: "كيف يمكن للطلاب من خلفيات التعليم العام"
    },
    content: {
      en: "Students without prior Islamic education background often feel intimidated by Arabic learning. This guide provides a structured approach for general students to master Quranic Arabic...",
      bn: "পূর্ববর্তী ইসলামিক শিক্ষা পটভূমি ছাড়া শিক্ষার্থীরা প্রায়শই আরবি শেখায় ভীত বোধ করে। এই নির্দেশিকা সাধারণ শিক্ষার্থীদের কুরআনিক আরবি আয়ত্ত করার জন্য একটি কাঠামোগত পদ্ধতি সরবরাহ করে...",
      ar: "غالبًا ما يشعر الطلاب بدون خلفية"
    },
    image: "article-5",
    date: "2025-08-20",
    author: {
      en: "Dr. Liaquat Hossen",
      bn: "ড. লিয়াকত হোসেন",
      ar: "د. لياقت حسين"
    },
    category: "Education"
  },
  {
    id: 'loving-enemy',
    title: {
      en: "Loving Your Enemy According to Islam",
      bn: "হৃদয়কে লক্ষ্য করে কখন বলুন, কাকে লক্ষ্য করে নয়",
      ar: "محبة العدو وفقًا للإسلام"
    },
    summary: {
      en: "Islamic perspective on forgiveness, compassion, and dealing with those who wrong us, guided by Quranic teachings.",
      bn: "ইসলামিক দৃষ্টিকোণ থেকে ক্ষমা, করুণা এবং যারা আমাদের ক্ষতি করে তাদের সাথে মোকাবেলা, কুরআনিক শিক্ষা দ্বারা পরিচালিত।",
      ar: "المنظور الإسلامي للمغفرة والرحمة"
    },
    content: {
      en: "Islam teaches us profound lessons about forgiveness and compassion, even towards those who have wronged us. The Quran provides guidance on when and how to show mercy...",
      bn: "ইসলাম আমাদের ক্ষমা এবং করুণা সম্পর্কে গভীর শিক্ষা দেয়, এমনকি যারা আমাদের ক্ষতি করেছে তাদের প্রতিও। কুরআন কখন এবং কীভাবে দয়া দেখাতে হবে সে সম্পর্কে দিকনির্দেশনা প্রদান করে...",
      ar: "يعلمنا الإسلام دروسًا عميقة"
    },
    image: "article-6",
    date: "2025-08-15",
    author: {
      en: "Sheikh Ahmad Tashfiq",
      bn: "শেখ আহমাদ তাশফিক",
      ar: "الشيخ أحمد تشفيق"
    },
    category: "Spiritual"
  },
  {
    id: 'ramadan-preparation',
    title: {
      en: "Spiritual Preparation for Ramadan",
      bn: "রমজানের জন্য আধ্যাত্মিক প্রস্তুতি",
      ar: "الاستعداد الروحي لرمضان"
    },
    summary: {
      en: "A comprehensive guide to preparing your heart and soul for the blessed month of Ramadan through Quranic practices.",
      bn: "কুরআনিক অনুশীলনের মাধ্যমে পবিত্র রমজান মাসের জন্য আপনার হৃদয় এবং আত্মাকে প্রস্তুত করার একটি বিস্তৃত গাইড।",
      ar: "دليل شامل لتحضير قلبك وروحك لشهر رمضان المبارك"
    },
    content: {
      en: "Ramadan is the most blessed month in the Islamic calendar. This article provides practical steps to prepare spiritually, including increasing Quran recitation, night prayers, and self-reflection...",
      bn: "রমজান ইসলামিক ক্যালেন্ডারে সবচেয়ে বরকতময় মাস। এই নিবন্ধটি আধ্যাত্মিকভাবে প্রস্তুতি নেওয়ার ব্যবহারিক পদক্ষেপ প্রদান করে...",
      ar: "رمضان هو أكثر الشهور بركة في التقويم الإسلامي"
    },
    image: "article-4",
    date: "2025-10-01",
    author: {
      en: "Ustaz Ibrahim Khan",
      bn: "উস্তাজ ইব্রাহিম খান",
      ar: "الأستاذ إبراهيم خان"
    },
    category: "Spiritual"
  },
  {
    id: 'arabic-poetry',
    title: {
      en: "The Beauty of Arabic Poetry in the Quran",
      bn: "কুরআনে আরবি কবিতার সৌন্দর্য",
      ar: "جمال الشعر العربي في القرآن"
    },
    summary: {
      en: "Exploring the literary excellence and poetic elements that make the Quran a masterpiece of Arabic literature.",
      bn: "কুরআনকে আরবি সাহিত্যের মাস্টারপিস করে তুলেছে এমন সাহিত্যিক উৎকর্ষতা এবং কাব্যিক উপাদানগুলি অন্বেষণ করা।",
      ar: "استكشاف التميز الأدبي والعناصر الشعرية"
    },
    content: {
      en: "The Quran's linguistic beauty has captivated scholars for over 1400 years. This article delves into the rhetorical devices, metaphors, and structural beauty of Quranic Arabic...",
      bn: "কুরআনের ভাষাগত সৌন্দর্য ১৪০০ বছরেরও বেশি সময় ধরে পণ্ডিতদের মুগ্ধ করেছে। এই নিবন্ধটি কুরআনিক আরবির অলঙ্কারশাস্ত্র, রূপক এবং কাঠামোগত সৌন্দর্য নিয়ে আলোচনা করে...",
      ar: "لقد أسر الجمال اللغوي للقرآن العلماء لأكثر من ١٤٠٠ عام"
    },
    image: "article-5",
    date: "2025-09-25",
    author: {
      en: "Prof. Aminah Siddiqui",
      bn: "অধ্যাপক আমিনা সিদ্দিকী",
      ar: "البروفيسور أمينة صديقي"
    },
    category: "Grammar"
  },
  {
    id: 'family-quran',
    title: {
      en: "Building a Quran-Centered Family",
      bn: "কুরআন-কেন্দ্রিক পরিবার গঠন",
      ar: "بناء أسرة محورها القرآن"
    },
    summary: {
      en: "Practical tips for incorporating Quranic teachings and Arabic learning into daily family life and raising righteous children.",
      bn: "দৈনন্দিন পারিবারিক জীবনে কুরআনিক শিক্ষা এবং আরবি শেখার অন্তর্ভুক্ত করা এবং সৎ সন্তান লালন-পালনের ব্যবহারিক টিপস।",
      ar: "نصائح عملية لدمج تعاليم القرآن وتعلم العربية في الحياة الأسرية"
    },
    content: {
      en: "The family is the foundation of a strong Muslim community. This article shares practical strategies for making Quran a central part of family life, from daily recitations to learning Arabic together...",
      bn: "পরিবার একটি শক্তিশালী মুসলিম সম্প্রদায়ের ভিত্তি। এই নিবন্ধটি কুরআনকে পারিবারিক জীবনের কেন্দ্রীয় অংশ করার জন্য ব্যবহারিক কৌশল শেয়ার করে...",
      ar: "الأسرة هي أساس المجتمع المسلم القوي"
    },
    image: "article-6",
    date: "2025-09-18",
    author: {
      en: "Sister Fatima Zahra",
      bn: "বোন ফাতিমা জাহরা",
      ar: "الأخت فاطمة الزهراء"
    },
    category: "Education"
  }
];
