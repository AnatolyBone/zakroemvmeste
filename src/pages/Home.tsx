import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle2, FileText, Search, HandHeart, 
  ChevronDown, ChevronUp, Users, TrendingUp, Shield, Star, ExternalLink
} from 'lucide-react';
import { getStories, getSponsors } from '../lib/store';
import { Story, Sponsor } from '../types';
import { formatMoney, formatDate } from '../lib/utils';
import ProgressBar from '../components/ProgressBar';
import CountdownTimer from '../components/CountdownTimer';
import ApplicationForm from '../components/ApplicationForm';

const HOW_IT_WORKS = [
  { icon: FileText, title: 'Подайте заявку', desc: 'Заполните форму с описанием ситуации и суммой долга. Это займёт 5–7 минут.' },
  { icon: Search, title: 'Проверка', desc: 'Наша редакция проверяет информацию и принимает решение о публикации.' },
  { icon: HandHeart, title: 'Публикация сбора', desc: 'Ваша история публикуется на платформе. Люди переводят деньги напрямую вам.' },
  { icon: CheckCircle2, title: 'Закрытие долга', desc: 'После достижения цели вы закрываете долг и публикуете подтверждение.' },
];

const FAQS = [
  {
    q: 'Берёт ли платформа комиссию?',
    a: 'Нет. Платформа не берёт комиссию и не принимает деньги на свои счета. Все переводы идут напрямую человеку на его реквизиты.',
  },
  {
    q: 'Как проверяется информация?',
    a: 'Редакция запрашивает документы, подтверждающие долг (выписки из банка, договоры). Истории без документального подтверждения не публикуются.',
  },
  {
    q: 'Сколько историй активно одновременно?',
    a: 'В MVP — одна активная история. Это позволяет сконцентрировать помощь и быстрее закрывать долги.',
  },
  {
    q: 'Что будет, если не соберут всю сумму?',
    a: 'Собранные средства остаются у получателя. Частичное погашение тоже снижает нагрузку. По истечении 30 дней сбор завершается.',
  },
  {
    q: 'Безопасно ли переводить деньги?',
    a: 'Вы переводите напрямую физическому лицу по реквизитам, опубликованным на странице. Мы публикуем только проверенные истории.',
  },
  {
    q: 'Могу ли я подать заявку повторно при отказе?',
    a: 'Да, через 30 дней с момента отказа. Убедитесь, что история дополнена документами.',
  },
];

