import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { articlesData } from '@/data/articlesData';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import articlePrayer from '@/assets/article-prayer.jpg';
import articleTime from '@/assets/article-time.jpg';
import articleMosque from '@/assets/article-mosque.jpg';
import article4 from '@/assets/article-4.jpg';
import article5 from '@/assets/article-5.jpg';
import article6 from '@/assets/article-6.jpg';

const articleImages: Record<string, string> = {
  'article-prayer': articlePrayer,
  'article-time': articleTime,
  'article-mosque': articleMosque,
  'article-4': article4,
  'article-5': article5,
  'article-6': article6,
};

const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  
  const article = articlesData.find(a => a.id === id);
  
  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-12">
          <p className="text-center text-muted-foreground">Article not found</p>
        </main>
        <Footer />
      </div>
    );
  }

  const formattedDate = new Date(article.date).toLocaleDateString(
    language === 'bn' ? 'bn-BD' : language === 'ar' ? 'ar-SA' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-8">
          <div className="container">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/articles')}
              className="mb-4 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {language === 'bn' ? 'প্রবন্ধের তালিকায় ফিরে যান' : language === 'ar' ? 'العودة إلى قائمة المقالات' : 'Back to Articles'}
            </Button>
          </div>
        </div>
        
        <article className="container py-12">
          <div className="max-w-4xl mx-auto">
            <img 
              src={articleImages[article.image]} 
              alt={article.title[language]}
              className="w-full h-[400px] object-cover rounded-lg shadow-lg mb-8"
            />
            
            <div className="space-y-4 mb-8">
              <h1 className="text-4xl md:text-5xl font-bold">{article.title[language]}</h1>
              
              <div className="flex flex-wrap gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{article.author[language]}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{formattedDate}</span>
                </div>
              </div>
            </div>
            
            <div className="prose prose-lg max-w-none">
              <p className="lead text-xl text-muted-foreground mb-6">{article.summary[language]}</p>
              <div className="text-foreground leading-relaxed whitespace-pre-line">
                {article.content[language]}
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ArticleDetail;
