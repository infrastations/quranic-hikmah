export interface Book {
  id: string;
  title: {
    en: string;
    bn: string;
    ar: string;
  };
  description: {
    en: string;
    bn: string;
    ar: string;
  };
  price: string;
  originalPrice?: string;
  image: string;
  category: 'arabic' | 'specific';
  author: {
    en: string;
    bn: string;
    ar: string;
  };
}

export const booksData: Book[] = [
  {
    id: 'quran-maryada',
    title: {
      en: "The Honor of Quran Holders",
      bn: "কুরআন ধারকের মর্যাদা",
      ar: "شرف حاملي القرآن"
    },
    description: {
      en: "Discover the immense honor and status of those who memorize, recite, and live by the Quran. This book explores the virtues mentioned in Hadith.",
      bn: "যারা কুরআন মুখস্থ করেন, তিলাওয়াত করেন এবং কুরআন অনুযায়ী জীবনযাপন করেন তাদের অপরিসীম সম্মান ও মর্যাদা আবিষ্কার করুন।",
      ar: "اكتشف الشرف العظيم لحافظي القرآن"
    },
    price: "৳280",
    originalPrice: "৳350",
    image: "book-quran-maryada",
    category: 'specific',
    author: {
      en: "Muhammad Amanullah",
      bn: "মুহাম্মদ আমানুল্লাহ",
      ar: "محمد أمان الله"
    }
  },
  {
    id: 'projnamoy-jibon',
    title: {
      en: "A Wisdom-filled Pure Life",
      bn: "প্রজ্ঞাময় পরিশুদ্ধ জীবন",
      ar: "حياة طاهرة مليئة بالحكمة"
    },
    description: {
      en: "A comprehensive guide to living a pure, wisdom-filled life based on the teachings of Quran and Sunnah. Volume 1.",
      bn: "সুন্নাহর আলোকে প্রজ্ঞাময় পরিশুদ্ধ জীবন যাপনের বিস্তৃত নির্দেশিকা। প্রথম খণ্ড।",
      ar: "دليل شامل لحياة طاهرة مليئة بالحكمة"
    },
    price: "৳320",
    originalPrice: "৳400",
    image: "book-projnamoy-jibon",
    category: 'specific',
    author: {
      en: "Hazrat Mawlana Safiur Rahman Rashidi",
      bn: "হযরত মাওলানা সাফিউর রহমান রশিদী",
      ar: "حضرت مولانا صفي الرحمن رشيدي"
    }
  },
  {
    id: 'arabic-grammar',
    title: {
      en: "Arabic Grammar Made Easy (Nahw & Sarf)",
      bn: "সহজ আরবি ব্যাকরণ (নাহু ও সরফ)",
      ar: "النحو والصرف بطريقة سهلة"
    },
    description: {
      en: "A comprehensive guide to Arabic grammar covering Nahw and Sarf with practical examples from the Quran.",
      bn: "কুরআন থেকে ব্যবহারিক উদাহরণসহ নাহু এবং সরফ সম্পর্কে একটি বিস্তৃত আরবি ব্যাকরণ গাইড।",
      ar: "دليل شامل للنحو والصرف العربي"
    },
    price: "৳480",
    originalPrice: "৳600",
    image: "book-cover-6",
    category: 'arabic',
    author: {
      en: "Dr. Faisal Rahman",
      bn: "ড. ফয়সাল রহমান",
      ar: "د. فيصل رحمن"
    }
  },
  {
    id: 'tajweed-basics',
    title: {
      en: "Tajweed Fundamentals for Quran Recitation",
      bn: "কুরআন তিলাওয়াতের জন্য তাজবীদের মৌলিক বিষয়",
      ar: "أساسيات التجويد لتلاوة القرآن"
    },
    description: {
      en: "Master the art of Quranic recitation with proper pronunciation, articulation points, and tajweed rules explained simply.",
      bn: "সঠিক উচ্চারণ, মাখরাজ এবং তাজবীদের নিয়মগুলি সহজভাবে ব্যাখ্যা করে কুরআন তিলাওয়াতের শিল্পে দক্ষতা অর্জন করুন।",
      ar: "إتقان فن تلاوة القرآن بالنطق الصحيح"
    },
    price: "৳350",
    originalPrice: "৳450",
    image: "book-cover-5",
    category: 'arabic',
    author: {
      en: "Hafiz Muhammad Yunus",
      bn: "হাফেজ মুহাম্মদ ইউনুস",
      ar: "حافظ محمد يونس"
    }
  },
  {
    id: 'quran-vocab-1',
    title: {
      en: "Quranic Vocabulary - Lesson 1 & 2 (Paperback)",
      bn: "কুরআনের শব্দাবলি – লেভেল ১ ও ২ (পেপারব্যাক)",
      ar: "مفردات القرآن - الدرس ١ و ٢"
    },
    description: {
      en: "Comprehensive guide to Quranic vocabulary for beginners. Learn 100+ essential Arabic words with meanings, examples, and practical applications.",
      bn: "শিক্ষানবিসদের জন্য কুরআনিক শব্দাবলির বিস্তৃত নির্দেশিকা। অর্থ, উদাহরণ এবং ব্যবহারিক প্রয়োগসহ ১০০+ প্রয়োজনীয় আরবি শব্দ শিখুন।",
      ar: "دليل شامل للمفردات القرآنية للمبتدئين"
    },
    price: "৳220",
    originalPrice: "৳300",
    image: "book-cover-1",
    category: 'specific',
    author: {
      en: "Joharer Aal Mahmud",
      bn: "জোবায়ের আল মাহমুদ",
      ar: "جوباير آل محمود"
    }
  },
  {
    id: 'quran-vocab-2',
    title: {
      en: "Quranic Vocabulary - Lesson 1 (Paperback)",
      bn: "কুরআনের শব্দাবলি – লেভেল ১ (পেপারব্যাক)",
      ar: "مفردات القرآن - الدرس ١"
    },
    description: {
      en: "First level of Quranic vocabulary learning with detailed explanations and practice exercises.",
      bn: "বিস্তারিত ব্যাখ্যা এবং অনুশীলনসহ কুরআনিক শব্দভান্ডার শেখার প্রথম স্তর।",
      ar: "المستوى الأول من تعلم المفردات القرآنية"
    },
    price: "৳160",
    originalPrice: "৳230",
    image: "book-cover-2",
    category: 'specific',
    author: {
      en: "Joharer Aal Mahmud",
      bn: "জোবায়ের আল মাহমুদ",
      ar: "جوباير آل محمود"
    }
  },
  {
    id: 'quran-vocab-3',
    title: {
      en: "Quranic Vocabulary - Lesson 2 (Paperback)",
      bn: "কুরআনের শব্দাবলি – লেভেল ২ (পেপারব্যাক)",
      ar: "مفردات القرآن - الدرس ٢"
    },
    description: {
      en: "Advanced level Quranic vocabulary with complex grammatical structures and contextual usage.",
      bn: "জটিল ব্যাকরণগত কাঠামো এবং প্রসঙ্গিক ব্যবহার সহ উন্নত স্তরের কুরআনিক শব্দভান্ডার।",
      ar: "مفردات قرآنية متقدمة المستوى"
    },
    price: "৳150",
    originalPrice: "৳200",
    image: "book-cover-3",
    category: 'specific',
    author: {
      en: "Joharer Aal Mahmud",
      bn: "জোবায়ের আল মাহমুদ",
      ar: "جوباير آل محمود"
    }
  },
  {
    id: 'quran-maqsud',
    title: {
      en: "The Goal of the Quran (Hardcover)",
      bn: "মহাগ্রন্থ কুরআন : শব্দে শব্দে অর্থ (হার্ডকভার)",
      ar: "هدف القرآن"
    },
    description: {
      en: "Word-by-word translation and meaning of the Holy Quran with detailed explanations.",
      bn: "পবিত্র কুরআনের শব্দে শব্দে অনুবাদ এবং বিস্তারিত ব্যাখ্যা সহ অর্থ।",
      ar: "الترجمة والمعنى كلمة بكلمة للقرآن الكريم"
    },
    price: "৳930",
    originalPrice: "৳1,090",
    image: "book-cover-4",
    category: 'arabic',
    author: {
      en: "Sheikh Sha'hed Amin",
      bn: "শেখ শাহেদ আমিন",
      ar: "الشيخ شاهد أمين"
    }
  },
  {
    id: 'learn-arabic-20',
    title: {
      en: "Learn Arabic in 20 Classes",
      bn: "২০টি ক্লাসে আরবি শিখুন",
      ar: "تعلم العربية في ٢٠ درساً"
    },
    description: {
      en: "Complete Arabic course for beginners to understand Quran, Hadith, and Islamic texts in just 20 lessons.",
      bn: "মাত্র ২০টি পাঠে কুরআন, হাদিস এবং ইসলামী গ্রন্থ বুঝতে শিক্ষানবিসদের জন্য সম্পূর্ণ আরবি কোর্স।",
      ar: "دورة عربية كاملة للمبتدئين"
    },
    price: "৳50",
    originalPrice: "৳60",
    image: "book-cover-1",
    category: 'arabic',
    author: {
      en: "Dr. Abdul Karim",
      bn: "ড. আব্দুল করিম",
      ar: "د. عبد الكريم"
    }
  },
  {
    id: 'mosque-study',
    title: {
      en: "Mosque Studies: Introduction to Understanding Masjid",
      bn: "নিকটস্থ মসজিদ: মসজিদের পরিচয়",
      ar: "دراسات المسجد"
    },
    description: {
      en: "Comprehensive guide to understanding the significance, architecture, and etiquettes of the mosque.",
      bn: "মসজিদের তাৎপর্য, স্থাপত্য এবং শিষ্টাচার বোঝার জন্য বিস্তৃত নির্দেশিকা।",
      ar: "دليل شامل لفهم المسجد"
    },
    price: "৳220",
    originalPrice: "৳300",
    image: "book-cover-2",
    category: 'arabic',
    author: {
      en: "Asif Aziz",
      bn: "আসিফ আজিজ",
      ar: "آصف عزيز"
    }
  },
  {
    id: 'daily-duas',
    title: {
      en: "Daily Duas from Quran and Sunnah",
      bn: "কুরআন ও সুন্নাহ থেকে দৈনন্দিন দোয়া",
      ar: "الأدعية اليومية من القرآن والسنة"
    },
    description: {
      en: "Collection of essential daily supplications with Arabic text, transliteration, translation, and explanations.",
      bn: "আরবি পাঠ, প্রতিবর্ণীকরণ, অনুবাদ এবং ব্যাখ্যাসহ প্রয়োজনীয় দৈনন্দিন দোয়ার সংকলন।",
      ar: "مجموعة الأدعية اليومية الأساسية"
    },
    price: "৳280",
    originalPrice: "৳350",
    image: "book-cover-7",
    category: 'specific',
    author: {
      en: "Maulana Tariq Jameel",
      bn: "মাওলানা তারিক জামিল",
      ar: "مولانا طارق جميل"
    }
  }
];
