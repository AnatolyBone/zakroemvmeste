import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, CheckCircle2, Clock, Copy, Check } from 'lucide-react';
import { getStoryBySlug } from '../lib/store';
import { Story } from '../types';
import { formatMoney, formatDate } from '../lib/utils';
import ProgressBar from '../components/ProgressBar';
import CountdownTimer from '../components/CountdownTimer';

export default function StoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedCard, setCopiedCard] = useState(false);
  const [copiedSbp, setCopiedSbp] = useState(false);

  useEffect(() => {
    if (slug) {
      const found = getStoryBySlug(slug);
      setStory(found || null);
    }
    setLoading(false);
  }, [slug]);

  const handleCopy = (text: string, type: 'card' | 'sbp') => {
    navigator.clipboard.writeText(text);
    if (type === 'card') {
      setCopiedCard(true);
      setTimeout(() => setCopiedCard(false), 2000);
    } else {
      setCopiedSbp(true);
      setTimeout(() => setCopiedSbp(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!story) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-slate-800 mb-4">История не найдена</h1>
        <p className="text-slate-500 mb-8">Возможно, ссылка устарела или история была удалена.</p>
        <Link to="/" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          На главную
        </Link>
      </div>
    );
  }

  const isActive = story.status === 'ACTIVE';
  const isFinished = story.status === 'FINISHED';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />
        Вернуться на главную
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Photo / Avatar */}
            <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center relative">
              {story.photoUrl ? (
                <img src={story.photoUrl} alt={story.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-24 h-24 bg-white rounded-full shadow-md flex items-center justify-center text-4xl font-bold text-blue-600">
                  {story.name.charAt(0)}
                </div>
              )}
              <div className="absolute top-4 right-4">
                {isFinished ? (
                  <span className="inline-flex items-center gap-1.5 bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Долг закрыт
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    Идёт сбор
                  </span>
                )}
              </div>
            </div>

            <div className="p-6">
              <h1 className="text-2xl font-bold text-slate-800 mb-2">{story.name}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
                {story.city && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {story.city}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {formatDate(story.createdAt)}
                </span>
              </div>

              {story.description && (
                <div className="prose prose-sm max-w-none">
                  <p className="text-slate-700 leading-relaxed whitespace-pre-line">{story.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* Updates */}
          {story.updates && story.updates.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Обновления по сбору
              </h2>
              <div className="space-y-4">
                {[...story.updates].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((update) => (
                  <div key={update.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                      <div className="w-0.5 bg-slate-100 flex-1 mt-1" />
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="text-xs text-slate-400 mb-1">{formatDate(update.createdAt)}</div>
                      <p className="text-sm text-slate-700 leading-relaxed">{update.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800 leading-relaxed">
            <strong>⚠️ Важно:</strong> Платформа не является оператором платежей и не принимает денежные средства. 
            Переводы осуществляются напрямую от жертвователя к получателю. Платформа выступает как информационный сервис.
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Progress */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="font-bold text-slate-800 mb-4">Прогресс сбора</h2>
            <ProgressBar collected={story.collected} total={story.totalAmount} size="lg" />

            <div className="mt-5 p-4 bg-slate-50 rounded-xl">
              <div className="text-xs text-slate-500 mb-1">Цель сбора</div>
              <div className="text-2xl font-bold text-slate-800">{formatMoney(story.totalAmount)}</div>
            </div>
          </div>

          {/* Timer */}
          {isActive && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <CountdownTimer createdAt={story.createdAt} />
            </div>
          )}

          {/* Requisites */}
          {isActive && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="font-bold text-slate-800 mb-4">Реквизиты для перевода</h2>
              
              <div className="space-y-3">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                  <div className="text-xs font-semibold text-blue-700 mb-2 uppercase tracking-wide">Карта</div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm text-slate-800 font-semibold">{story.cardDetails}</span>
                    <button
                      onClick={() => handleCopy(story.cardDetails, 'card')}
                      className="p-1.5 text-blue-500 hover:text-blue-700 hover:bg-blue-100 rounded-lg transition-colors flex-shrink-0"
                    >
                      {copiedCard ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {story.sbpDetails && (
                  <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
                    <div className="text-xs font-semibold text-purple-700 mb-2 uppercase tracking-wide">СБП (Система быстрых платежей)</div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm text-slate-800 font-semibold">{story.sbpDetails}</span>
                      <button
                        onClick={() => handleCopy(story.sbpDetails!, 'sbp')}
                        className="p-1.5 text-purple-500 hover:text-purple-700 hover:bg-purple-100 rounded-lg transition-colors flex-shrink-0"
                      >
                        {copiedSbp ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                Переводите напрямую получателю. Платформа не обрабатывает платежи.
              </p>
            </div>
          )}

          {/* Finished notice */}
          {isFinished && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
              <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto mb-3" />
              <h3 className="font-bold text-green-800 mb-2">Сбор завершён!</h3>
              <p className="text-sm text-green-700">
                Долг закрыт. Спасибо всем, кто помог!
              </p>
              <div className="mt-4 bg-white rounded-xl p-3">
                <div className="text-xs text-slate-500">Итого собрано</div>
                <div className="text-xl font-bold text-green-700">{formatMoney(story.collected)}</div>
              </div>
            </div>
          )}

          {/* Share */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
            <h3 className="font-semibold text-slate-700 mb-3 text-sm">Поделиться историей</h3>
            <div className="flex gap-2">
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(`Помогите ${story.name} закрыть долг ${formatMoney(story.totalAmount)}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#0088cc] text-white text-xs font-semibold py-2.5 px-4 rounded-lg text-center hover:bg-[#0077b5] transition-colors"
              >
                Telegram
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                }}
                className="flex-1 bg-slate-200 text-slate-700 text-xs font-semibold py-2.5 px-4 rounded-lg hover:bg-slate-300 transition-colors"
              >
                Скопировать ссылку
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
