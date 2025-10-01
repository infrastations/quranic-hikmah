import { BookOpen, Video, Users, Edit, FileCheck, RefreshCw } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

export const FeaturesSection = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: BookOpen,
      title: t.features.liveCourse.title,
      description: t.features.liveCourse.description,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Video,
      title: t.features.courseRecord.title,
      description: t.features.courseRecord.description,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Users,
      title: t.features.management.title,
      description: t.features.management.description,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Edit,
      title: t.features.interactive.title,
      description: t.features.interactive.description,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: FileCheck,
      title: t.features.exam.title,
      description: t.features.exam.description,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: RefreshCw,
      title: t.features.update.title,
      description: t.features.update.description,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t.features.title}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-none shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <CardContent className="pt-6">
                <div className={`${feature.bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
