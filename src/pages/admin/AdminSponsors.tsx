import { useState, useEffect } from 'react';
import { getSponsors, saveSponsor, updateSponsor, deleteSponsor, generateId } from '../../lib/store';
import { Sponsor } from '../../types';
import { Plus, Trash2, Edit2, X, Save, ExternalLink, Star } from 'lucide-react';

export default function AdminSponsors() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', logoUrl: '', link: '', active: true });
  const [editForm, setEditForm] = useState({ name: '', logoUrl: '', link: '', active: true });

  useEffect(() => {
    setSponsors(getSponsors());
  }, []);

  const reload = () => setSponsors(getSponsors());

  const handleAdd = () => {
    if (!form.name || !form.link) return;
    saveSponsor({ id: generateId(), ...form });
    setForm({ name: '', logoUrl: '', link: '', active: true });
    setShowAdd(false);
    reload();
  };

  const handleStartEdit = (sponsor: Sponsor) => {
    setEditingId(sponsor.id);
    setEditForm({ name: sponsor.name, logoUrl: sponsor.logoUrl || '', link: sponsor.link, active: sponsor.active });
  };

  const handleSaveEdit = (id: string) => {
    updateSponsor(id, editForm);
    setEditingId(null);
    reload();
  };

  const handleDelete = (id: string) => {
    if (confirm('Удалить спонсора?')) {
      deleteSponsor(id);
      reload();
    }
  };

  const handleToggleActive = (id: string, active: boolean) => {
    updateSponsor(id, { active: !active });
    reload();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800">Спонсоры и партнёры</h2>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Добавить
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-6">
          <h3 className="font-semibold text-blue-800 mb-4">Новый партнёр</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Название *</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                placeholder="Название компании"
                className="w-full px-3 py-2 rounded-lg border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Ссылка *</label>
              <input
                type="url"
                value={form.link}
                onChange={e => setForm(p => ({ ...p, link: e.target.value }))}
                placeholder="https://example.com"
                className="w-full px-3 py-2 rounded-lg border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">URL логотипа</label>
              <input
                type="url"
                value={form.logoUrl}
                onChange={e => setForm(p => ({ ...p, logoUrl: e.target.value }))}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
            <div className="flex items-end gap-2">
              <button
                onClick={handleAdd}
                disabled={!form.name || !form.link}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
              >
                Добавить
              </button>
              <button
                onClick={() => setShowAdd(false)}
                className="px-4 py-2 bg-white text-slate-600 text-sm font-semibold rounded-xl hover:bg-slate-100 transition-colors border border-slate-200"
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      {sponsors.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <Star className="w-12 h-12 mx-auto mb-3 text-slate-200" />
          <p>Партнёров пока нет</p>
        </div>
      )}

      <div className="space-y-3">
        {sponsors.map(sponsor => (
          <div key={sponsor.id} className={`bg-white rounded-xl border p-4 ${sponsor.active ? 'border-slate-100' : 'border-slate-100 opacity-60'}`}>
            {editingId === sponsor.id ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={editForm.name}
                  onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))}
                  className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Название"
                />
                <input
                  type="url"
                  value={editForm.link}
                  onChange={e => setEditForm(p => ({ ...p, link: e.target.value }))}
                  className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ссылка"
                />
                <input
                  type="url"
                  value={editForm.logoUrl}
                  onChange={e => setEditForm(p => ({ ...p, logoUrl: e.target.value }))}
                  className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="URL логотипа"
                />
                <div className="flex items-center gap-2">
                  <button onClick={() => handleSaveEdit(sponsor.id)} className="px-3 py-2 bg-green-600 text-white text-xs font-semibold rounded-lg hover:bg-green-700 flex items-center gap-1">
                    <Save className="w-3.5 h-3.5" /> Сохранить
                  </button>
                  <button onClick={() => setEditingId(null)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {sponsor.logoUrl ? (
                    <img src={sponsor.logoUrl} alt={sponsor.name} className="w-10 h-10 object-contain rounded-lg bg-slate-50 p-1" />
                  ) : (
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Star className="w-5 h-5 text-blue-500" />
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-slate-800 text-sm">{sponsor.name}</div>
                    <a href={sponsor.link} target="_blank" className="text-xs text-blue-500 hover:underline flex items-center gap-0.5">
                      {sponsor.link} <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(sponsor.id, sponsor.active)}
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${sponsor.active ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                  >
                    {sponsor.active ? 'Активен' : 'Скрыт'}
                  </button>
                  <button onClick={() => handleStartEdit(sponsor)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(sponsor.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
