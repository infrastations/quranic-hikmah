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
        <DialogContent className="max-w-4xl p-0 overflow-hidden border-0 bg-transparent">
          {selectedWord && (
            <div className="relative">
              {/* 3D Neon Visualization Container */}
              <div className="relative h-[400px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center overflow-hidden rounded-t-lg">
                {/* Animated background particles */}
                <div className="absolute inset-0 overflow-hidden">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 rounded-full bg-cyan-400/30"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animation: `float-particle ${3 + Math.random() * 4}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 2}s`
                      }}
                    />
                  ))}
                </div>
                
                {/* Glowing floor reflection */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyan-500/20 via-cyan-400/5 to-transparent" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-cyan-400/10 blur-3xl rounded-full" />
                
                {/* Main 3D Arabic Word */}
                <div className="relative z-10 text-center perspective-1000">
                  <h2 
                    className="text-8xl md:text-9xl font-arabic select-none neon-text-3d"
                    style={{
                      color: 'transparent',
                      background: 'linear-gradient(180deg, #67e8f9 0%, #22d3ee 50%, #06b6d4 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      textShadow: `
                        0 0 10px rgba(34, 211, 238, 0.8),
                        0 0 20px rgba(34, 211, 238, 0.6),
                        0 0 40px rgba(34, 211, 238, 0.4),
                        0 0 80px rgba(34, 211, 238, 0.3),
                        0 0 120px rgba(34, 211, 238, 0.2),
                        0 5px 15px rgba(0, 0, 0, 0.5)
                      `,
                      animation: 'neon-pulse 2s ease-in-out infinite, float-3d 4s ease-in-out infinite'
                    }}
                  >
                    {selectedWord.arabic}
                  </h2>
                  
                  {/* Pronunciation below */}
                  <p 
                    className="mt-6 text-2xl font-bengali text-cyan-300/80"
                    style={{
                      textShadow: '0 0 10px rgba(34, 211, 238, 0.5)',
                      animation: 'fade-in-up 0.5s ease-out 0.3s backwards'
                    }}
                  >
                    {selectedWord.bengali}
                  </p>
                </div>
                
                {/* Orbiting glow rings */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div 
                    className="w-64 h-64 rounded-full border border-cyan-400/20"
                    style={{ animation: 'orbit-ring 8s linear infinite' }}
                  />
                  <div 
                    className="absolute w-80 h-80 rounded-full border border-cyan-400/10"
                    style={{ animation: 'orbit-ring 12s linear infinite reverse' }}
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="bg-card p-8 rounded-b-lg space-y-6">
                {/* Meaning highlight */}
                <div className="text-center pb-6 border-b">
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    {language === 'bn' ? 'অর্থ' : language === 'ar' ? 'المعنى' : 'Meaning'}
                  </h3>
                  <p className="text-3xl font-semibold text-foreground">{selectedWord.meaning}</p>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all duration-300 hover:scale-105">
                    <h4 className="text-xs font-medium text-muted-foreground mb-1">
                      {language === 'bn' ? 'শব্দমূল' : language === 'ar' ? 'الجذر' : 'Root'}
                    </h4>
                    <p className="text-xl font-arabic text-primary">{selectedWord.root}</p>
                  </div>

                  <div className="text-center p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all duration-300 hover:scale-105">
                    <h4 className="text-xs font-medium text-muted-foreground mb-1">
                      {language === 'bn' ? 'ফর্ম' : language === 'ar' ? 'الصيغة' : 'Form'}
                    </h4>
                    <Badge variant="secondary" className="text-base">{selectedWord.form}</Badge>
                  </div>

                  <div className="text-center p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all duration-300 hover:scale-105">
                    <h4 className="text-xs font-medium text-muted-foreground mb-1">
                      {language === 'bn' ? 'প্রকার' : language === 'ar' ? 'النوع' : 'Type'}
                    </h4>
                    <Badge variant="outline" className="text-base">
                      {selectedWord.type === 'verb' 
                        ? (language === 'bn' ? 'ক্রিয়াপদ' : language === 'ar' ? 'فعل' : 'Verb')
                        : (language === 'bn' ? 'অক্রিয়াপদ' : language === 'ar' ? 'اسم' : 'Noun')}
                    </Badge>
                  </div>

                  <div className="text-center p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all duration-300 hover:scale-105">
                    <h4 className="text-xs font-medium text-muted-foreground mb-1">
                      {language === 'bn' ? 'কুরআনে এসেছে' : language === 'ar' ? 'التكرار' : 'Occurrences'}
                    </h4>
                    <p className="text-xl font-semibold text-primary font-bengali">{selectedWord.occurrences}</p>
                  </div>
                </div>

                {/* Example Sentence */}
                {selectedWord.exampleSentence && (
                  <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 p-6 rounded-lg border border-primary/20 space-y-4">
                    <h3 className="font-semibold text-lg text-center">
                      {language === 'bn' ? 'উদাহরণ আয়াত' : language === 'ar' ? 'مثال من القرآن' : 'Example from Quran'}
                    </h3>
                    <p 
                      className="text-2xl font-arabic text-right leading-loose text-primary"
                      style={{ textShadow: '0 0 20px rgba(var(--primary), 0.3)' }}
                    >
                      {selectedWord.exampleSentence.arabic}
                    </p>
                    <div className="space-y-2 border-t border-primary/20 pt-4">
                      <p className="font-bengali text-base">{selectedWord.exampleSentence.bengali}</p>
                      <p className="text-sm text-muted-foreground italic">{selectedWord.exampleSentence.english}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* CSS Animations */}
      <style>{`
        @keyframes neon-pulse {
          0%, 100% {
            filter: brightness(1) drop-shadow(0 0 20px rgba(34, 211, 238, 0.5));
          }
          50% {
            filter: brightness(1.2) drop-shadow(0 0 40px rgba(34, 211, 238, 0.8));
          }
        }
        
        @keyframes float-3d {
          0%, 100% {
            transform: translateY(0) rotateX(0deg) scale(1);
          }
          25% {
            transform: translateY(-10px) rotateX(2deg) scale(1.02);
          }
          50% {
            transform: translateY(-5px) rotateX(0deg) scale(1.01);
          }
          75% {
            transform: translateY(-15px) rotateX(-2deg) scale(1.03);
          }
        }
        
        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-30px) translateX(10px) scale(1.5);
            opacity: 0.8;
          }
        }
        
        @keyframes orbit-ring {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .neon-text-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </div>
  );
};

export default Vocabulary;
