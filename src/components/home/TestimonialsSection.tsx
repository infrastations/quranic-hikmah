import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { Quote } from 'lucide-react';

export const TestimonialsSection = () => {
  const { language, t } = useLanguage();

  const testimonials = {
    bn: [
      {
        text: 'কুরআনের শিক্ষা আমার জীবনকে পরিবর্তন করে দিয়েছে। এই কোর্সটি করার পর আমি যেভাবে আরবি পড়তে এবং বুঝতে পারি তা অবিশ্বাস্য। শিক্ষকরা অসাধারণ এবং কোর্সটি খুবই সুসজ্জিত।',
        author: 'মোহাম্মদ রহমান',
        title: 'ঢাকা, বাংলাদেশ',
      },
      {
        text: 'আলহামদুলিল্লাহ! কুরআন পড়তে শিখেছি এবং এখন আরবি বুঝতে পারি। এই কোর্সটি আমার জন্য অনেক উপকারী হয়েছে। শিক্ষকদের পড়ানোর পদ্ধতি অসাধারণ এবং সহজবোধ্য।',
        author: 'ফাতিমা খাতুন',
        title: 'চট্টগ্রাম, বাংলাদেশ',
      },
      {
        text: 'আরবি ভাষা শেখার জন্য এটি সেরা প্ল্যাটফর্ম। লাইভ ক্লাস এবং রেকর্ডেড ভিডিও দুটোই খুবই কার্যকর। আমি সবাইকে এই কোর্সটি করার পরামর্শ দিচ্ছি।',
        author: 'আব্দুল করিম',
        title: 'সিলেট, বাংলাদেশ',
      },
    ],
    en: [
      {
        text: "Learning Quranic Arabic has transformed my understanding of the Quran. The structured approach and expert teachers made it easy to grasp complex concepts. Highly recommended!",
        author: 'Mohammed Rahman',
        title: 'Dhaka, Bangladesh',
      },
      {
        text: "Alhamdulillah! I can now read and understand Arabic. The course materials are excellent and the teachers are very supportive. This has been a life-changing experience.",
        author: 'Fatima Khatun',
        title: 'Chittagong, Bangladesh',
      },
      {
        text: "The best platform for learning Arabic. The live classes and recorded videos are both very effective. I recommend this course to everyone interested in Quranic studies.",
        author: 'Abdul Karim',
        title: 'Sylhet, Bangladesh',
      },
    ],
    ar: [
      {
        text: 'تعلم اللغة العربية القرآنية غير فهمي للقرآن الكريم. النهج المنظم والمعلمون الخبراء جعلوا من السهل فهم المفاهيم المعقدة. أوصي به بشدة!',
        author: 'محمد رحمن',
        title: 'دكا، بنغلاديش',
      },
      {
        text: 'الحمد لله! أستطيع الآن قراءة وفهم اللغة العربية. المواد الدراسية ممتازة والمعلمون داعمون جدًا. كانت هذه تجربة غيرت حياتي.',
        author: 'فاطمة خاتون',
        title: 'شيتاغونغ، بنغلاديش',
      },
      {
        text: 'أفضل منصة لتعلم اللغة العربية. الفصول المباشرة والفيديوهات المسجلة كلاهما فعال جدًا. أوصي بهذه الدورة لكل المهتمين بالدراسات القرآنية.',
        author: 'عبد الكريم',
        title: 'سيلهت، بنغلاديش',
      },
    ],
  };

  const currentTestimonials = testimonials[language];

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          {t.testimonials.title}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {currentTestimonials.map((testimonial, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-accent mb-4" />
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {testimonial.text}
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
