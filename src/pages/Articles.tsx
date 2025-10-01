import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const Articles = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-12">
          <div className="container">
            <h1 className="text-4xl font-bold">Articles</h1>
          </div>
        </div>
        <div className="container py-12">
          <p className="text-muted-foreground">Articles coming soon...</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Articles;
