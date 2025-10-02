import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

const textReviews = [
  {
    name: { en: 'Tamanna Tasneem', bn: 'তামান্না তাসনিম', ar: 'تمنا تسنيم' },
    rating: '৫০ রেট',
    review: {
      en: 'Alhamdulillah, I am satisfied with the course. It was a well accomplished course. All classes were held according to the schedule. One thing I must appreciate is that the environment is very neat & clean.',
      bn: 'আমার মাযহাবী স্কুল ফিট করা হয়েছে! সত্যে আমার তাসা সেখার আহরণেগুলো কোর্স চালাবার চাপার্থ হয়েছে সাধে। মিশ্র এই কোর্সটি করার পর মনে হচ্ছে শেয়ার পর চোরা ব্যাঙ্ক করার যন্থ বরবংচেই ব্যালয়ে নামায়ে এসে শিকে। মারো ব্রাসিম চে সম্পূর্ণ জানমা শেখার জাতা দিতে মজা, সেবা সোখো চেয়োই ইশকিপ কেরে বেরি মান করুন। আমিনি।',
      ar: 'الحمد لله أنا راضٍ عن الدورة التدريبية. لقد كانت دورة جيدة التنظيم.'
    }
  },
  {
    name: { en: 'Jakia Tasmim', bn: 'জাকিয়া তাসমিম', ar: 'زكية تسميم' },
    rating: '৪৭ রেট',
    review: {
      en: 'Alhamdulillah, I have recently done the course. All classes were held according to schedule. The environment was very neat and clean.',
      bn: 'আমার প্রয়োজনীয় স্পিটিস ভাষা পুছি ভাবে সংঘো সাদে। বহে বহর গরহে আমি মা শিখতে পারিনি, এই ২০টি ক্লাসে মাধ্যমে সেরাবল বুরট সময় হয়েছে। আপনার মাদ্য়ে কোনো রূপম তাপস চাটুর মহতে সই ও সম্বরি মিলিট শিখতে মান করুন। এবং আপনি চোম দ্রুত সুন্দর সিদ্ধে মিসেন দিয়ে নিজের মিহাদি সাহাটে ব্যবস্ত করুন।',
      ar: 'الحمد لله أنهيت الدورة مؤخراً. تم عقد جميع الفصول وفقاً للجدول الزمني.'
    }
  }
];

const videoIds = [
  'Skslv0WtSu8',
  'agNL3YrhYio',
  'tnIGu_MSIgc',
  'iCqc1jetHRY',
  '1Q6-vsfgo6U',
  'dk30O7moKZc',
  'cBCd60FPKR8',
  'r9J3KFJxav4',
  '6L9imIcH8Zo',
  'qtws65GnKCQ',
  'jKpbJWekxsc',
  'N3jZozimn3o'
];

const Reviews = () => {
  const { language, t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-8">
          <div className="container">
            <h1 className="text-3xl font-bold">{t.reviews.title}</h1>
          </div>
        </div>

        <div className="container py-12">
          <Tabs defaultValue="text" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
              <TabsTrigger value="text">{t.reviews.textReviews}</TabsTrigger>
              <TabsTrigger value="video">{t.reviews.videoReviews}</TabsTrigger>
            </TabsList>

            <TabsContent value="text" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {textReviews.map((review, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">{review.name[language]}</h3>
                          <p className="text-sm text-muted-foreground">{review.rating}</p>
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {review.review[language]}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="video">
              <div className="grid md:grid-cols-2 gap-6">
                {videoIds.map((videoId, index) => (
                  <div key={index} className="aspect-video rounded-lg overflow-hidden shadow-lg">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${videoId}`}
                      title={`Review Video ${index + 1}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Reviews;
