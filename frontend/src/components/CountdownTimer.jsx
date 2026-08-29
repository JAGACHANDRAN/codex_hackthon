import React, { useState, useEffect } from 'react';
import { Clock, Zap, Play, CheckCircle2 } from 'lucide-react';

export default function CountdownTimer({ travelClass = '3A', onSimulateNow }) {
  const isAC = travelClass !== 'SL';
  const targetHour = isAC ? 10 : 11;
  const quotaName = isAC ? 'AC Tatkal (10:00 AM)' : 'Non-AC Tatkal (11:00 AM)';

  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isLiveWindow, setIsLiveWindow] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const target = new Date();
      target.setHours(targetHour, 0, 0, 0);

      if (now > target) {
        // If passed today, target tomorrow
        target.setDate(target.getDate() + 1);
      }

      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        setIsLiveWindow(true);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      } else {
        setIsLiveWindow(false);
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ hours, minutes, seconds });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetHour]);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="glass-card-accent rounded-2xl p-6 border border-amber-500/30 space-y-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Zap className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                {quotaName}
              </span>
              <span className="text-xs text-slate-400">Official Opening Window</span>
            </div>
            <h3 className="font-heading font-bold text-xl text-white mt-0.5">
              Tatkal Countdown Timer
            </h3>
          </div>
        </div>

        {/* Live Simulation Button for Demo */}
        <button
          onClick={onSimulateNow}
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-all hover:scale-105"
        >
          <Play className="w-4 h-4 fill-slate-950" />
          <span>Simulate 10:00 AM Rush Mode</span>
        </button>

      </div>

      {/* Timer Digits Display */}
      <div className="grid grid-cols-3 gap-3 max-w-md mx-auto py-2">
        <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-center">
          <span className="font-mono font-extrabold text-3xl sm:text-4xl text-amber-400">
            {pad(timeLeft.hours)}
          </span>
          <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Hours</span>
        </div>
        <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-center">
          <span className="font-mono font-extrabold text-3xl sm:text-4xl text-amber-400">
            {pad(timeLeft.minutes)}
          </span>
          <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Minutes</span>
        </div>
        <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-center">
          <span className="font-mono font-extrabold text-3xl sm:text-4xl text-amber-400">
            {pad(timeLeft.seconds)}
          </span>
          <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Seconds</span>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400 font-medium">
        💡 Pre-fill passenger profiles now. When the timer hits 00:00:00, click <strong>"Book Now"</strong> for instant seat lock.
      </p>

    </div>
  );
}
