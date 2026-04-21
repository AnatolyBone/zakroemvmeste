import { useState, useEffect } from 'react';
import { getApplications, getStories, getSponsors, adminLogout } from '../../lib/store';
import { formatMoney } from '../../lib/utils';
import { FileText, BookOpen, Star, LogOut, BarChart2, TrendingUp, CheckCircle2, Clock, AlertCircle, Shield } from 'lucide-react';
import AdminApplications from './AdminApplications';
import AdminStories from './AdminStories';
import AdminSponsors from './AdminSponsors';

type Tab = 'dashboard' | 'applications' | 'stories' | 'sponsors';

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [stats, setStats] = useState({
    totalApps: 0,
    newApps: 0,
    reviewApps: 0,
    approvedApps: 0,
    activeStories: 0,
    finishedStories: 0,
    totalCollected: 0,
    activeSponsors: 0,
  });

  useEffect(() => {
    const apps = getApplications();
    const stories = getStories();
    const sponsors = getSponsors();
    
    setStats({
      totalApps: apps.length,
      newApps: apps.filter(a => a.status === 'NEW').length,
      reviewApps: apps.filter(a => a.status === 'REVIEW').length,
      approvedApps: apps.filter(a => a.status === 'APPROVED').length,
      activeStories: stories.filter(s => s.status === 'ACTIVE').length,
      finishedStories: stories.filter(s => s.status === 'FINISHED').length,
      totalCollected: stories.reduce((sum, s) => sum + s.collected, 0),
      activeSponsors: sponsors.filter(s => s.active).length,
    });
  }, [activeTab]);

  const handleLogout = () => {
    adminLogout();
    onLogout();
  };

  const tabs: { id: Tab; label: string; icon: React.ComponentType<any>; badge?: number }[] = [
    { id: 'dashboard', label: 'Обзор', icon: BarChart2 },
    { id: 'applications', label: 'Заявки', icon: FileText, badge: stats.newApps || undefined },
    { id: 'stories', label: 'Сборы', icon: BookOpen },
    { id: 'sponsors', label: 'Партнёры', icon: Star },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-slate-800 text-sm">Admin Panel</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-500 text-sm">ДолгПомощь</span>
            </div>
            <div className="flex items-center gap-3">
              <a href="/" target="_blank" className="text-xs text-slate-500 hover:text-blue-600 transition-colors">Сайт →</a>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50"
              >
                <LogOut className="w-3.5 h-3.5" />
                Выйти
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Tab navigation */}
        <div className="flex gap-1 bg-white rounded-xl border border-slate-100 p-1 mb-6 shadow-sm w-fit">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className={`absolute -top-1.5 -right-1.5 w-4 h-4 text-xs font-bold rounded-full flex items-center justify-center ${
                  activeTab === tab.id ? 'bg-white text-blue-600' : 'bg-red-500 text-white'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Dashboard Overview */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800">Обзор платформы</h2>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                icon={FileText}
                label="Всего заявок"
                value={stats.totalApps}
                color="blue"
              />
              <StatCard
                icon={AlertCircle}
                label="Новых заявок"
                value={stats.newApps}
                color="amber"
              />
              <StatCard
                icon={CheckCircle2}
                label="Закрытых долгов"
                value={stats.finishedStories}
                color="green"
              />
              <StatCard
                icon={TrendingUp}
                label="Собрано всего"
                value={formatMoney(stats.totalCollected)}
                color="purple"
                isText
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
                <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-500" />
                  Заявки по статусам
                </h3>
                <div className="space-y-2">
                  <StatusRow label="Новые" count={stats.newApps} color="bg-blue-500" />
                  <StatusRow label="На проверке" count={stats.reviewApps} color="bg-amber-500" />
                  <StatusRow label="Одобрены" count={stats.approvedApps} color="bg-green-500" />
                  <StatusRow label="Всего" count={stats.totalApps} color="bg-slate-400" />
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
                <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-green-500" />
                  Сборы
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Активных</span>
                    <span className="font-bold text-green-600">{stats.activeStories}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Завершённых</span>
                    <span className="font-bold text-slate-800">{stats.finishedStories}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
                <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500" />
                  Партнёры
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Активных партнёров</span>
                  <span className="font-bold text-slate-800">{stats.activeSponsors}</span>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <h4 className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Требует внимания
              </h4>
              <ul className="text-sm text-amber-700 space-y-1">
                {stats.newApps > 0 && <li>• {stats.newApps} новых заявок ожидают рассмотрения</li>}
                {stats.activeStories === 0 && stats.approvedApps > 0 && <li>• Есть одобренные заявки без активного сбора</li>}
                {stats.newApps === 0 && stats.activeStories > 0 && <li>✅ Всё в порядке! Активный сбор идёт.</li>}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'applications' && <AdminApplications />}
        {activeTab === 'stories' && <AdminStories />}
        {activeTab === 'sponsors' && <AdminSponsors />}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, isText }: {
  icon: React.ComponentType<any>;
  label: string;
  value: number | string;
  color: string;
  isText?: boolean;
}) {
  const colors = {
    blue: 'bg-blue-100 text-blue-600',
    amber: 'bg-amber-100 text-amber-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${colors[color as keyof typeof colors]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className={`font-bold mb-1 ${isText ? 'text-lg' : 'text-2xl'} text-slate-800`}>{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

function StatusRow({ label, count, color }: { label: string; count: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
      <span className="text-sm text-slate-600 flex-1">{label}</span>
      <span className="font-semibold text-slate-800">{count}</span>
    </div>
  );
}
