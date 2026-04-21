import { useState, useEffect } from 'react';
import { getTimeRemaining } from '../lib/utils';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  createdAt: string;
  durationDays?: number;
}

export default function CountdownTimer({ createdAt, durationDays = 30 }: CountdownTimerProps) {
  const [time, setTime] = useState(getTimeRemaining(createdAt, durationDays));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining(createdAt, durationDays));
    }, 1000);
    return () => clearInterval(interval);
  }, [createdAt, durationDays]);

  if (time.expired) {
    return (
      <div className="flex items-center gap-2 text-slate-500 text-sm">
        <Clock className="w-4 h-4" />
        <span>Сбор завершён</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium uppercase tracking-wide">
        <Clock className="w-3.5 h-3.5" />
        До конца сбора
      </div>
      <div className="flex items-center gap-1">
        <TimeUnit value={time.days} label="дн" />
        <span className="text-slate-400 font-bold text-lg pb-4">:</span>
        <TimeUnit value={time.hours} label="ч" />
        <span className="text-slate-400 font-bold text-lg pb-4">:</span>
        <TimeUnit value={time.minutes} label="мин" />
        <span className="text-slate-400 font-bold text-lg pb-4">:</span>
        <TimeUnit value={time.seconds} label="сек" />
      </div>
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="bg-blue-600 text-white font-bold text-lg w-12 h-10 rounded flex items-center justify-center tabular-nums">
        {pad(value)}
      </div>
      <span className="text-xs text-slate-500 mt-0.5">{label}</span>
    </div>
  );
}
