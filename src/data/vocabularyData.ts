export interface VocabularyWord {
  id: number;
  arabic: string;
  bengali: string;
  meaning: string;
  root: string;
  form: string;
  occurrences: string;
  type: 'verb' | 'noun';
}

export const vocabularyData: VocabularyWord[] = [
  { id: 1, arabic: "قَالَ", bengali: "কালা", meaning: "বলা", root: "ق و ل", form: "I", occurrences: "১৬২৮", type: "verb" },
  { id: 2, arabic: "كَانَ", bengali: "কানা", meaning: "হওয়া", root: "ك و ن", form: "I", occurrences: "১৩৫৮", type: "verb" },
  { id: 3, arabic: "عَامَنَ", bengali: "আমানা", meaning: "বিশ্বাস করা", root: "ا م ن", form: "IV", occurrences: "৫৩৭", type: "verb" },
  { id: 4, arabic: "عَلِمَ", bengali: "আলিমা", meaning: "জানা", root: "ع ل م", form: "I", occurrences: "৩৮২", type: "verb" },
  { id: 5, arabic: "جَعَلَ", bengali: "জাআলা", meaning: "করা, বানানো, ‎‎তৈরি করা", root: "ج ع ل", form: "I", occurrences: "৩৪০", type: "verb" },
  { id: 6, arabic: "كَفَرَ", bengali: "কাফারা", meaning: "অস্বীকার করা", root: "ك ف ر", form: "I", occurrences: "২৮৯", type: "verb" },
  { id: 7, arabic: "جَاءَ", bengali: "জাআ", meaning: "আসা", root: "ج ي ا", form: "I", occurrences: "২৭৮", type: "verb" },
  { id: 8, arabic: "عَمِلَ", bengali: "আমিলা", meaning: "কাজ করা", root: "ع م ل", form: "I", occurrences: "২৭৬", type: "verb" },
  { id: 9, arabic: "أَتَى", bengali: "আতা", meaning: "দেওয়া", root: "ا ت ي", form: "IV", occurrences: "২৭২", type: "verb" },
  { id: 10, arabic: "رَأَى", bengali: "রাআ", meaning: "দেখা", root: "ر ا ي", form: "I", occurrences: "২৭৯", type: "verb" },
  { id: 11, arabic: "أَتَى", bengali: "আতা", meaning: "আসা, নিয়ে আসা", root: "ا ت ي", form: "I", occurrences: "২৬৪", type: "verb" },
  { id: 12, arabic: "خَلَقَ", bengali: "খালাক্বা", meaning: "সৃষ্টি করা", root: "خ ل ق", form: "I", occurrences: "২৬৪", type: "verb" },
  { id: 13, arabic: "أَنزَلَ", bengali: "আনযালা", meaning: "নাজিল করা", root: "ن ز ل", form: "IV", occurrences: "২৮৩", type: "verb" },
  { id: 14, arabic: "كَذَّبَ", bengali: "কাযযাবা", meaning: "জ়হুীকার করা", root: "ك ذ ب", form: "II", occurrences: "১৭৬", type: "verb" },
  { id: 15, arabic: "دَعَا", bengali: "দাআ", meaning: "আহ্বান করা", root: "د ع و", form: "I", occurrences: "১৭০", type: "verb" },
  { id: 16, arabic: "إِنَّقَلَ", bengali: "ইত্তাক্বা", meaning: "ভয় করা, বেঁকে চলা", root: "و ق ي", form: "VIII", occurrences: "১৬৬", type: "verb" },
  { id: 17, arabic: "هَدَى", bengali: "হালা", meaning: "সঠিক পথে পরিচালনা করা", root: "ه د ي", form: "I", occurrences: "১৪৪", type: "verb" },
  { id: 18, arabic: "أَرَادَ", bengali: "আরাদা", meaning: "ইচ্ছা করা", root: "ر و د", form: "IV", occurrences: "১৩৯", type: "verb" },
  { id: 19, arabic: "اتَّبَعَ", bengali: "ইত্তাবাআ", meaning: "অনুসরণ করা", root: "ت ب ع", form: "VIII", occurrences: "১৩৬", type: "verb" },
  { id: 20, arabic: "أَرْسَلَ", bengali: "আরসালা", meaning: "প্রেরণ করা", root: "ر س ل", form: "IV", occurrences: "১৩০", type: "verb" },
  { id: 21, arabic: "أَخَذَ", bengali: "আখাযা", meaning: "গ্রহণ করা", root: "ا خ ذ", form: "I", occurrences: "১২৭", type: "verb" },
  { id: 22, arabic: "إِتَّخَذَ", bengali: "ইত্তাখাযা", meaning: "গ্রহণ করা", root: "ا خ ذ", form: "VIII", occurrences: "১২৪", type: "verb" },
  { id: 23, arabic: "عَبَدَ", bengali: "আবাদা", meaning: "ইবাদত করা", root: "ع ب د", form: "I", occurrences: "১২২", type: "verb" },
  { id: 24, arabic: "ظَلَمَ", bengali: "যালামা", meaning: "অত্যাচার করা", root: "ظ ل م", form: "I", occurrences: "১১০", type: "verb" },
  { id: 25, arabic: "سَأَلَ", bengali: "সাআলা", meaning: "প্রশ্ন করা", root: "س ا ل", form: "I", occurrences: "১০৮", type: "verb" },
  { id: 26, arabic: "وَجَدَ", bengali: "ওয়াজাদা", meaning: "পাওয়া", root: "و ج د", form: "I", occurrences: "১০৬", type: "verb" },
  { id: 27, arabic: "رَبّ", bengali: "রব্ব", meaning: "প্রভু", root: "ر ب ب", form: "I", occurrences: "৯৬৩", type: "noun" },
  { id: 28, arabic: "نَاس", bengali: "নাস", meaning: "মানুষ", root: "ا ن س", form: "I", occurrences: "২৪০", type: "noun" },
  { id: 29, arabic: "كِتَاب", bengali: "কিতাব", meaning: "কিতাব", root: "ك ت ب", form: "I", occurrences: "٢٦٠", type: "noun" },
  { id: 30, arabic: "آيَة", bengali: "আয়াত", meaning: "আয়াত, নিদর্শন", root: "ا ي ي", form: "I", occurrences: "٣٨٢", type: "noun" }
];
