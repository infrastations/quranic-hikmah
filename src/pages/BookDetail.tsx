import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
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

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [isAnimating, setIsAnimating] = useState(true);
  
  const book = booksData.find(b => b.id === id);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1500);
    return () => clearTimeout(timer);
  }, [id]);
  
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
            {/* 3D Book with Page Turn Animation */}
            <div className="flex justify-center perspective-1000">
              <div 
                className={`book-container relative ${isAnimating ? 'animate-book-open' : ''}`}
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1500px',
                }}
              >
                {/* Book Shadow */}
                <div 
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-black/30 blur-xl rounded-full"
                  style={{ transform: 'translateZ(-50px) rotateX(90deg)' }}
                />
                
                {/* Book Spine */}
                <div 
                  className="absolute left-0 top-0 w-8 h-full bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-700 rounded-l-md"
                  style={{ 
                    transform: 'translateX(-32px) rotateY(-90deg)',
                    transformOrigin: 'right center',
                  }}
                />
                
                {/* Back Cover */}
                <div 
                  className="absolute inset-0 bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-r-lg shadow-2xl"
                  style={{ transform: 'translateZ(-20px)' }}
                />
                
                {/* Pages Stack */}
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`absolute inset-1 bg-gradient-to-r from-amber-50 to-amber-100 rounded-r-sm ${isAnimating ? `animate-page-${i + 1}` : ''}`}
                    style={{
                      transform: `translateZ(${-15 + i * 3}px)`,
                      transformOrigin: 'left center',
                      boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.1)',
                    }}
                  >
                    {/* Page Lines */}
                    <div className="absolute inset-4 flex flex-col gap-2 opacity-20">
                      {[...Array(20)].map((_, j) => (
                        <div key={j} className="h-px bg-emerald-900/30 w-full" />
                      ))}
                    </div>
                  </div>
                ))}
                
                {/* Front Cover */}
                <div 
                  className={`relative w-80 md:w-96 rounded-r-lg overflow-hidden shadow-2xl ${isAnimating ? 'animate-cover-open' : ''}`}
                  style={{
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'left center',
                  }}
                >
                  {/* Cover Image */}
                  <img 
                    src={bookImages[book.image]} 
                    alt={book.title[language]}
                    className="w-full h-auto"
                  />
                  
                  {/* Glossy Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Edge Highlight */}
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/30 to-transparent" />
                </div>
                
                {/* Golden Corner Decorations */}
                <div className="absolute -top-2 -right-2 w-12 h-12 border-t-4 border-r-4 border-amber-400/50 rounded-tr-lg" />
                <div className="absolute -bottom-2 -right-2 w-12 h-12 border-b-4 border-r-4 border-amber-400/50 rounded-br-lg" />
              </div>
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

      <style>{`
        .perspective-1000 {
          perspective: 1500px;
        }
        
        .book-container {
          transform-style: preserve-3d;
          transform: rotateY(-15deg) rotateX(5deg);
          transition: transform 0.5s ease;
        }
        
        .book-container:hover {
          transform: rotateY(-5deg) rotateX(2deg);
        }
        
        @keyframes coverOpen {
          0% {
            transform: rotateY(0deg);
          }
          30% {
            transform: rotateY(-120deg);
          }
          60% {
            transform: rotateY(-120deg);
          }
          100% {
            transform: rotateY(0deg);
          }
        }
        
        @keyframes pageFlip1 {
          0%, 10% { transform: translateZ(-12px) rotateY(0deg); }
          20%, 50% { transform: translateZ(-12px) rotateY(-150deg); }
          70%, 100% { transform: translateZ(-12px) rotateY(0deg); }
        }
        
        @keyframes pageFlip2 {
          0%, 15% { transform: translateZ(-9px) rotateY(0deg); }
          25%, 55% { transform: translateZ(-9px) rotateY(-145deg); }
          75%, 100% { transform: translateZ(-9px) rotateY(0deg); }
        }
        
        @keyframes pageFlip3 {
          0%, 20% { transform: translateZ(-6px) rotateY(0deg); }
          30%, 60% { transform: translateZ(-6px) rotateY(-140deg); }
          80%, 100% { transform: translateZ(-6px) rotateY(0deg); }
        }
        
        @keyframes pageFlip4 {
          0%, 25% { transform: translateZ(-3px) rotateY(0deg); }
          35%, 65% { transform: translateZ(-3px) rotateY(-135deg); }
          85%, 100% { transform: translateZ(-3px) rotateY(0deg); }
        }
        
        @keyframes pageFlip5 {
          0%, 30% { transform: translateZ(0px) rotateY(0deg); }
          40%, 70% { transform: translateZ(0px) rotateY(-130deg); }
          90%, 100% { transform: translateZ(0px) rotateY(0deg); }
        }
        
        .animate-cover-open {
          animation: coverOpen 1.5s ease-in-out;
        }
        
        .animate-page-1 {
          animation: pageFlip1 1.5s ease-in-out;
          transform-origin: left center;
        }
        
        .animate-page-2 {
          animation: pageFlip2 1.5s ease-in-out;
          transform-origin: left center;
        }
        
        .animate-page-3 {
          animation: pageFlip3 1.5s ease-in-out;
          transform-origin: left center;
        }
        
        .animate-page-4 {
          animation: pageFlip4 1.5s ease-in-out;
          transform-origin: left center;
        }
        
        .animate-page-5 {
          animation: pageFlip5 1.5s ease-in-out;
          transform-origin: left center;
        }
        
        @keyframes bookOpen {
          0% {
            transform: rotateY(-15deg) rotateX(5deg) scale(0.9);
            opacity: 0;
          }
          100% {
            transform: rotateY(-15deg) rotateX(5deg) scale(1);
            opacity: 1;
          }
        }
        
        .animate-book-open {
          animation: bookOpen 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default BookDetail;
