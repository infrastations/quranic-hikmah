import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { vocabularyData, VocabularyWord } from '@/data/vocabularyData';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

const Vocabulary = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'verb' | 'noun'>('verb');
  const [selectedWord, setSelectedWord] = useState<VocabularyWord | null>(null);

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
                    <TableRow 
                      key={word.id} 
                      className="hover:bg-muted/30 transition-colors cursor-pointer"
                      onClick={() => setSelectedWord(word)}
                    >
                      <TableCell className="text-center font-medium">{word.id}</TableCell>
                      <TableCell className="text-center">
                        <span className="text-primary hover:text-primary/80 text-xl font-arabic">
                          {word.arabic}
                        </span>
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

      <Dialog open={!!selectedWord} onOpenChange={() => setSelectedWord(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedWord && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-arabic text-center mb-4">
                  {selectedWord.arabic}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                <div className="rounded-lg overflow-hidden">
                  <img 
                    src={selectedWord.image} 
                    alt={selectedWord.arabic}
                    className="w-full h-64 object-cover"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-muted-foreground">
                      {language === 'bn' ? 'উচ্চারণ' : language === 'ar' ? 'النطق' : 'Pronunciation'}
                    </h3>
                    <p className="text-lg font-bengali">{selectedWord.bengali}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-muted-foreground">
                      {language === 'bn' ? 'অর্থ' : language === 'ar' ? 'المعنى' : 'Meaning'}
                    </h3>
                    <p className="text-lg">{selectedWord.meaning}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-muted-foreground">
                      {language === 'bn' ? 'শব্দমূল' : language === 'ar' ? 'الجذر' : 'Root'}
                    </h3>
                    <p className="text-lg font-arabic">{selectedWord.root}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-muted-foreground">
                      {language === 'bn' ? 'ফর্ম' : language === 'ar' ? 'الصيغة' : 'Form'}
                    </h3>
                    <Badge variant="secondary" className="text-base">{selectedWord.form}</Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-muted-foreground">
                      {language === 'bn' ? 'প্রকার' : language === 'ar' ? 'النوع' : 'Type'}
                    </h3>
                    <Badge variant="outline" className="text-base">
                      {selectedWord.type === 'verb' 
                        ? (language === 'bn' ? 'ক্রিয়াপদ' : language === 'ar' ? 'فعل' : 'Verb')
                        : (language === 'bn' ? 'অক্রিয়াপদ' : language === 'ar' ? 'اسم' : 'Noun')}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-muted-foreground">
                      {language === 'bn' ? 'কুরআনে এসেছে' : language === 'ar' ? 'التكرار في القرآن' : 'Occurrences in Quran'}
                    </h3>
                    <p className="text-lg font-semibold text-primary font-bengali">{selectedWord.occurrences}</p>
                  </div>
                </div>

                {selectedWord.exampleSentence && (
                  <div className="bg-muted/50 p-6 rounded-lg space-y-4">
                    <h3 className="font-semibold text-lg mb-3">
                      {language === 'bn' ? 'উদাহরণ আয়াত' : language === 'ar' ? 'مثال من القرآن' : 'Example from Quran'}
                    </h3>
                    <p className="text-xl font-arabic text-right leading-loose mb-3">
                      {selectedWord.exampleSentence.arabic}
                    </p>
                    <div className="space-y-2 border-t pt-3">
                      <p className="font-bengali text-base">{selectedWord.exampleSentence.bengali}</p>
                      <p className="text-sm text-muted-foreground italic">{selectedWord.exampleSentence.english}</p>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Vocabulary;
