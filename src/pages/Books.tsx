import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { booksData } from '@/data/booksData';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import bookCover1 from '@/assets/book-cover-1.jpg';
import bookCover2 from '@/assets/book-cover-2.jpg';
import bookCover3 from '@/assets/book-cover-3.jpg';
import bookCover4 from '@/assets/book-cover-4.jpg';
import bookCover5 from '@/assets/book-cover-5.jpg';
import bookCover6 from '@/assets/book-cover-6.jpg';
import bookCover7 from '@/assets/book-cover-7.jpg';
import bookQuranMaryada from '@/assets/book-quran-maryada.png';
import bookProjnamoyJibon from '@/assets/book-projnamoy-jibon.png';

const bookImages: Record<string, string> = {
  'book-cover-1': bookCover1,
  'book-cover-2': bookCover2,
  'book-cover-3': bookCover3,
  'book-cover-4': bookCover4,
  'book-cover-5': bookCover5,
  'book-cover-6': bookCover6,
  'book-cover-7': bookCover7,
  'book-quran-maryada': bookQuranMaryada,
  'book-projnamoy-jibon': bookProjnamoyJibon,
};

const Books = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<'all' | 'arabic' | 'specific'>('all');

  const filteredBooks = activeCategory === 'all' 
    ? booksData 
    : booksData.filter(book => book.category === activeCategory);

  const categoryLabels = {
    all: { en: 'All Books', bn: 'সকল বই', ar: 'جميع الكتب' },
    arabic: { en: 'Quranic Arabic (Hardcover)', bn: 'কুরআনিক আরাবিক (হার্ডকভার)', ar: 'العربية القرآنية (غلاف مقوى)' },
    specific: { en: 'Quranic Arabic (Specific)', bn: 'কুরআনিক আরাবিক (সিভিউ্যাক)', ar: 'العربية القرآنية (محدد)' }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-12">
          <div className="container">
            <h1 className="text-4xl font-bold">{t.nav.books}</h1>
          </div>
        </div>
        
        <div className="container py-12">
          <div className="flex flex-wrap gap-4 mb-8 justify-center">
            {(['all', 'arabic', 'specific'] as const).map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category)}
                className="px-6"
              >
                {categoryLabels[category][language]}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <Card 
                key={book.id} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={() => navigate(`/books/${book.id}`)}
              >
                <CardHeader className="p-0">
                  <div className="aspect-[3/4] overflow-hidden bg-muted">
                    <img 
                      src={bookImages[book.image]} 
                      alt={book.title[language]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle className="text-lg mb-2 line-clamp-2 min-h-[3.5rem]">
                    {book.title[language]}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {book.description[language]}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-primary">{book.price}</span>
                    {book.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {book.originalPrice}
                      </span>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button className="w-full">
                    {language === 'bn' ? 'এখনই কিনুন' : language === 'ar' ? 'اشتري الآن' : 'Buy Now'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Books;
