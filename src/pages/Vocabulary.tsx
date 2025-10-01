import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const Vocabulary = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-12">
          <div className="container">
            <h1 className="text-4xl font-bold">Quranic Vocabulary</h1>
          </div>
        </div>
        <div className="container py-12">
          <p className="text-muted-foreground">Vocabulary table coming soon...</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Vocabulary;
