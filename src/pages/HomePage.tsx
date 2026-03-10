import { Link } from 'react-router-dom';
import { ArrowRight, Warehouse, TrendingDown, Clock, Truck, BarChart2, ChevronRight } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

const benefits = [
  {
    icon: <Warehouse className="w-6 h-6 text-green-600" />,
    title: 'Собственный склад',
    desc: 'Контроль качества на всех этапах. Товар хранится в оптимальных условиях.',
  },
  {
    icon: <TrendingDown className="w-6 h-6 text-green-600" />,
    title: 'Оптовые цены',
    desc: 'Прямые контракты с поставщиками. Никаких посредников — экономия до 30%.',
  },
  {
    icon: <Clock className="w-6 h-6 text-green-600" />,
    title: 'Доставка ко времени',
    desc: 'Выбирайте удобный интервал. Доставка к открытию кухни или вечерней смене.',
  },
  {
    icon: <Truck className="w-6 h-6 text-green-600" />,
    title: 'Широкий ассортимент',
    desc: 'Более 200 позиций. Фрукты, овощи, зелень, грибы — всё в одном месте.',
  },
  {
    icon: <BarChart2 className="w-6 h-6 text-green-600" />,
    title: 'Аналитика расходов',
    desc: 'Отслеживайте закупки по периодам, категориям и позициям.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: 'Для ресторанов и кафе',
    desc: 'Понимаем специфику HoReCa. Оперативная обработка заявок, надёжные поставки.',
  },
];

const steps = [
  { n: '01', title: 'Выберите товары', desc: 'Откройте каталог и добавьте нужные позиции в корзину' },
  { n: '02', title: 'Укажите количество', desc: 'Задайте объём для каждой позиции с учётом минимального заказа' },
  { n: '03', title: 'Выберите доставку', desc: 'Укажите дату и удобный временной интервал' },
  { n: '04', title: 'Подтвердите заказ', desc: 'Заполните данные заведения и оформите заявку' },
  { n: '05', title: 'Получите поставку', desc: 'Мы доставим товар строго в выбранное время' },
];

const popularProducts = products.filter(p => p.status !== 'out_of_stock').slice(0, 8);

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                Оптовые поставки · B2B
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Свежие фрукты и овощи
                <span className="text-green-600"> для вашего ресторана</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Прямые поставки со склада. Актуальные остатки, оптовые цены, доставка к нужному времени. Работаем с ресторанами, кафе, отелями и столовыми.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/catalog"
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-base"
                >
                  Перейти в каталог
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/checkout"
                  className="flex items-center justify-center gap-2 border-2 border-gray-200 hover:border-green-400 hover:text-green-700 text-gray-700 font-semibold px-8 py-3.5 rounded-xl transition-colors text-base"
                >
                  Оформить заказ
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-10">
                {[
                  { value: '200+', label: 'позиций' },
                  { value: '500+', label: 'клиентов' },
                  { value: '5 лет', label: 'на рынке' },
                ].map(s => (
                  <div key={s.value}>
                    <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                    <p className="text-sm text-gray-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image grid */}
            <div className="relative hidden lg:grid grid-cols-2 gap-3 h-96">
              <div className="space-y-3">
                <div className="h-48 rounded-2xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80" alt="fresh vegetables" className="w-full h-full object-cover" />
                </div>
                <div className="h-44 rounded-2xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80" alt="fruits" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-3 mt-8">
                <div className="h-44 rounded-2xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&q=80" alt="berries" className="w-full h-full object-cover" />
                </div>
                <div className="h-48 rounded-2xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=400&q=80" alt="warehouse" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Почему выбирают нас</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Работаем напрямую со складом, поэтому контролируем качество и цену на каждом этапе.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="p-6 border border-gray-100 rounded-xl hover:border-green-200 hover:shadow-sm transition-all">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                  {b.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Категории</h2>
              <p className="text-gray-500">Полный ассортимент для вашей кухни</p>
            </div>
            <Link to="/catalog" className="hidden sm:flex items-center gap-1 text-green-600 hover:text-green-700 font-medium text-sm">
              Все категории <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/catalog?category=${cat.id}`}
                className="group bg-white rounded-xl border border-gray-100 p-5 flex flex-col items-center text-center hover:border-green-300 hover:shadow-md transition-all cursor-pointer"
              >
                <span className="text-4xl mb-3">{cat.icon}</span>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{cat.name}</h3>
                <p className="text-xs text-gray-400">{cat.count} товаров</p>
                <span className="mt-3 text-xs text-green-600 font-medium group-hover:underline">Смотреть</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Популярные товары</h2>
              <p className="text-gray-500">Самые востребованные позиции у наших клиентов</p>
            </div>
            <Link to="/catalog" className="hidden sm:flex items-center gap-1 text-green-600 hover:text-green-700 font-medium text-sm">
              Весь каталог <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 border border-gray-200 hover:border-green-400 hover:text-green-600 text-gray-600 font-medium px-8 py-3 rounded-xl transition-colors"
            >
              Смотреть весь каталог <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Как это работает</h2>
            <p className="text-gray-500">Оформление заказа занимает 5 минут. Без регистрации.</p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-8 left-16 right-16 h-0.5 bg-green-100"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {steps.map((step, i) => (
                <div key={i} className="relative flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-white border-2 border-green-200 rounded-full flex items-center justify-center mb-4 z-10 shadow-sm">
                    <span className="text-sm font-bold text-green-600">{step.n}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
            >
              Начать заказ <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Restaurant block */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center bg-green-500 text-white text-sm font-medium px-3 py-1 rounded-full mb-6">
                Для ресторанов и заведений
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Контролируйте закупки и оптимизируйте расходы
              </h2>
              <p className="text-green-100 text-lg mb-6 leading-relaxed">
                Наша аналитика расходов позволяет отслеживать закупки за любой период, видеть топ товаров и повторять популярные заказы одним кликом.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Сводка расходов по дням, месяцам, годам',
                  'Диаграмма расходов по категориям',
                  'Топ закупаемых товаров',
                  'Выгрузка отчётов в PDF и Excel',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/analytics"
                className="inline-flex items-center gap-2 bg-white text-green-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-green-50 transition-colors"
              >
                Смотреть аналитику <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white font-semibold">Расходы за месяц</span>
                  <span className="text-green-200 text-sm">Февраль 2025</span>
                </div>
                <div className="text-4xl font-bold text-white mb-6">284 500 ₽</div>
                <div className="space-y-3">
                  {[
                    { cat: 'Овощи', pct: 68, color: 'bg-green-400' },
                    { cat: 'Фрукты', pct: 22, color: 'bg-emerald-300' },
                    { cat: 'Зелень', pct: 7, color: 'bg-lime-300' },
                    { cat: 'Прочее', pct: 3, color: 'bg-teal-200' },
                  ].map(item => (
                    <div key={item.cat}>
                      <div className="flex justify-between text-sm text-green-100 mb-1">
                        <span>{item.cat}</span>
                        <span>{item.pct}%</span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
