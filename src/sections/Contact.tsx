import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { MarineBackground, FloatingElements } from '@/components/ui/marine-background';

const contactInfo = [
  {
    icon: Phone,
    title: 'Телефон',
    content: '+7 (800) 555-35-35',
    subContent: 'Бесплатный звонок по РФ'
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'info@aquapool.ru',
    subContent: 'Круглосуточно'
  },
  {
    icon: MapPin,
    title: 'Адрес',
    content: 'г. Москва, ул. Водная, 15',
    subContent: 'Бизнес-центр «Аква»'
  },
  {
    icon: Clock,
    title: 'Режим работы',
    content: 'Пн-Пт: 9:00 - 18:00',
    subContent: 'Сб: 10:00 - 14:00'
  }
];

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-gradient-to-br from-white via-[#F5F8FA] to-white overflow-hidden">
      {/* Marine Background Patterns */}
      <MarineBackground variant="combined" opacity={0.12} animated />
      <FloatingElements count={6} />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#294D61]/10 text-[#294D61] text-sm font-medium mb-4">
            Контакты
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#294D61] mb-4">
            Свяжитесь с нами
          </h2>
          <p className="text-lg text-[#6B7B8A] max-w-2xl mx-auto">
            Оставьте заявку или свяжитесь с нами удобным способом. 
            Мы ответим на все ваши вопросы.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="bg-[#F5F8FA] rounded-2xl p-8 lg:p-10">
            <h3 className="text-2xl font-bold text-[#1E2A3A] mb-6">
              Оставить заявку
            </h3>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-[#1E2A3A] mb-2">
                  Заявка отправлена!
                </h4>
                <p className="text-[#6B7B8A]">
                  Мы свяжемся с вами в ближайшее время
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-[#1E2A3A]">
                      Ваше имя
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Иван Иванов"
                      required
                      className="h-12 bg-white border-[#E5E7EB] focus:border-[#294D61] focus:ring-[#294D61]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[#1E2A3A]">
                      Телефон
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+7 (___) ___-__-__"
                      required
                      className="h-12 bg-white border-[#E5E7EB] focus:border-[#294D61] focus:ring-[#294D61]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#1E2A3A]">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@mail.ru"
                    className="h-12 bg-white border-[#E5E7EB] focus:border-[#294D61] focus:ring-[#294D61]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[#1E2A3A]">
                    Сообщение
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Опишите ваш запрос..."
                    rows={4}
                    className="bg-white border-[#E5E7EB] focus:border-[#294D61] focus:ring-[#294D61] resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-[#294D61] hover:bg-[#3a6a82] text-white font-semibold flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Отправить заявку
                </Button>

                <p className="text-xs text-[#6B7B8A] text-center">
                  Нажимая кнопку, вы соглашаетесь с{' '}
                  <a href="#" className="text-[#294D61] hover:underline">
                    политикой конфиденциальности
                  </a>
                </p>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start gap-5 p-5 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#294D61]/30 hover:shadow-aqua transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#294D61]/10 to-[#3a6a82]/10 flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-6 h-6 text-[#294D61]" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#6B7B8A] mb-1">
                    {info.title}
                  </h4>
                  <p className="text-lg font-semibold text-[#1E2A3A]">
                    {info.content}
                  </p>
                  <p className="text-sm text-[#6B7B8A]">
                    {info.subContent}
                  </p>
                </div>
              </div>
            ))}

            {/* Map Placeholder */}
            <div className="rounded-xl overflow-hidden bg-[#F5F8FA] h-48 flex items-center justify-center border border-[#E5E7EB]">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-[#294D61] mx-auto mb-2" />
                <p className="text-[#6B7B8A]">Карта проезда</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
