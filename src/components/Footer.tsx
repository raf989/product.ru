import { Link } from 'react-router-dom';
import { Package, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white text-lg">Product.ru</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Оптовые поставки свежих фруктов и овощей для ресторанов, кафе и отелей. Собственный склад, актуальные остатки.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-white mb-4">Разделы</h3>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: 'Главная' },
                { to: '/catalog', label: 'Каталог' },
                { to: '/cart', label: 'Корзина' },
                { to: '/analytics', label: 'Аналитика расходов' },
                { to: '/checkout', label: 'Оформить заказ' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-green-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-semibold text-white mb-4">Контакты</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                <span>г. Москва, ул. Складская, д. 12, стр. 3</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-500 shrink-0" />
                <a href="tel:+74951234567" className="hover:text-green-400 transition-colors">
                  +7 (495) 123-45-67
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-green-500 shrink-0" />
                <a href="mailto:zakaz@product.ru" className="hover:text-green-400 transition-colors">
                  zakaz@product.ru
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-white mb-4">Режим работы</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-green-500 shrink-0" />
                <div>
                  <p className="text-white font-medium">Склад и отгрузка</p>
                  <p>Пн–Вс: 06:00 – 20:00</p>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-green-500 shrink-0" />
                <div>
                  <p className="text-white font-medium">Менеджеры</p>
                  <p>Пн–Пт: 08:00 – 19:00</p>
                </div>
              </li>
              <li className="mt-3">
                <span className="inline-flex items-center gap-1.5 bg-green-900/50 text-green-400 text-xs font-medium px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  Приём заказов: 24/7
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2025 Product.ru. Оптовые поставки фруктов и овощей.</p>
          <p className="text-sm text-gray-500">Работаем по всей Москве и МО</p>
        </div>
      </div>
    </footer>
  );
}
