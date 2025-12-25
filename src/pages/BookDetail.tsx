import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { booksData } from '@/data/booksData';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import bookCover1 from '@/assets/book-cover-1.jpg';
import bookCover2 from '@/assets/book-cover-2.jpg';
import bookCover3 from '@/assets/book-cover-3.jpg';
import bookCover4 from '@/assets/book-cover-4.jpg';
import bookCover5 from '@/assets/book-cover-5.jpg';
import bookCover6 from '@/assets/book-cover-6.jpg';
import bookCover7 from '@/assets/book-cover-7.jpg';

const bookImages: Record<string, string> = {
  'book-cover-1': bookCover1,
  'book-cover-2': bookCover2,
  'book-cover-3': bookCover3,
  'book-cover-4': bookCover4,
  'book-cover-5': bookCover5,
  'book-cover-6': bookCover6,
  'book-cover-7': bookCover7,
};

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  
  const book = booksData.find(b => b.id === id);
  
  if (!book) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-12">
          <p className="text-center text-muted-foreground">Book not found</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-8">
          <div className="container">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/books')}
              className="mb-4 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {language === 'bn' ? 'বইয়ের তালিকায় ফিরে যান' : language === 'ar' ? 'العودة إلى قائمة الكتب' : 'Back to Books'}
            </Button>
          </div>
        </div>
        
        <div className="container py-12">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <img 
                src={bookImages[book.image]} 
                alt={book.title[language]}
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
            
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold mb-2">{book.title[language]}</h1>
                <p className="text-muted-foreground">
                  {language === 'bn' ? 'লেখক:' : language === 'ar' ? 'المؤلف:' : 'Author:'} {book.author[language]}
                </p>
              </div>
              
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">{book.price}</span>
                {book.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">{book.originalPrice}</span>
                )}
              </div>
              
              <div className="prose max-w-none">
                <h2 className="text-2xl font-semibold mb-3">
                  {language === 'bn' ? 'বইয়ের বিবরণ' : language === 'ar' ? 'وصف الكتاب' : 'Book Description'}
                </h2>
                <p className="text-muted-foreground leading-relaxed">{book.description[language]}</p>
              </div>
              
              <div className="space-y-4 pt-6">
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => navigate('/checkout')}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {language === 'bn' ? 'এখনই কিনুন' : language === 'ar' ? 'اشتري الآن' : 'Buy Now'}
                </Button>
                
                <div className="text-sm text-muted-foreground text-center">
                  {language === 'bn' ? 'বিনামূল্যে ডেলিভারি সারাদেশে' : language === 'ar' ? 'توصيل مجاني في جميع أنحاء البلاد' : 'Free delivery nationwide'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookDetail;
