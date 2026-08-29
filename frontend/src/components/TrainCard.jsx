import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Train, Clock, ArrowRight, Star, ShieldCheck, Sparkles, AlertCircle, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export default function TrainCard({ train }) {
  const navigate = useNavigate();
  const { setSelectedTrain, travelClass, setTravelClass } = useBooking();
  const [showPredictionDetails, setShowPredictionDetails] = useState(false);

  const availability = typeof train.availability_status === 'string'
    ? JSON.parse(train.availability_status)
    : train.availability_status;

  const currentStatus = availability[travelClass] || 'AVAILABLE 24';

  const isAvailable = currentStatus.includes('AVAILABLE');
  const isWL = currentStatus.includes('WL');

  // AI Badge style mapping
  const badgeColors = {
    'Best Choice': 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald-500/20',
    'Fastest': 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/20',
    'Highest Tatkal Seats': 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-amber-500/20',
    'Budget Choice': 'bg-gradient-to-r from-slate-700 to-slate-800 text-slate-200 border border-slate-600',
  };

  const handleSelectTrain = () => {
    setSelectedTrain(train);
    navigate('/tatkal-dashboard');
  };

  const probability = train.confirmation_probability || 85;
  const probColor = probability >= 75 ? 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' :
                    probability >= 50 ? 'text-amber-400 border-amber-500/40 bg-amber-500/10' :
                    'text-rose-400 border-rose-500/40 bg-rose-500/10';

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-6 border border-slate-800 transition-all duration-300 relative overflow-hidden group">
      
      {/* AI Recommendation Badge if present */}
      {train.recommendation_badge && (
        <div className={`absolute top-0 right-0 px-4 py-1 rounded-bl-xl text-xs font-bold shadow-md flex items-center space-x-1.5 ${badgeColors[train.recommendation_badge] || 'bg-blue-600 text-white'}`}>
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>{train.recommendation_badge}</span>
        </div>
      )}

      {/* Train Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pr-28">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Train className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-extrabold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                #{train.number}
              </span>
              <h3 className="font-heading font-bold text-lg text-white group-hover:text-blue-300 transition-colors">
                {train.name}
              </h3>
            </div>
            <div className="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
              <span className="flex items-center text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                {train.rating || 4.5}
              </span>
              <span>•</span>
              <span>Punctuality: {train.punctuality_score}%</span>
              <span>•</span>
              <span>Distance: {train.distance_km} km</span>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Row */}
      <div className="my-6 grid grid-cols-12 items-center bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 gap-2">
        <div className="col-span-4 sm:col-span-3">
          <span className="text-2xl font-bold text-white font-mono">{train.departure_time}</span>
          <p className="text-xs text-slate-400 font-medium truncate">{train.source} ({train.source_code})</p>
        </div>

        <div className="col-span-4 sm:col-span-6 flex flex-col items-center justify-center">
          <span className="text-xs text-slate-400 font-medium flex items-center mb-1">
            <Clock className="w-3.5 h-3.5 mr-1 text-slate-500" />
            {train.duration}
          </span>
          <div className="w-full flex items-center justify-center space-x-2">
            <div className="h-0.5 w-full bg-gradient-to-r from-blue-500/80 via-indigo-500/80 to-purple-500/80 rounded-full" />
            <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0" />
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold mt-1">Tatkal Quota: {train.tatkal_quota_seats} Seats</span>
        </div>

        <div className="col-span-4 sm:col-span-3 text-right">
          <span className="text-2xl font-bold text-white font-mono">{train.arrival_time}</span>
          <p className="text-xs text-slate-400 font-medium truncate">{train.destination} ({train.destination_code})</p>
        </div>
      </div>

      {/* Class Selector & Availability Status Badges */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Class & Availability</span>
          <span className="text-xs text-slate-400 font-medium">Base Fare from ₹{train.base_fare}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {['1A', '2A', '3A', 'SL'].map((cls) => {
            const status = availability[cls] || 'AVAILABLE 20';
            const isSel = travelClass === cls;
            const clsAvail = status.includes('AVAILABLE');
            
            return (
              <button
                key={cls}
                onClick={() => setTravelClass(cls)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  isSel 
                    ? 'bg-blue-600/20 border-blue-500 text-white shadow-md shadow-blue-500/10 ring-1 ring-blue-500/40' 
                    : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs">{cls}</span>
                  {clsAvail ? (
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                      Available
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">
                      WL
                    </span>
                  )}
                </div>
                <p className="text-xs font-mono font-medium mt-1 text-slate-200 truncate">
                  {status}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* AI Waitlist Prediction Section */}
      <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className={`px-3 py-1.5 rounded-xl border font-bold text-xs flex items-center space-x-1.5 ${probColor}`}>
            <ShieldCheck className="w-4 h-4" />
            <span>AI Confirmation Chance: {probability}%</span>
          </div>

          <button
            onClick={() => setShowPredictionDetails(!showPredictionDetails)}
            className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center space-x-1"
          >
            <span>Why this score?</span>
            {showPredictionDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        <button
          onClick={handleSelectTrain}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-2 transition-all hover:scale-105 active:scale-95"
        >
          <span>Select for Tatkal Prep</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Prediction Details Drawer */}
      {showPredictionDetails && (
        <div className="mt-4 p-4 rounded-xl bg-slate-900/90 border border-blue-500/20 text-xs space-y-2 animate-fadeIn">
          <div className="flex items-center space-x-2 text-blue-400 font-bold">
            <Sparkles className="w-4 h-4" />
            <span>AI Waitlist Demand Rationale</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            {train.prediction_explanation || `Based on historical simulated cancellation trends for ${train.name} (${travelClass}), WL cancellations spike 12-24 hours prior to chart preparation.`}
          </p>
          <div className="text-[11px] text-slate-400 italic pt-1">
            * Note: Simulated AI probability. Not official IRCTC guarantee.
          </div>
        </div>
      )}

    </div>
  );
}
