import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Clock, Train, Users, ShieldCheck, ArrowRight, AlertTriangle, CheckCircle2, ChevronRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import CountdownTimer from '../components/CountdownTimer';

export default function TatkalDashboard() {
  const navigate = useNavigate();
  const {
    selectedTrain,
    travelDate,
    travelClass,
    quota,
    passengers,
    selectedPassengerIds,
    readinessData
  } = useBooking();

  const selectedPassengers = passengers.filter(p => selectedPassengerIds.includes(p.id));

  const handleBookNow = () => {
    navigate('/booking-simulation');
  };

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-extrabold">
            <Zap className="w-3.5 h-3.5 animate-pulse" />
            <span>High-Speed Rush Mode Active</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl text-white mt-1">
            Tatkal Booking Preparation Command Center
          </h2>
          <p className="text-xs text-slate-300">
            One-screen preparation center for sub-30 second Tatkal execution.
          </p>
        </div>

        <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center space-x-3 text-xs">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <div>
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Readiness</span>
            <span className="font-extrabold text-white text-sm">{readinessData.score}/100</span>
          </div>
        </div>
      </div>

      {/* Real-time Countdown Clock Widget */}
      <CountdownTimer
        travelClass={travelClass}
        onSimulateNow={handleBookNow}
      />

      {/* Main Preparation Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Selected Train Card */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-heading font-bold text-lg text-white flex items-center space-x-2">
            <Train className="w-5 h-5 text-blue-400" />
            <span>Selected Train Target</span>
          </h3>

          {selectedTrain ? (
            <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    #{selectedTrain.number}
                  </span>
                  <h4 className="font-heading font-bold text-xl text-white mt-1">{selectedTrain.name}</h4>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block font-medium">Class & Quota</span>
                  <span className="font-bold text-emerald-400 text-sm">{travelClass} • Tatkal ({quota})</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-slate-900/80 p-4 rounded-xl text-center border border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Departure</span>
                  <span className="font-mono font-bold text-white text-sm">{selectedTrain.departure_time}</span>
                  <span className="text-[11px] text-slate-400 block truncate">{selectedTrain.source}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Duration</span>
                  <span className="font-mono font-bold text-indigo-400 text-xs">{selectedTrain.duration}</span>
                  <span className="text-[10px] text-slate-400 block">{travelDate}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Arrival</span>
                  <span className="font-mono font-bold text-white text-sm">{selectedTrain.arrival_time}</span>
                  <span className="text-[11px] text-slate-400 block truncate">{selectedTrain.destination}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-400">Tatkal Quota Seats: <strong className="text-white">{selectedTrain.tatkal_quota_seats} berths</strong></span>
                <span className="text-slate-400">AI Confirmation Odds: <strong className="text-emerald-400">{selectedTrain.confirmation_probability || 92}%</strong></span>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-8 rounded-2xl border border-slate-800 text-center space-y-3">
              <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">No primary train selected for Tatkal lock.</p>
              <button
                onClick={() => navigate('/trains')}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                Select Train Now
              </button>
            </div>
          )}
        </div>

        {/* Selected Passengers Summary */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-heading font-bold text-lg text-white flex items-center space-x-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <span>Auto-Filled Passengers ({selectedPassengers.length})</span>
          </h3>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
            {selectedPassengers.length > 0 ? (
              <div className="space-y-2">
                {selectedPassengers.map((p) => (
                  <div key={p.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-sm text-white block">{p.name}</span>
                      <span className="text-xs text-slate-400">{p.age} yrs • {p.gender} • {p.berth_preference} Berth</span>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 space-y-2">
                <p className="text-xs text-slate-400">No passengers selected for Tatkal auto-fill.</p>
                <button
                  onClick={() => navigate('/passengers')}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 text-xs font-semibold text-blue-400"
                >
                  Manage Passengers
                </button>
              </div>
            )}

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Estimated Fare (incl. TQ Surcharge):</span>
              <span className="font-mono font-bold text-white text-sm">
                ₹{((selectedTrain?.base_fare || 520) + 150) * Math.max(1, selectedPassengers.length)}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* High-Contrast Mobile-Friendly 1-Click BOOK NOW Action Trigger */}
      <div className="glass-card-accent p-6 rounded-3xl border border-amber-500/40 text-center space-y-4">
        
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-extrabold">
          <CheckCircle2 className="w-4 h-4" />
          <span>All Tatkal Preparation Checkpoints Verified</span>
        </div>

        <h3 className="font-heading font-extrabold text-2xl text-white">
          Ready for 1-Click Instant Seat Lock?
        </h3>

        <button
          onClick={handleBookNow}
          className="w-full max-w-xl mx-auto py-5 px-8 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-heading font-extrabold text-xl shadow-2xl shadow-orange-500/40 flex items-center justify-center space-x-3 transition-all hover:scale-105 active:scale-95"
        >
          <Zap className="w-6 h-6 fill-slate-950 animate-bounce" />
          <span>BOOK TATKAL TICKET NOW</span>
          <ArrowRight className="w-6 h-6" />
        </button>

        <p className="text-[11px] text-slate-400">
          Simulates immediate seat allocation, PNR generation, and SQLite database booking record persistence.
        </p>

      </div>

    </div>
  );
}
