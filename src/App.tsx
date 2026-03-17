import React from 'react';
import { motion } from 'motion/react';
import { 
  Gift, 
  BookOpen, 
  Palette, 
  ShoppingBag, 
  ExternalLink, 
  Sparkles,
  Heart
} from 'lucide-react';

interface WishlistItem {
  title: string;
  url: string;
}

interface WishlistCategory {
  title: string;
  icon: React.ElementType;
  items: WishlistItem[];
}

const wishlistData: WishlistCategory[] = [
  {
    title: 'Игрушки и Творчество',
    icon: Palette,
    items: [
      { title: 'Салон красоты детский набор', url: 'https://ozon.ru/t/q4jbhbB' },
      { title: 'Набор для изготовления слаймов SLIMEPARTY BOX', url: 'https://ozon.ru/t/91B4ml0' },
      { title: 'Раскопки для детей Русалки Феи Единороги', url: 'https://ozon.ru/t/lwIuThW' },
      { title: 'Интерактивная кошка Happy Baby, котик Мурчелло', url: 'https://ozon.ru/t/C61HR0Z' },
      { title: 'Игровой автомат с игрушками хватайка', url: 'https://ozon.ru/t/yC9aRZx' },
      { title: 'Магнитный конструктор для девочки', url: 'https://ozon.ru/t/1EYKI0B' },
      { title: 'Детский пазл из магнитных блоков, 100 деталей', url: 'https://ozon.ru/t/91BtGek' },
      { title: 'Набор кукол 12 шт LOL Surprise Mega Ball Magic', url: 'https://ozon.ru/t/AF2hDGv' },
      { title: 'Набор для лепки, легкая глина', url: 'https://ozon.ru/t/d7AuJeQ' },
      { title: 'Набор для мыльных пузырей (гигантские)', url: 'https://ozon.ru/t/lwI45dw' },
      { title: 'Концентрат для мыльных пузырей', url: 'https://ozon.ru/t/4kQmK1n' },
      { title: 'Детская гончарная мастерская', url: 'https://ozon.ru/t/UyRbpQC' },
    ]
  },
  {
    title: 'Книги и Обучение',
    icon: BookOpen,
    items: [
      { title: 'Говорящая книга Abumba Fingerbook', url: 'https://ozon.ru/t/d7Aypw3' },
      { title: 'Теплица детская, набор опытов', url: 'https://ozon.ru/t/6dEU8qn' },
      { title: 'Портативный детский микроскоп', url: 'https://ozon.ru/t/vspdwWT' },
      { title: 'Школа Семи Гномов 6+ (Годовой курс)', url: 'https://ozon.ru/t/7WFe1pX' },
      { title: 'Школа Семи Гномов 5+ (Годовой курс)', url: 'https://ozon.ru/t/7WFe1sN' },
      { title: 'Говорящий карандаш и книга', url: 'https://ozon.ru/t/hosn0oY' },
    ]
  },
  {
    title: 'Одежда и Стиль',
    icon: ShoppingBag,
    items: [
      { title: 'Блузка Happy Baby', url: 'https://ozon.ru/t/Qi0kwQm' },
      { title: 'Брюки прямые Happy Baby', url: 'https://ozon.ru/t/28nFzZV' },
      { title: 'Олимпийка Happy Baby', url: 'https://ozon.ru/t/uehmrwc' },
      { title: 'Костюм спортивный Happy Baby', url: 'https://ozon.ru/t/Zpqv5bY' },
      { title: 'Шорты Happy Baby', url: 'https://ozon.ru/t/NBJ9XFE' },
      { title: 'Платье Mayoral (Вариант 1)', url: 'https://ozon.ru/t/6dEMA92' },
      { title: 'Платье Mayoral (Вариант 2)', url: 'https://ozon.ru/t/4kQ5xXO' },
      { title: 'Платье Mayoral (Вариант 3)', url: 'https://ozon.ru/t/GcVjz6j' },
      { title: 'Платье Mayoral (Вариант 4)', url: 'https://ozon.ru/t/c0aQusb' },
      { title: 'Платье Mayoral (Вариант 5)', url: 'https://ozon.ru/t/zM6VFof' },
      { title: 'Платье Mayoral (Вариант 6)', url: 'https://ozon.ru/t/fIglCfh' },
      { title: 'Платье Mayoral (Вариант 7)', url: 'https://ozon.ru/t/1EY6k7l' },
      { title: 'Платье Mayoral (Вариант 8)', url: 'https://ozon.ru/t/6dEMO5M' },
      { title: 'Шорты Mayoral (Вариант 1)', url: 'https://ozon.ru/t/Qi0P1kS' },
      { title: 'Топ Mayoral (Вариант 1)', url: 'https://ozon.ru/t/IxToFpL' },
      { title: 'Шорты Mayoral (Вариант 2)', url: 'https://ozon.ru/t/HDKVDOb' },
      { title: 'Комплект одежды Mayoral (Вариант 1)', url: 'https://ozon.ru/t/Qi0Pbx2' },
      { title: 'Комплект одежды Mayoral (Вариант 2)', url: 'https://ozon.ru/t/aHtxr1D' },
      { title: 'Комплект одежды Mayoral (Вариант 3)', url: 'https://ozon.ru/t/hosKpwv' },
      { title: 'Комплект одежды Mayoral (Вариант 4)', url: 'https://ozon.ru/t/OLrJwfm' },
      { title: 'Комплект одежды Mayoral (Вариант 5)', url: 'https://ozon.ru/t/tK7zIWY' },
      { title: 'Комплект одежды Mayoral (Вариант 6)', url: 'https://ozon.ru/t/rlfuVqj' },
      { title: 'Футболка Mayoral', url: 'https://ozon.ru/t/nPwOZW4' },
      { title: 'Комплект одежды Mayoral (Вариант 7)', url: 'https://ozon.ru/t/NBJQraK' },
      { title: 'Топ Mayoral (Вариант 2)', url: 'https://ozon.ru/t/ofS3P3W' },
      { title: 'Юбка Mayoral', url: 'https://ozon.ru/t/GcVljwe' },
    ]
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#f0f9ff] selection:bg-sky-100 selection:text-sky-900 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#f0f9ff]/80 backdrop-blur-md border-b border-sky-100 px-6 py-4 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <Gift className="w-5 h-5 text-sky-400" />
          <span className="serif text-xl text-sky-900 italic">Виш-лист Дивии</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-block p-4 bg-white rounded-full shadow-sm border border-sky-50 mb-6"
          >
            <Sparkles className="w-8 h-8 text-sky-300" />
          </motion.div>
          <h1 className="serif text-4xl md:text-5xl text-sky-900 mb-4 italic">Идеи для подарков</h1>
          <p className="text-slate-500 max-w-xl mx-auto font-light">
            Мы подготовили список вещей, которые точно порадуют Дивию. 
            Вы можете выбрать что-то из списка или подарить что-то на свой вкус.
          </p>
        </div>

        <div className="space-y-20">
          {wishlistData.map((category, catIndex) => (
            <section key={catIndex}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-sky-50 flex items-center justify-center text-sky-400">
                  <category.icon className="w-5 h-5" />
                </div>
                <h2 className="serif text-2xl text-sky-900 italic">{category.title}</h2>
                <div className="flex-1 h-[1px] bg-sky-100" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((item, itemIndex) => (
                  <motion.a
                    key={itemIndex}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: itemIndex * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="group bg-white p-5 rounded-2xl shadow-sm border border-sky-50 flex items-start justify-between gap-4 transition-all hover:shadow-md hover:border-sky-200"
                  >
                    <div className="flex-1">
                      <h3 className="text-sky-900 text-sm font-medium leading-snug group-hover:text-sky-600 transition-colors">
                        {item.title}
                      </h3>
                      <div className="mt-2 flex items-center gap-1 text-[10px] text-sky-300 uppercase tracking-widest font-semibold">
                        <span>Ozon</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center text-sky-300 group-hover:bg-sky-100 group-hover:text-sky-500 transition-colors">
                      <Heart className="w-4 h-4" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-32 text-center">
          <div className="inline-block p-10 bg-white rounded-[2rem] shadow-sm border border-sky-50">
            <Heart className="w-8 h-8 text-sky-200 mx-auto mb-6 fill-sky-50" />
            <p className="serif text-2xl text-sky-900 italic mb-2">Спасибо, что вы с нами!</p>
            <p className="text-slate-400 text-sm font-light">Ваше внимание — самый ценный подарок.</p>
          </div>
        </div>
      </main>

      {/* Background Elements */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-100/30 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/20 blur-[100px] rounded-full" />
      </div>
    </div>
  );
}
