import { useState, useEffect } from 'react';
import { getApplications, updateApplicationStatus, saveStory, generateId, generateSlug, getStories } from '../../lib/store';
import { Application, ApplicationStatus, Story } from '../../types';
import { formatMoney, formatDate } from '../../lib/utils';
import { CheckCircle2, Clock, XCircle, AlertCircle, Plus, X, User, Phone, Mail, MessageSquare } from 'lucide-react';

const STATUS_CONFIG: Record<ApplicationStatus, { label: string; color: string; icon: React.ComponentType<any> }> = {
  NEW: { label: 'Новая', color: 'bg-blue-100 text-blue-700', icon: AlertCircle },
  REVIEW: { label: 'На проверке', color: 'bg-amber-100 text-amber-700', icon: Clock },
  APPROVED: { label: 'Одобрена', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  REJECTED: { label: 'Отклонена', color: 'bg-red-100 text-red-700', icon: XCircle },
};

export default function AdminApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [filter, setFilter] = useState<ApplicationStatus | 'ALL'>('ALL');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showCreateStory, setShowCreateStory] = useState(false);
  const [storyForm, setStoryForm] = useState({
    cardDetails: '',
    sbpDetails: '',
    description: '',
    photoUrl: '',
  });
  const [storyCreated, setStoryCreated] = useState<string | null>(null);
  const [existingStories, setExistingStories] = useState<Story[]>([]);

  useEffect(() => {
    setApplications(getApplications().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setExistingStories(getStories());
  }, []);

  const reload = () => {
    setApplications(getApplications().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setExistingStories(getStories());
  };

  const handleStatus = (id: string, status: ApplicationStatus) => {
    updateApplicationStatus(id, status);
    reload();
    if (selectedApp?.id === id) {
      setSelectedApp(prev => prev ? { ...prev, status } : null);
    }
  };

  const handleCreateStory = () => {
    if (!selectedApp) return;

    const hasActive = existingStories.some(s => s.status === 'ACTIVE');
    if (hasActive) {
      alert('Уже есть активный сбор. Завершите его перед созданием нового.');
      return;
    }

    const story: Story = {
      id: generateId(),
      slug: generateSlug(selectedApp.name),
      name: selectedApp.name,
      city: selectedApp.city,
      photoUrl: storyForm.photoUrl || undefined,
      totalAmount: selectedApp.debtAmount,
      collected: 0,
      cardDetails: storyForm.cardDetails,
      sbpDetails: storyForm.sbpDetails || undefined,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      description: storyForm.description || selectedApp.story,
      updates: [],
      applicationId: selectedApp.id,
    };

    saveStory(story);
    setStoryCreated(story.slug);
    setShowCreateStory(false);
    reload();
  };

  const filteredApps = filter === 'ALL'
    ? applications
    : applications.filter(a => a.status === filter);

  const counts = applications.reduce((acc, a) => {
    acc[a.status] = (acc[a.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800">Заявки</h2>
        <span className="text-sm text-slate-500">{applications.length} всего</span>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilter('ALL')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'ALL' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
        >
          Все ({applications.length})
        </button>
        {(Object.keys(STATUS_CONFIG) as ApplicationStatus[]).map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === status ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            {STATUS_CONFIG[status].label} ({counts[status] || 0})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {filteredApps.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-slate-400">
            Заявок нет
          </div>
        ) : filteredApps.map(app => (
          <div
            key={app.id}
            className={`bg-white rounded-xl border p-5 cursor-pointer hover:shadow-md transition-all ${selectedApp?.id === app.id ? 'border-blue-400 shadow-md' : 'border-slate-100'}`}
            onClick={() => setSelectedApp(selectedApp?.id === app.id ? null : app)}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold text-sm">
                  {app.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-slate-800">{app.name}</div>
                  <div className="text-xs text-slate-500">{app.city} • {formatDate(app.createdAt)}</div>
                </div>
              </div>
              <StatusBadge status={app.status} />
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
              <div className="bg-slate-50 rounded-lg p-2.5">
                <div className="text-xs text-slate-400">Тип долга</div>
                <div className="font-medium text-slate-700 text-xs mt-0.5">{app.debtType}</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2.5">
                <div className="text-xs text-slate-400">Сумма</div>
                <div className="font-bold text-blue-600 text-sm mt-0.5">{formatMoney(app.debtAmount)}</div>
              </div>
            </div>

            {/* Expanded view */}
            {selectedApp?.id === app.id && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-4" onClick={e => e.stopPropagation()}>
                {/* Contacts */}
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Контакты</div>
                  {app.contactTg && (
                    <div className="flex items-center gap-2 text-sm">
                      <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-blue-600">{app.contactTg}</span>
                    </div>
                  )}
                  {app.contactEmail && (
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span>{app.contactEmail}</span>
                    </div>
                  )}
                  {app.contactPhone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{app.contactPhone}</span>
                    </div>
                  )}
                  {app.bank && (
                    <div className="flex items-center gap-2 text-sm">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>{app.bank}</span>
                    </div>
                  )}
                </div>

                {/* Story */}
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">История</div>
                  <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg">{app.story}</p>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Изменить статус</div>
                  <div className="flex flex-wrap gap-2">
                    {app.status !== 'REVIEW' && (
                      <button onClick={() => handleStatus(app.id, 'REVIEW')} className="px-3 py-1.5 text-xs font-semibold bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-colors">
                        На проверку
                      </button>
                    )}
                    {app.status !== 'APPROVED' && (
                      <button onClick={() => handleStatus(app.id, 'APPROVED')} className="px-3 py-1.5 text-xs font-semibold bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                        Одобрить
                      </button>
                    )}
                    {app.status !== 'REJECTED' && (
                      <button onClick={() => handleStatus(app.id, 'REJECTED')} className="px-3 py-1.5 text-xs font-semibold bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                        Отклонить
                      </button>
                    )}
                  </div>

                  {app.status === 'APPROVED' && (
                    <div className="mt-3">
                      {storyCreated ? (
                        <a href={`/story/${storyCreated}`} target="_blank" className="text-sm text-blue-600 underline">
                          ✅ Сбор создан → /story/{storyCreated}
                        </a>
                      ) : (
                        <button
                          onClick={() => setShowCreateStory(true)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          Создать сбор
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Create Story Modal */}
      {showCreateStory && selectedApp && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h3 className="font-bold text-slate-800">Создать сбор для {selectedApp.name}</h3>
              <button onClick={() => setShowCreateStory(false)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Реквизиты карты <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={storyForm.cardDetails}
                  onChange={e => setStoryForm(p => ({ ...p, cardDetails: e.target.value }))}
                  placeholder="4276 **** **** 1234 (Сбербанк)"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">СБП (необязательно)</label>
                <input
                  type="text"
                  value={storyForm.sbpDetails}
                  onChange={e => setStoryForm(p => ({ ...p, sbpDetails: e.target.value }))}
                  placeholder="+7 900 000-00-00 (Сбербанк)"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">URL фото (необязательно)</label>
                <input
                  type="text"
                  value={storyForm.photoUrl}
                  onChange={e => setStoryForm(p => ({ ...p, photoUrl: e.target.value }))}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Описание для публикации</label>
                <textarea
                  value={storyForm.description}
                  onChange={e => setStoryForm(p => ({ ...p, description: e.target.value }))}
                  placeholder="Если пусто — используется история из заявки"
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div className="bg-blue-50 rounded-lg p-3 text-xs text-blue-700">
                <strong>Сумма:</strong> {formatMoney(selectedApp.debtAmount)} • <strong>Slug:</strong> {generateSlug(selectedApp.name)}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCreateStory(false)}
                  className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-200 transition-colors"
                >
                  Отмена
                </button>
                <button
                  onClick={handleCreateStory}
                  disabled={!storyForm.cardDetails}
                  className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
                >
                  Создать сбор
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: ApplicationStatus }) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color} flex-shrink-0`}>
      <Icon className="w-3 h-3" />
      {cfg.label}
    </span>
  );
}
