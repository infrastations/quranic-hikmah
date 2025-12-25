import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { articlesData } from '@/data/articlesData';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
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

const Articles = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(
      language === 'bn' ? 'bn-BD' : language === 'ar' ? 'ar-SA' : 'en-US',
      { year: 'numeric', month: 'long', day: 'numeric' }
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-12">
          <div className="container">
            <h1 className="text-4xl font-bold">{t.nav.articles}</h1>
            <p className="mt-2 text-primary-foreground/80">
              {language === 'bn' 
                ? 'কুরআনিক আরবি এবং ইসলামিক শিক্ষার উপর প্রবন্ধ এবং অন্তর্দৃষ্টি'
                : language === 'ar'
                ? 'مقالات ورؤى حول العربية القرآنية والتعليم الإسلامي'
                : 'Articles and insights on Quranic Arabic and Islamic education'}
            </p>
          </div>
        </div>
        
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articlesData.map((article) => (
              <Card 
                key={article.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col"
                onClick={() => navigate(`/articles/${article.id}`)}
              >
                <CardHeader className="p-0">
                  <div className="aspect-[16/10] overflow-hidden bg-muted">
                    <img 
                      src={articleImages[article.image]} 
                      alt={article.title[language]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-1">
                  <h3 className="text-xl font-bold mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-primary transition-colors">
                    {article.title[language]}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {article.summary[language]}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span className="line-clamp-1">{article.author[language]}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(article.date)}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                    {language === 'bn' ? 'পড়ুন' : language === 'ar' ? 'اقرأ المزيد' : 'Read More'}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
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

export default Articles;
