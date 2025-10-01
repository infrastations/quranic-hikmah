import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { vocabularyData } from '@/data/vocabularyData';
import { useState } from 'react';

const Vocabulary = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'verb' | 'noun'>('verb');

  const filteredWords = vocabularyData.filter(word => word.type === activeTab);

  const headers = {
    en: {
      number: 'No.',
      word: 'Word',
      pronunciation: 'Pronunciation',
      meaning: 'Meaning',
      root: 'Root',
      category: 'Category',
      occurrences: 'Occurrences in Quran'
    },
    bn: {
      number: 'নং',
      word: 'শব্দ',
      pronunciation: 'উচ্চারণ',
      meaning: 'অর্থ',
      root: 'শব্দমূল',
      category: 'ক্যাটাগরি',
      occurrences: 'কুরআনে এসেছে'
    },
    ar: {
      number: 'رقم',
      word: 'كلمة',
      pronunciation: 'النطق',
      meaning: 'المعنى',
      root: 'الجذر',
      category: 'الفئة',
      occurrences: 'التكرار في القرآن'
    }
  };

  const tabLabels = {
    verb: { en: 'Verbs', bn: 'ক্রিয়াপদ', ar: 'الأفعال' },
    noun: { en: 'Nouns', bn: 'অক্রিয়াপদ', ar: 'الأسماء' }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-12">
          <div className="container">
            <h1 className="text-4xl font-bold">
              {language === 'bn' ? 'কুরআনের শব্দাবলি' : language === 'ar' ? 'مفردات القرآن' : "Qur'an's Vocabulary"}
            </h1>
          </div>
        </div>
        
        <div className="container py-12">
          <div className="flex gap-4 mb-8 justify-center">
            <Button
              variant={activeTab === 'verb' ? 'default' : 'outline'}
              onClick={() => setActiveTab('verb')}
              size="lg"
              className="min-w-[150px]"
            >
              {tabLabels.verb[language]}
            </Button>
            <Button
              variant={activeTab === 'noun' ? 'default' : 'outline'}
              onClick={() => setActiveTab('noun')}
              size="lg"
              className="min-w-[150px]"
            >
              {tabLabels.noun[language]}
            </Button>
          </div>

          <div className="rounded-lg border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="text-center font-bold">{headers[language].number}</TableHead>
                    <TableHead className="text-center font-bold">{headers[language].word}</TableHead>
                    <TableHead className="text-center font-bold">{headers[language].pronunciation}</TableHead>
                    <TableHead className="text-center font-bold">{headers[language].meaning}</TableHead>
                    <TableHead className="text-center font-bold">{headers[language].root}</TableHead>
                    <TableHead className="text-center font-bold">{headers[language].category}</TableHead>
                    <TableHead className="text-center font-bold">{headers[language].occurrences}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredWords.map((word) => (
                    <TableRow key={word.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="text-center font-medium">{word.id}</TableCell>
                      <TableCell className="text-center">
                        <a 
                          href={`#word-${word.id}`}
                          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-xl font-arabic"
                        >
                          {word.arabic}
                        </a>
                      </TableCell>
                      <TableCell className="text-center font-bengali">{word.bengali}</TableCell>
                      <TableCell className="text-center">{word.meaning}</TableCell>
                      <TableCell className="text-center font-arabic text-lg">{word.root}</TableCell>
                      <TableCell className="text-center">{word.form}</TableCell>
                      <TableCell className="text-center font-bengali">{word.occurrences}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="mt-8 text-center text-muted-foreground">
            <p>
              {language === 'bn' 
                ? `মোট ${filteredWords.length}টি ${activeTab === 'verb' ? 'ক্রিয়াপদ' : 'অক্রিয়াপদ'} প্রদর্শিত হচ্ছে`
                : language === 'ar'
                ? `عرض ${filteredWords.length} ${activeTab === 'verb' ? 'فعل' : 'اسم'}`
                : `Showing ${filteredWords.length} ${activeTab === 'verb' ? 'verbs' : 'nouns'}`}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Vocabulary;
