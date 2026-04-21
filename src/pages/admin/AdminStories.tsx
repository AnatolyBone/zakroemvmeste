import { useState, useEffect } from 'react';
import { getStories, updateStory, addStoryUpdate } from '../../lib/store';
import { Story } from '../../types';
import { formatMoney, formatDate } from '../../lib/utils';
import ProgressBar from '../../components/ProgressBar';
import { Edit2, Plus, CheckCircle2, ExternalLink, Save, X } from 'lucide-react';

export default function AdminStories() {
  const [stories, setStories] = useState<Story[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [collectedValue, setCollectedValue] = useState('');
  const [updateText, setUpdateText] = useState('');
  const [addingUpdate, setAddingUpdate] = useState<string | null>(null);

  useEffect(() => {
    reload();
  }, []);

  const reload = () => {
    setStories(getStories().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const handleSaveCollected = (story: Story) => {
    const val = parseInt(collectedValue);
    if (!isNaN(val) && val >= 0) {
      updateStory(story.id, { collected: val });
      reload();
    }
    setEditingId(null);
  };

  const handleFinish = (id: string) => {
    if (confirm('Завершить сбор? Это действие нельзя отменить.')) {
      updateStory(id, { status: 'FINISHED' });
      reload();
    }
  };

  const handleAddUpdate = (storyId: string) => {
    if (updateText.trim()) {
      addStoryUpdate(storyId, updateText.trim());
      setUpdateText('');
      setAddingUpdate(null);
      reload();
    }
  };

  const active = stories.filter(s => s.status === 'ACTIVE');
  const finished = stories.filter(s => s.status === 'FINISHED');

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800">Сборы</h2>
        <div className="text-sm text-slate-500">{active.length} активных · {finished.length} завершённых</div>
      </div>

      {stories.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <p>Сборов пока нет. Одобрите заявку и создайте сбор.</p>
        </div>
      )}

      {/* Active stories */}
      {active.map(story => (
        <StoryCard
          key={story.id}
          story={story}
          editingId={editingId}
          collectedValue={collectedValue}
          addingUpdate={addingUpdate}
          updateText={updateText}
          onStartEdit={() => { setEditingId(story.id); setCollectedValue(String(story.collected)); }}
          onSaveCollected={() => handleSaveCollected(story)}
          onCancelEdit={() => setEditingId(null)}
          onCollectedChange={setCollectedValue}
          onFinish={() => handleFinish(story.id)}
          onStartUpdate={() => setAddingUpdate(story.id)}
          onCancelUpdate={() => { setAddingUpdate(null); setUpdateText(''); }}
          onUpdateTextChange={setUpdateText}
          onSaveUpdate={() => handleAddUpdate(story.id)}
        />
      ))}

      {/* Finished stories */}
      {finished.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Завершённые</h3>
          <div className="space-y-4">
            {finished.map(story => (
              <div key={story.id} className="bg-white rounded-xl border border-slate-100 p-5 opacity-75">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div>
                    <h3 className="font-semibold text-slate-800">{story.name}</h3>
                    <div className="text-xs text-slate-400">{story.city} · {formatDate(story.createdAt)}</div>
                  </div>
                  <span className="text-xs font-bold text-green-600 bg-green-100 px-2.5 py-1 rounded-full">Завершён</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-slate-600">Собрано: <strong className="text-green-700">{formatMoney(story.collected)}</strong></span>
                  <span className="text-slate-600">Цель: <strong>{formatMoney(story.totalAmount)}</strong></span>
                  <a href={`/story/${story.slug}`} target="_blank" className="ml-auto text-blue-500 hover:text-blue-700 flex items-center gap-1 text-xs">
                    Страница <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface StoryCardProps {
  story: Story;
  editingId: string | null;
  collectedValue: string;
  addingUpdate: string | null;
  updateText: string;
  onStartEdit: () => void;
  onSaveCollected: () => void;
  onCancelEdit: () => void;
  onCollectedChange: (v: string) => void;
  onFinish: () => void;
  onStartUpdate: () => void;
  onCancelUpdate: () => void;
  onUpdateTextChange: (v: string) => void;
  onSaveUpdate: () => void;
}

function StoryCard({
  story, editingId, collectedValue, addingUpdate, updateText,
  onStartEdit, onSaveCollected, onCancelEdit, onCollectedChange,
  onFinish, onStartUpdate, onCancelUpdate, onUpdateTextChange, onSaveUpdate,
}: StoryCardProps) {
  const isEditing = editingId === story.id;
  const isAddingUpdate = addingUpdate === story.id;

  return (
    <div className="bg-white rounded-2xl border-2 border-blue-100 p-6 mb-4 shadow-sm">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold text-green-600 uppercase tracking-wide">Активный сбор</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800">{story.name}</h3>
          <div className="text-sm text-slate-500">{story.city} · Создан {formatDate(story.createdAt)}</div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={`/story/${story.slug}`}
            target="_blank"
            className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <ProgressBar collected={story.collected} total={story.totalAmount} />

      {/* Edit collected */}
      <div className="mt-4 p-4 bg-slate-50 rounded-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-500 font-medium mb-0.5">Собрано</div>
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={collectedValue}
                  onChange={e => onCollectedChange(e.target.value)}
                  className="w-32 px-3 py-1.5 rounded-lg border border-blue-300 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
                <span className="text-slate-500 text-sm">₽</span>
              </div>
            ) : (
              <div className="text-lg font-bold text-slate-800">{formatMoney(story.collected)}</div>
            )}
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button onClick={onSaveCollected} className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white text-xs font-semibold rounded-lg hover:bg-green-700 transition-colors">
                  <Save className="w-3.5 h-3.5" /> Сохранить
                </button>
                <button onClick={onCancelEdit} className="p-1.5 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors">
                  <X className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <button onClick={onStartEdit} className="flex items-center gap-1 px-3 py-1.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-lg hover:bg-blue-200 transition-colors">
                <Edit2 className="w-3.5 h-3.5" /> Изменить
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Updates */}
      <div className="mt-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-semibold text-slate-700">Обновления ({story.updates?.length || 0})</div>
          {!isAddingUpdate && (
            <button onClick={onStartUpdate} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium">
              <Plus className="w-3.5 h-3.5" /> Добавить
            </button>
          )}
        </div>

        {isAddingUpdate && (
          <div className="bg-blue-50 rounded-xl p-4 mb-3">
            <textarea
              value={updateText}
              onChange={e => onUpdateTextChange(e.target.value)}
              placeholder="Текст обновления для читателей..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white mb-3"
              autoFocus
            />
            <div className="flex gap-2">
              <button onClick={onSaveUpdate} disabled={!updateText.trim()} className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors">
                Опубликовать
              </button>
              <button onClick={onCancelUpdate} className="px-4 py-2 bg-white text-slate-600 text-xs font-semibold rounded-lg hover:bg-slate-100 transition-colors border border-slate-200">
                Отмена
              </button>
            </div>
          </div>
        )}

        {story.updates && story.updates.length > 0 && (
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {[...story.updates].reverse().map(upd => (
              <div key={upd.id} className="text-xs text-slate-600 bg-slate-50 rounded-lg p-3">
                <div className="text-slate-400 mb-1">{formatDate(upd.createdAt)}</div>
                {upd.content}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Finish button */}
      <div className="mt-4 pt-4 border-t border-slate-100">
        <button
          onClick={onFinish}
          className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors"
        >
          <CheckCircle2 className="w-4 h-4" />
          Завершить сбор
        </button>
      </div>
    </div>
  );
}
