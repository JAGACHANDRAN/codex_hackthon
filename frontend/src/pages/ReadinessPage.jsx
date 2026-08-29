import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, AlertCircle, ArrowRight, Zap, CreditCard, IdCard, Users, Train } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import ReadinessGauge from '../components/ReadinessGauge';

export default function ReadinessPage() {
  const navigate = useNavigate();
  const {
    readinessData,
    selectedTrain,
    selectedPassengerIds,
    idProofUploaded, setIdProofUploaded,
    paymentMethodSaved, setPaymentMethodSaved
  } = useBooking();

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>AI Speed Optimization Engine</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl text-white mt-1">
            Tatkal Readiness Score Analysis
          </h2>
          <p className="text-xs text-slate-400">
            Real-time evaluation of factors required for sub-30 second Tatkal booking.
          </p>
        </div>

        <button
          onClick={() => navigate('/tatkal-dashboard')}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center space-x-2 transition-all hover:scale-105"
        >
          <Zap className="w-4 h-4 fill-slate-950" />
          <span>Launch Tatkal Rush Mode</span>
        </button>
      </div>

      {/* Main Circular Gauge Card */}
      <ReadinessGauge scoreData={readinessData} />

      {/* Interactive Optimization Checklist Cards */}
      <div className="space-y-4">
        <h3 className="font-heading font-bold text-lg text-white">Interactive Readiness Checklist</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Item 1: Passengers */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-start justify-between gap-4">
            <div className="flex items-start space-x-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${selectedPassengerIds.length > 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-white">Passenger Details Added</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selectedPassengerIds.length > 0
                    ? `✓ ${selectedPassengerIds.length} passenger(s) auto-filled (+25 pts)`
                    : 'No passengers selected for auto-fill'}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/passengers')}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 underline shrink-0"
            >
              {selectedPassengerIds.length > 0 ? 'Edit Selection' : '+ Select Passenger'}
            </button>
          </div>

          {/* Item 2: Train Selected */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-start justify-between gap-4">
            <div className="flex items-start space-x-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${selectedTrain ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                <Train className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-white">Target Train Selected</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selectedTrain
                    ? `✓ ${selectedTrain.name} (#${selectedTrain.number}) (+20 pts)`
                    : 'No train currently selected'}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/trains')}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 underline shrink-0"
            >
              {selectedTrain ? 'Change Train' : 'Select Train'}
            </button>
          </div>

          {/* Item 3: Mock ID Proof */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-start justify-between gap-4">
            <div className="flex items-start space-x-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${idProofUploaded ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                <IdCard className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-white">Mock Govt ID Verification</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {idProofUploaded ? '✓ Aadhaar/PAN mock verified (+15 pts)' : 'Mock ID proof unverified'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIdProofUploaded(!idProofUploaded)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 shrink-0"
            >
              {idProofUploaded ? '✓ Verified' : 'Verify ID'}
            </button>
          </div>

          {/* Item 4: Mock Payment Method */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-start justify-between gap-4">
            <div className="flex items-start space-x-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${paymentMethodSaved ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-white">Quick Auto-Pay Method</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {paymentMethodSaved ? '✓ Default UPI QuickPay saved (+20 pts)' : 'Payment method not saved'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setPaymentMethodSaved(!paymentMethodSaved)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 shrink-0"
            >
              {paymentMethodSaved ? '✓ Saved' : 'Save UPI'}
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
