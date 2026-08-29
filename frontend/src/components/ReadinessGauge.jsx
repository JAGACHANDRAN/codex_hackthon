import React from 'react';
import { ShieldCheck, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ReadinessGauge({ scoreData }) {
  const score = scoreData?.score || 85;
  const level = scoreData?.level || 'High Readiness';
  const breakdown = scoreData?.breakdown || {};
  const missing = scoreData?.missing_items || [];
  const recommendations = scoreData?.recommendations || [];

  const colorClass = score >= 90 ? 'from-emerald-500 to-teal-400 text-emerald-400' :
                     score >= 70 ? 'from-amber-400 to-orange-500 text-amber-400' :
                     'from-rose-500 to-red-500 text-rose-400';

  const strokeColor = score >= 90 ? '#10b981' : score >= 70 ? '#f59e0b' : '#ef4444';

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-6">
      
      {/* Header & Gauge */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* SVG Circular Gauge */}
        <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background track */}
            <circle
              cx="50"
              cy="50"
              r="40"
              className="stroke-slate-800"
              strokeWidth="8"
              fill="transparent"
            />
            {/* Progress Arc */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke={strokeColor}
              strokeWidth="8"
              strokeDasharray={251.2}
              strokeDashoffset={251.2 - (251.2 * score) / 100}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className={`font-heading font-extrabold text-3xl ${colorClass.split(' ')[2]}`}>
              {score}
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">/ 100</span>
          </div>
        </div>

        {/* Readiness Info */}
        <div className="flex-1 space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800">
            <ShieldCheck className={`w-4 h-4 ${colorClass.split(' ')[2]}`} />
            <span className={`font-bold text-xs ${colorClass.split(' ')[2]}`}>{level}</span>
          </div>

          <h3 className="font-heading font-bold text-xl text-white">
            Tatkal Rush Speed Readiness
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {score >= 90 
              ? 'Your Tatkal preparation is fully optimized for 1-click execution when the clock strikes 10:00 AM / 11:00 AM.'
              : 'Complete the missing items below to boost your booking speed and maximize Tatkal confirmation chances.'}
          </p>
        </div>

      </div>

      {/* Breakdown Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4 border-t border-slate-800/80">
        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[11px] text-slate-400 font-medium block">Passengers</span>
          <span className="font-mono font-bold text-sm text-slate-200">{breakdown.passenger_info || 0}/25</span>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[11px] text-slate-400 font-medium block">Train Target</span>
          <span className="font-mono font-bold text-sm text-slate-200">{breakdown.train_selected || 0}/20</span>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[11px] text-slate-400 font-medium block">Journey Date</span>
          <span className="font-mono font-bold text-sm text-slate-200">{breakdown.journey_details || 0}/20</span>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[11px] text-slate-400 font-medium block">ID Verified</span>
          <span className="font-mono font-bold text-sm text-slate-200">{breakdown.id_verification || 0}/15</span>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center col-span-2 sm:col-span-1">
          <span className="text-[11px] text-slate-400 font-medium block">Quick Pay</span>
          <span className="font-mono font-bold text-sm text-slate-200">{breakdown.payment_setup || 0}/20</span>
        </div>
      </div>

      {/* Missing Items Checklist */}
      {missing.length > 0 && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
            <AlertCircle className="w-4 h-4" />
            <span>Missing Optimization Items ({missing.length})</span>
          </div>
          <ul className="space-y-1 text-xs text-amber-200/90 pl-6 list-disc">
            {missing.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}