export default function Home() {
  const [stories, setStories] = useState<Story[]>([]);
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    setStories(getStories());
    setSponsors(getSponsors().filter(s => s.active));
  }, []);

  const activeStory = stories.find(s => s.status === 'ACTIVE');
  const finishedStories = stories.filter(s => s.status === 'FINISHED');

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              {activeStory ? 'Идёт активный сбор' : 'Принимаем заявки'}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Вместе закрываем<br />
              <span className="text-blue-200">долги людей</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed mb-8 max-w-2xl">
              Платформа, где публикуются проверенные истории людей в долговой ловушке. 
              Вы переводите деньги напрямую — без посредников, без комиссий.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#active-story"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors text-sm"
              >
                <HandHeart className="w-4 h-4" />
                Хочу помочь
              </a>
              <a
                href="#apply-form"
                className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/30 transition-colors border border-white/30 text-sm"
              >
                <FileText className="w-4 h-4" />
                Подать заявку
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative bg-white/10 backdrop-blur border-t border-white/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">{finishedStories.length + (activeStory ? 1 : 0)}</div>
                <div className="text-blue-200 text-xs mt-0.5">историй опубликовано</div>
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {formatMoney(finishedStories.reduce((s, st) => s + st.totalAmount, 0) + (activeStory?.collected || 0))}
                </div>
                <div className="text-blue-200 text-xs mt-0.5">собрано всего</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{finishedStories.length}</div>
                <div className="text-blue-200 text-xs mt-0.5">долгов закрыто</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Как это работает</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Простой и прозрачный процесс — от заявки до закрытия долга
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="relative flex flex-col items-start">
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-0.5 bg-gradient-to-r from-blue-200 to-transparent z-0" style={{width: 'calc(100% - 3rem)', left: '3.5rem'}} />
                )}
                <div className="relative z-10 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-md shadow-blue-200">
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-xs font-bold text-blue-400 mb-1 uppercase tracking-wider">Шаг {i + 1}</div>
                <h3 className="font-semibold text-slate-800 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE STORY */}
      <section id="active-story" className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Идёт сбор
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Текущий сбор</h2>
          </div>

          {activeStory ? (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  {/* Photo */}
                  <div className="lg:col-span-2 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center min-h-64 lg:min-h-0">
                    {activeStory.photoUrl ? (
                      <img src={activeStory.photoUrl} alt={activeStory.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center gap-3 p-8 text-center">
                        <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center text-3xl font-bold text-blue-700">
                          {activeStory.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-700">{activeStory.name}</div>
                          {activeStory.city && <div className="text-sm text-slate-500">{activeStory.city}</div>}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="lg:col-span-3 p-6 sm:p-8 flex flex-col gap-5">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 mb-1">{activeStory.name}</h3>
                      {activeStory.city && <p className="text-sm text-slate-500">📍 {activeStory.city}</p>}
                      {activeStory.description && (
                        <p className="text-sm text-slate-600 leading-relaxed mt-3 line-clamp-3">
                          {activeStory.description}
                        </p>
                      )}
                    </div>

                    <ProgressBar collected={activeStory.collected} total={activeStory.totalAmount} size="lg" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-slate-50 rounded-xl p-4">
                        <div className="text-xs text-slate-500 mb-1 font-medium">Реквизиты карты</div>
                        <div className="font-mono text-sm font-semibold text-slate-800">{activeStory.cardDetails}</div>
                      </div>
                      {activeStory.sbpDetails && (
                        <div className="bg-slate-50 rounded-xl p-4">
                          <div className="text-xs text-slate-500 mb-1 font-medium">СБП</div>
                          <div className="font-mono text-sm font-semibold text-slate-800">{activeStory.sbpDetails}</div>
                        </div>
                      )}
                    </div>

                    <CountdownTimer createdAt={activeStory.createdAt} />

                    <Link
                      to={`/story/${activeStory.slug}`}
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm w-fit"
                    >
                      Читать полную историю
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Ad slot */}
              <div className="mt-6 bg-white border border-dashed border-slate-200 rounded-xl p-4 text-center">
                <p className="text-xs text-slate-400">Рекламное место • <a href="#partners" className="text-blue-500 hover:underline">Разместить рекламу</a></p>
              </div>
            </div>
          ) : (
            <div className="max-w-lg mx-auto text-center bg-white rounded-2xl p-10 shadow-sm border border-slate-100">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="font-semibold text-slate-700 mb-2">Сбор скоро начнётся</h3>
              <p className="text-sm text-slate-500">Сейчас нет активных сборов. Подпишитесь, чтобы не пропустить следующий.</p>
            </div>
          )}
        </div>
      </section>

      {/* FINISHED STORIES */}
      {finishedStories.length > 0 && (
        <section id="finished-stories" className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Завершённые сборы</h2>
              <p className="text-slate-500">Реальные истории людей, которым помогли закрыть долги</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {finishedStories.map(story => (
                <div key={story.id} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-200 rounded-full flex items-center justify-center text-lg font-bold text-green-700">
                      {story.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">{story.name}</div>
                      {story.city && <div className="text-xs text-slate-500">📍 {story.city}</div>}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Долг закрыт
                    </span>
                    <span className="text-xs text-slate-400">{formatDate(story.createdAt)}</span>
                  </div>

                  <div className="bg-green-50 rounded-lg px-4 py-3 mb-4">
                    <div className="text-xs text-green-600 font-medium">Собрано</div>
                    <div className="text-lg font-bold text-green-700">{formatMoney(story.totalAmount)}</div>
                  </div>

                  {story.description && (
                    <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">{story.description}</p>
                  )}

                  <Link
                    to={`/story/${story.slug}`}
                    className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    Читать историю
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SPONSOR BLOCK */}
      {sponsors.length > 0 && (
        <section id="partners" className="py-12 bg-slate-50 border-t border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Партнёр недели</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {sponsors.map(sp => (
                <a
                  key={sp.id}
                  href={sp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-6 py-4 hover:shadow-md hover:border-blue-200 transition-all group"
                >
                  {sp.logoUrl ? (
                    <img src={sp.logoUrl} alt={sp.name} className="h-8 object-contain" />
                  ) : (
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Star className="w-4 h-4 text-blue-600" />
                    </div>
                  )}
                  <span className="font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">{sp.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* APPLY FORM */}
      <section id="apply-form" className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Подать заявку</h2>
              <p className="text-slate-500 leading-relaxed">
                Если вы в долговой ловушке и нуждаетесь в помощи — заполните заявку. 
                Мы рассмотрим её в течение 2–3 рабочих дней.
              </p>
            </div>
            <ApplicationForm />
          </div>
        </div>
      </section>

      {/* PARTNERS INFO */}
      <section className="py-16 bg-gradient-to-br from-slate-800 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <TrendingUp className="w-4 h-4" />
                Рекламодателям
              </div>
              <h2 className="text-3xl font-bold mb-4">Разместите рекламу у нас</h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                Наша аудитория — люди в сложных финансовых ситуациях и те, кто хочет помочь. 
                Идеально для финансовых сервисов, юридических компаний, МФО.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold">10K+</div>
                  <div className="text-sm text-slate-400 mt-1">читателей в месяц</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold">85%</div>
                  <div className="text-sm text-slate-400 mt-1">мобильный трафик</div>
                </div>
              </div>
              <a
                href="mailto:ads@dolgpomosh.ru"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
              >
                Обсудить размещение
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="space-y-4">
              {[
                { icon: '🎯', title: 'Нативные статьи', desc: 'Полезный контент с органичной интеграцией вашего продукта' },
                { icon: '🖼️', title: 'Баннерная реклама', desc: 'Под активным сбором, в футере, в боковой колонке' },
                { icon: '🤝', title: 'Партнёр недели', desc: 'Выделенное место на главной странице и в рассылках' },
                { icon: '💰', title: 'CPA-интеграции', desc: 'Оплата за целевое действие. Финансовые продукты' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 bg-white/5 rounded-xl p-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="font-semibold mb-1">{item.title}</div>
                    <div className="text-sm text-slate-400">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Частые вопросы</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-slate-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-medium text-slate-800 text-sm sm:text-base">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BLOCK */}
      <section className="py-12 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-slate-700">Без посредников</h4>
              <p className="text-sm text-slate-500">Деньги идут напрямую получателю. Мы не касаемся денежных потоков.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-slate-700">Проверенные истории</h4>
              <p className="text-sm text-slate-500">Каждая история проходит верификацию с документами о долге.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-slate-700">Прозрачный процесс</h4>
              <p className="text-sm text-slate-500">Публикуем обновления о ходе сбора и отчёт после закрытия.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
