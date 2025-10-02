import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Checkout = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [shipping, setShipping] = useState('inside');
  const [formData, setFormData] = useState({
    fullName: '',
    fullAddress: '',
    phoneNumber: '',
    orderNotes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.fullAddress || !formData.phoneNumber) {
      toast.error(language === 'bn' ? 'সব ফিল্ড পূরণ করুন' : language === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill all required fields');
      return;
    }

    toast.success(language === 'bn' ? 'অর্ডার সফল হয়েছে!' : language === 'ar' ? 'تم تقديم الطلب بنجاح!' : 'Order placed successfully!');
    setTimeout(() => navigate('/books'), 2000);
  };

  const subtotal = 220;
  const shippingCost = shipping === 'inside' ? 60 : 50;
  const total = subtotal + shippingCost;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-8">
          <div className="container">
            <h1 className="text-3xl font-bold">{t.checkout.title}</h1>
          </div>
        </div>

        <div className="container py-12">
          <div className="bg-accent/20 border-l-4 border-primary p-4 mb-8">
            <p className="text-sm">
              "{language === 'bn' ? 'কুরআনের শব্দাবলি – লেভেল ১' : language === 'ar' ? 'مفردات القرآن - الدرس ١' : 'Quranic Vocabulary - Lesson 1'}" {t.checkout.addedToCart}
              <Button 
                variant="link" 
                className="ml-2"
                onClick={() => navigate('/books')}
              >
                {t.checkout.continueShopping}
              </Button>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold">{t.checkout.billingDetails}</h2>
              
              <div>
                <Label htmlFor="fullName">{t.checkout.fullName}</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="fullAddress">{t.checkout.fullAddress}</Label>
                <Input
                  id="fullAddress"
                  value={formData.fullAddress}
                  onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="phoneNumber">{t.checkout.phoneNumber}</Label>
                <Input
                  id="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="orderNotes">{t.checkout.orderNotes}</Label>
                <Textarea
                  id="orderNotes"
                  value={formData.orderNotes}
                  onChange={(e) => setFormData({ ...formData, orderNotes: e.target.value })}
                  placeholder={t.checkout.orderNotesPlaceholder}
                  className="mt-2"
                  rows={4}
                />
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-semibold">{t.checkout.yourOrder}</h2>
              
              <div className="bg-muted/50 p-6 rounded-lg space-y-4">
                <div className="flex justify-between font-semibold border-b pb-3">
                  <span>{t.checkout.product}</span>
                  <span>{t.checkout.subtotal}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span>{language === 'bn' ? 'কুরআনের শব্দাবলি – লেভেল ১ (পেপারব্যাক)' : language === 'ar' ? 'مفردات القرآن - الدرس ١' : 'Quranic Vocabulary - Lesson 1 (Paperback)'} × 1</span>
                  <span>৳{subtotal}</span>
                </div>

                <div className="flex justify-between font-semibold border-t pt-3">
                  <span>{t.checkout.subtotal}</span>
                  <span>৳{subtotal}</span>
                </div>

                <div className="space-y-3 border-t pt-3">
                  <div className="font-semibold">{t.checkout.shipping}</div>
                  <RadioGroup value={shipping} onValueChange={setShipping}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="inside" id="inside" />
                      <Label htmlFor="inside" className="cursor-pointer">
                        {t.checkout.insideDhaka}: ৳60
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="outside" id="outside" />
                      <Label htmlFor="outside" className="cursor-pointer">
                        {t.checkout.outsideDhaka}: ৳50
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="flex justify-between font-bold text-lg border-t pt-3">
                  <span>{t.checkout.total}</span>
                  <span>৳{total}</span>
                </div>
              </div>

              <div className="bg-muted/50 p-6 rounded-lg space-y-4">
                <RadioGroup defaultValue="cod">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="cursor-pointer font-semibold">
                      {t.checkout.cashOnDelivery}
                    </Label>
                  </div>
                </RadioGroup>
                <p className="text-sm text-muted-foreground">
                  {language === 'bn' 
                    ? 'ঘরে বসেই পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন।' 
                    : language === 'ar' 
                    ? 'ادفع عند استلام المنتج في منزلك.'
                    : 'Pay when you receive the product at your doorstep.'}
                </p>
              </div>

              <Button type="submit" size="lg" className="w-full">
                {t.checkout.placeOrder}
              </Button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
