import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Heart, Shield } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-slate-800 hover:text-blue-600 transition-colors">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <span>ДолгПомощь</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link to="/#how-it-works" className="hover:text-blue-600 transition-colors">Как это работает</Link>
            <Link to="/#active-story" className="hover:text-blue-600 transition-colors">Текущий сбор</Link>
            <Link to="/#finished-stories" className="hover:text-blue-600 transition-colors">Истории</Link>
            <Link to="/#faq" className="hover:text-blue-600 transition-colors">FAQ</Link>
          </nav>

          {/* CTA buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => {
                navigate('/');
                setTimeout(() => {
                  document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="px-4 py-2 text-sm font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Подать заявку
            </button>
            <Link
              to="/#active-story"
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Хочу помочь
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-blue-600 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
          <Link to="/#how-it-works" className="block py-2 text-slate-600 hover:text-blue-600 font-medium" onClick={() => setMenuOpen(false)}>Как это работает</Link>
          <Link to="/#active-story" className="block py-2 text-slate-600 hover:text-blue-600 font-medium" onClick={() => setMenuOpen(false)}>Текущий сбор</Link>
          <Link to="/#finished-stories" className="block py-2 text-slate-600 hover:text-blue-600 font-medium" onClick={() => setMenuOpen(false)}>Завершённые</Link>
          <Link to="/#faq" className="block py-2 text-slate-600 hover:text-blue-600 font-medium" onClick={() => setMenuOpen(false)}>FAQ</Link>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMenuOpen(false);
                document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full px-4 py-2 text-sm font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Подать заявку
            </button>
            <Link
              to="/#active-story"
              className="w-full px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors text-center"
              onClick={() => setMenuOpen(false)}
            >
              Хочу помочь
            </Link>
          </div>
          <div className="pt-2 border-t border-slate-100">
            <Link
              to="/admin"
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <Shield className="w-3 h-3" />
              Администратор
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
