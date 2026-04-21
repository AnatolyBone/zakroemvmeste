import { getProgressPercent } from '../lib/utils';

interface ProgressBarProps {
  collected: number;
  total: number;
  showLabels?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function ProgressBar({ collected, total, showLabels = true, size = 'md' }: ProgressBarProps) {
  const percent = getProgressPercent(collected, total);
  
  const heights = { sm: 'h-2', md: 'h-3', lg: 'h-4' };

  return (
    <div className="w-full">
      {showLabels && (
        <div className="flex justify-between items-center mb-2 text-sm">
          <span className="font-semibold text-blue-600">{percent}% собрано</span>
          <span className="text-slate-500">{new Intl.NumberFormat('ru-RU').format(total)} ₽ цель</span>
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className={`${heights[size]} bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${percent}%` }}
        />
      </div>
      {showLabels && (
        <div className="flex justify-between items-center mt-1.5 text-xs text-slate-500">
          <span>Собрано: <strong className="text-slate-700">{new Intl.NumberFormat('ru-RU').format(collected)} ₽</strong></span>
          <span>Осталось: <strong className="text-slate-700">{new Intl.NumberFormat('ru-RU').format(Math.max(0, total - collected))} ₽</strong></span>
        </div>
      )}
    </div>
  );
}
