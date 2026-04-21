import { useState } from 'react';
import { saveApplication, checkRateLimit, generateId } from '../lib/store';
import { Application } from '../types';
import { CheckCircle, AlertCircle, Send, ChevronDown } from 'lucide-react';

const DEBT_TYPES = [
  'Потребительский кредит',
  'Ипотека',
  'Автокредит',
  'Микрозайм / МФО',
  'Долг по ЖКХ',
  'Налоговая задолженность',
  'Долг перед физическим лицом',
  'Другое',
];

export default function ApplicationForm() {
  const [form, setForm] = useState({
    name: '',
    age: '',
    city: '',
    contactTg: '',
    contactEmail: '',
    contactPhone: '',
    debtType: '',
    debtAmount: '',
    bank: '',
    story: '',
    consentPD: false,
    consentPublish: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [rateLimited, setRateLimited] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = 'Введите ваше имя';
    if (!form.contactTg.trim() && !form.contactEmail.trim() && !form.contactPhone.trim()) {
      newErrors.contact = 'Укажите хотя бы один способ связи';
    }
    if (!form.debtType) newErrors.debtType = 'Выберите тип долга';
    if (!form.debtAmount || isNaN(Number(form.debtAmount)) || Number(form.debtAmount) <= 0) {
      newErrors.debtAmount = 'Укажите корректную сумму долга';
    }
    if (!form.story.trim() || form.story.trim().length < 100) {
      newErrors.story = 'Расскажите свою историю (минимум 100 символов)';
    }
    if (!form.consentPD) newErrors.consentPD = 'Необходимо согласие на обработку персональных данных';
    if (!form.consentPublish) newErrors.consentPublish = 'Необходимо согласие на публикацию истории';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (!checkRateLimit()) {
      setRateLimited(true);
      return;
    }

    setLoading(true);
    // Simulate network delay
    await new Promise(res => setTimeout(res, 800));

    const application: Application = {
      id: generateId(),
      name: form.name.trim(),
      age: form.age ? parseInt(form.age) : undefined,
      city: form.city.trim() || undefined,
      contactTg: form.contactTg.trim() || undefined,
      contactEmail: form.contactEmail.trim() || undefined,
      contactPhone: form.contactPhone.trim() || undefined,
      debtType: form.debtType,
      debtAmount: parseInt(form.debtAmount),
      bank: form.bank.trim() || undefined,
      story: form.story.trim(),
      status: 'NEW',
      createdAt: new Date().toISOString(),
      consentPD: form.consentPD,
      consentPublish: form.consentPublish,
    };

    saveApplication(application);
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange = (field: string, value: string | boolean) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center max-w-lg mx-auto">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Заявка отправлена!</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Мы получили вашу заявку и рассмотрим её в течение 2–3 рабочих дней. 
          Свяжемся с вами по указанным контактам.
        </p>
        <p className="text-xs text-slate-400 mt-4">
          Решение о публикации принимает редакция платформы после проверки информации.
        </p>
      </div>
    );
  }

  if (rateLimited) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center max-w-lg mx-auto">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-amber-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Слишком много заявок</h3>
        <p className="text-slate-600 text-sm">
          Вы отправили максимальное количество заявок за последний час. Попробуйте позже.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 space-y-5">
      {/* Personal info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Имя <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={e => handleChange('name', e.target.value)}
            placeholder="Ваше имя"
            className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.name ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Возраст</label>
          <input
            type="number"
            value={form.age}
            onChange={e => handleChange('age', e.target.value)}
            placeholder="Например: 35"
            min={18} max={99}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Город</label>
        <input
          type="text"
          value={form.city}
          onChange={e => handleChange('city', e.target.value)}
          placeholder="Ваш город"
          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Contacts */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Способ связи <span className="text-red-500">*</span>
          <span className="text-slate-400 font-normal ml-1">(укажите хотя бы один)</span>
        </label>
        {errors.contact && <p className="text-red-500 text-xs mb-2">{errors.contact}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={form.contactTg}
            onChange={e => handleChange('contactTg', e.target.value)}
            placeholder="Telegram: @username"
            className="px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <input
            type="email"
            value={form.contactEmail}
            onChange={e => handleChange('contactEmail', e.target.value)}
            placeholder="Email"
            className="px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <input
            type="tel"
            value={form.contactPhone}
            onChange={e => handleChange('contactPhone', e.target.value)}
            placeholder="Телефон"
            className="px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
      </div>

      {/* Debt info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Тип долга <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              value={form.debtType}
              onChange={e => handleChange('debtType', e.target.value)}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition appearance-none pr-10 ${errors.debtType ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
            >
              <option value="">Выберите тип</option>
              {DEBT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
          {errors.debtType && <p className="text-red-500 text-xs mt-1">{errors.debtType}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Сумма долга (₽) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={form.debtAmount}
            onChange={e => handleChange('debtAmount', e.target.value)}
            placeholder="Например: 150000"
            min={1000}
            className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.debtAmount ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
          />
          {errors.debtAmount && <p className="text-red-500 text-xs mt-1">{errors.debtAmount}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Банк / кредитор</label>
        <input
          type="text"
          value={form.bank}
          onChange={e => handleChange('bank', e.target.value)}
          placeholder="Название банка или МФО"
          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Story */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Ваша история <span className="text-red-500">*</span>
          <span className="text-slate-400 font-normal ml-1">(минимум 100 символов)</span>
        </label>
        <textarea
          value={form.story}
          onChange={e => handleChange('story', e.target.value)}
          placeholder="Расскажите о себе и своей ситуации. Как возник долг? Почему не можете его закрыть? Что изменится, если долг будет погашен?"
          rows={5}
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none ${errors.story ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
        />
        <div className="flex justify-between items-center mt-1">
          {errors.story ? (
            <p className="text-red-500 text-xs">{errors.story}</p>
          ) : <span />}
          <span className={`text-xs ${form.story.length >= 100 ? 'text-green-500' : 'text-slate-400'}`}>
            {form.story.length} / 100+
          </span>
        </div>
      </div>

      {/* Consents */}
      <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
        <h4 className="text-sm font-semibold text-slate-700">Необходимые согласия</h4>
        
        <label className={`flex items-start gap-3 cursor-pointer group ${errors.consentPD ? 'text-red-600' : ''}`}>
          <input
            type="checkbox"
            checked={form.consentPD}
            onChange={e => handleChange('consentPD', e.target.checked)}
            className="w-4 h-4 mt-0.5 accent-blue-600 flex-shrink-0"
          />
          <span className="text-xs text-slate-600 leading-relaxed">
            Я даю согласие на{' '}
            <a href="/privacy" className="text-blue-600 underline">обработку персональных данных</a>
            {' '}в соответствии с{' '}
            <a href="/privacy" className="text-blue-600 underline">Политикой конфиденциальности</a> <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.consentPD && <p className="text-red-500 text-xs -mt-2 ml-7">{errors.consentPD}</p>}

        <label className={`flex items-start gap-3 cursor-pointer group ${errors.consentPublish ? 'text-red-600' : ''}`}>
          <input
            type="checkbox"
            checked={form.consentPublish}
            onChange={e => handleChange('consentPublish', e.target.checked)}
            className="w-4 h-4 mt-0.5 accent-blue-600 flex-shrink-0"
          />
          <span className="text-xs text-slate-600 leading-relaxed">
            Я даю согласие на публикацию своей истории на платформе в случае одобрения заявки.
            Понимаю, что история будет опубликована с указанием имени и города. <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.consentPublish && <p className="text-red-500 text-xs -mt-2 ml-7">{errors.consentPublish}</p>}
      </div>

      {/* Disclaimer */}
      <div className="text-xs text-slate-400 leading-relaxed p-3 bg-amber-50 rounded-lg border border-amber-100">
        <strong className="text-amber-700">Дисклеймер:</strong> Платформа не является оператором платежей и не принимает денежные средства. 
        Все переводы будут осуществляться напрямую на ваши реквизиты от жертвователей. Решение о публикации 
        принимает редакция после проверки предоставленной информации.
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-xl transition-colors text-sm"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Отправляем...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Отправить заявку
          </>
        )}
      </button>
    </form>
  );
}
