import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export const StatsSection = () => {
  const { t } = useLanguage();
  const [counts, setCounts] = useState({
    students: 0,
    instructors: 0,
    books: 0,
    articles: 0,
  });

  const targetCounts = {
    students: 2022,
    instructors: 5000,
    books: 42,
    articles: 6,
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        students: Math.floor(targetCounts.students * progress),
        instructors: Math.floor(targetCounts.instructors * progress),
        books: Math.floor(targetCounts.books * progress),
        articles: Math.floor(targetCounts.articles * progress),
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(targetCounts);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    { value: counts.students, label: t.stats.students },
    { value: `${counts.instructors}+`, label: t.stats.instructors },
    { value: counts.books, label: t.stats.books },
    { value: counts.articles, label: t.stats.articles },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
