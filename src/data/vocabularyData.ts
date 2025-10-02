export interface VocabularyWord {
  id: number;
  arabic: string;
  bengali: string;
  meaning: string;
  root: string;
  form: string;
  occurrences: string;
  type: 'verb' | 'noun';
  image: string;
  exampleSentence?: {
    arabic: string;
    bengali: string;
    english: string;
  };
}

export const vocabularyData: VocabularyWord[] = [
  { id: 1, arabic: "قَالَ", bengali: "কালা", meaning: "বলা", root: "ق و ل", form: "I", occurrences: "১৬২৮", type: "verb", image: "/src/assets/vocab/word-1.jpg", exampleSentence: { arabic: "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي", bengali: "তিনি বললেন, হে আমার প্রভু! আমার বক্ষ প্রশস্ত করে দিন", english: "He said: 'O my Lord! Open for me my chest'" } },
  { id: 2, arabic: "كَانَ", bengali: "কানা", meaning: "হওয়া", root: "ك و ن", form: "I", occurrences: "১৩৫৮", type: "verb", image: "/src/assets/vocab/word-2.jpg", exampleSentence: { arabic: "وَكَانَ اللَّهُ غَفُورًا رَّحِيمًا", bengali: "এবং আল্লাহ ক্ষমাশীল, পরম দয়ালু", english: "And Allah is Forgiving and Merciful" } },
  { id: 3, arabic: "عَامَنَ", bengali: "আমানা", meaning: "বিশ্বাস করা", root: "ا م ن", form: "IV", occurrences: "৫৩৭", type: "verb", image: "/src/assets/vocab/word-3.jpg", exampleSentence: { arabic: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ", bengali: "রাসূল ঈমান এনেছেন যা তার প্রতি অবতীর্ণ হয়েছে", english: "The Messenger believes in what has been revealed to him" } },
  { id: 4, arabic: "عَلِمَ", bengali: "আলিমা", meaning: "জানা", root: "ع ل م", form: "I", occurrences: "৩৮২", type: "verb", image: "/src/assets/vocab/word-4.jpg", exampleSentence: { arabic: "يَعْلَمُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ", bengali: "তিনি জানেন যা আছে আকাশসমূহে এবং পৃথিবীতে", english: "He knows what is in the heavens and the earth" } },
  { id: 5, arabic: "جَعَلَ", bengali: "জাআলা", meaning: "করা, বানানো, ‎‎তৈরি করা", root: "ج ع ل", form: "I", occurrences: "৩৪০", type: "verb", image: "/src/assets/vocab/word-5.jpg", exampleSentence: { arabic: "جَعَلَ لَكُم مِّنَ الشَّجَرِ الْأَخْضَرِ نَارًا", bengali: "তিনি তোমাদের জন্য সবুজ গাছ থেকে আগুন সৃষ্টি করেছেন", english: "He has produced fire for you from the green tree" } },
  { id: 6, arabic: "كَفَرَ", bengali: "কাফারা", meaning: "অস্বীকার করা", root: "ك ف ر", form: "I", occurrences: "২৮৯", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 7, arabic: "جَاءَ", bengali: "জাআ", meaning: "আসা", root: "ج ي ا", form: "I", occurrences: "২৭৮", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 8, arabic: "عَمِلَ", bengali: "আমিলা", meaning: "কাজ করা", root: "ع م ل", form: "I", occurrences: "২৭৬", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 9, arabic: "أَتَى", bengali: "আতা", meaning: "দেওয়া", root: "ا ت ي", form: "IV", occurrences: "২৭২", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 10, arabic: "رَأَى", bengali: "রাআ", meaning: "দেখা", root: "ر ا ي", form: "I", occurrences: "২৭৯", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 11, arabic: "أَتَى", bengali: "আতা", meaning: "আসা, নিয়ে আসা", root: "ا ت ي", form: "I", occurrences: "২৬৪", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 12, arabic: "خَلَقَ", bengali: "খালাক্বা", meaning: "সৃষ্টি করা", root: "خ ل ق", form: "I", occurrences: "২৬৪", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 13, arabic: "أَنزَلَ", bengali: "আনযালা", meaning: "নাজিল করা", root: "ن ز ل", form: "IV", occurrences: "২৮৩", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 14, arabic: "كَذَّبَ", bengali: "কাযযাবা", meaning: "জ়হুীকার করা", root: "ك ذ ب", form: "II", occurrences: "১৭৬", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 15, arabic: "دَعَا", bengali: "দাআ", meaning: "আহ্বান করা", root: "د ع و", form: "I", occurrences: "১৭০", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 16, arabic: "إِنَّقَلَ", bengali: "ইত্তাক্বা", meaning: "ভয় করা, বেঁকে চলা", root: "و ق ي", form: "VIII", occurrences: "১৬৬", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 17, arabic: "هَدَى", bengali: "হালা", meaning: "সঠিক পথে পরিচালনা করা", root: "ه د ي", form: "I", occurrences: "১৪৪", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 18, arabic: "أَرَادَ", bengali: "আরাদা", meaning: "ইচ্ছা করা", root: "ر و د", form: "IV", occurrences: "১৩৯", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 19, arabic: "اتَّبَعَ", bengali: "ইত্তাবাআ", meaning: "অনুসরণ করা", root: "ت ب ع", form: "VIII", occurrences: "১৩৬", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 20, arabic: "أَرْسَلَ", bengali: "আরসালা", meaning: "প্রেরণ করা", root: "ر س ل", form: "IV", occurrences: "১৩০", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 21, arabic: "أَخَذَ", bengali: "আখাযা", meaning: "গ্রহণ করা", root: "ا خ ذ", form: "I", occurrences: "১২৭", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 22, arabic: "إِتَّخَذَ", bengali: "ইত্তাখাযা", meaning: "গ্রহণ করা", root: "ا خ ذ", form: "VIII", occurrences: "১২৪", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 23, arabic: "عَبَدَ", bengali: "আবাদা", meaning: "ইবাদত করা", root: "ع ب د", form: "I", occurrences: "১২২", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 24, arabic: "ظَلَمَ", bengali: "যালামা", meaning: "অত্যাচার করা", root: "ظ ل م", form: "I", occurrences: "১১০", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 25, arabic: "سَأَلَ", bengali: "সাআলা", meaning: "প্রশ্ন করা", root: "س ا ل", form: "I", occurrences: "১০৮", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 26, arabic: "وَجَدَ", bengali: "ওয়াজাদা", meaning: "পাওয়া", root: "و ج د", form: "I", occurrences: "১০৬", type: "verb", image: "/src/assets/vocab/word-default.jpg" },
  { id: 27, arabic: "رَبّ", bengali: "রব্ব", meaning: "প্রভু", root: "ر ب ب", form: "I", occurrences: "৯৬৩", type: "noun", image: "/src/assets/vocab/word-default.jpg" },
  { id: 28, arabic: "نَاس", bengali: "নাস", meaning: "মানুষ", root: "ا ن س", form: "I", occurrences: "২৪০", type: "noun", image: "/src/assets/vocab/word-default.jpg" },
  { id: 29, arabic: "كِتَاب", bengali: "কিতাব", meaning: "কিতাব", root: "ك ت ب", form: "I", occurrences: "٢٦٠", type: "noun", image: "/src/assets/vocab/word-default.jpg" },
  { id: 30, arabic: "آيَة", bengali: "আয়াত", meaning: "আয়াত, নিদর্শন", root: "ا ي ي", form: "I", occurrences: "٣٨٢", type: "noun", image: "/src/assets/vocab/word-default.jpg" }
];
