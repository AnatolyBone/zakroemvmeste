import { Link } from 'react-router-dom';
import { Heart, Shield, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      {/* Disclaimer */}
      <div className="bg-amber-50 border-t-4 border-amber-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <p className="text-sm text-amber-800 text-center">
            <strong>⚠️ Важно:</strong> Платформа не является оператором платежей и не принимает денежные средства. Все переводы осуществляются напрямую получателю. Платформа выступает как информационный сервис.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <span>ДолгПомощь</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Платформа коллективной помощи в закрытии долгов. Проверенные истории. Прямые переводы. Без посредников.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <Mail className="w-4 h-4" />
              <a href="mailto:info@dolgpomosh.ru" className="hover:text-white transition-colors">info@dolgpomosh.ru</a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Платформа</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/#how-it-works" className="hover:text-white transition-colors">Как это работает</Link></li>
              <li><Link to="/#active-story" className="hover:text-white transition-colors">Текущий сбор</Link></li>
              <li><Link to="/#finished-stories" className="hover:text-white transition-colors">Завершённые</Link></li>
              <li><Link to="/#apply-form" className="hover:text-white transition-colors">Подать заявку</Link></li>
              <li><Link to="/#faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Документы</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Пользовательское соглашение</Link></li>
              <li><Link to="/#partners" className="hover:text-white transition-colors">Партнёрам</Link></li>
              <li>
                <Link to="/admin" className="flex items-center gap-1 hover:text-white transition-colors">
                  <Shield className="w-3 h-3" />
                  Администратор
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ДолгПомощь. Все права защищены.</p>
          <p>Платформа не является НКО, фондом или оператором платёжных систем</p>
        </div>
      </div>
    </footer>
  );
}
