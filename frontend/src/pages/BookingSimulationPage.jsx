import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, CheckCircle2, RefreshCw, Sparkles, Train, ShieldCheck } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { bookTicket } from '../services/api';

export default function BookingSimulationPage() {
  const navigate = useNavigate();
  const {
    selectedTrain,
    travelDate,
    travelClass,
    quota,
    selectedPassengerIds,
    setLastBooking
  } = useBooking();

  const [step, setStep] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const executeBookingPipeline = async () => {
      try {
        // Step 1: Preparing simulated Tatkal request
        await new Promise(resolve => setTimeout(resolve, 800));
        if (isMounted) setStep(2);

        // Step 2: Auto-filling Profiles
        await new Promise(resolve => setTimeout(resolve, 900));
        if (isMounted) setStep(3);

        // Step 3: Allocating Seats & Calling Backend API
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const payload = {
          train_number: selectedTrain?.number || '12635',
          travel_date: travelDate,
          travel_class: travelClass,
          quota: quota,
          passenger_ids: selectedPassengerIds.length > 0 ? selectedPassengerIds : [1],
          payment_method: 'UPI Quick Pay'
        };

        const bookingResult = await bookTicket(payload);

        if (isMounted) {
          setStep(4);
          setLastBooking(bookingResult);
          
          // Wait briefly then navigate to Digital Ticket Screen
          setTimeout(() => {
            navigate(`/ticket/${bookingResult.pnr}`);
          }, 1200);
        }

      } catch (err) {
        console.error("Booking simulation error:", err);
        if (isMounted) setError("Simulation connection issue. Redirecting to ticket fallback...");
        setTimeout(() => {
          navigate('/history');
        }, 2000);
      }
    };

    executeBookingPipeline();

    return () => {
      isMounted = false;
    };
  }, []);

  const stepsList = [
    { num: 1, label: 'Preparing simulated Tatkal request', icon: Zap },
    { num: 2, label: 'Loading saved passenger profile (mock)', icon: ShieldCheck },
    { num: 3, label: 'Executing Seat Allocation & Coach Assignment Algorithm', icon: Train },
    { num: 4, label: 'Generating 10-Digit PNR & Digital Ticket Record', icon: CheckCircle2 }
  ];

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4">
      <div className="glass-panel w-full max-w-xl p-8 rounded-3xl border border-amber-500/30 shadow-2xl text-center space-y-8 animate-fadeIn">
        
        {/* Animated Speed Header */}
        <div className="space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center mx-auto shadow-xl shadow-amber-500/30 text-slate-950">
            <Zap className="w-8 h-8 fill-slate-950 animate-bounce" />
          </div>
          <h2 className="font-heading font-extrabold text-3xl text-white">
            High-Speed Booking Engine
          </h2>
          <p className="text-xs text-slate-300">
            Demo-only seat allocation for {selectedTrain?.name || 'Express Train'}. RailSathi AI never connects to IRCTC, payments, OTPs, or government IDs.
          </p>
        </div>

        {/* Pipeline Stepper */}
        <div className="space-y-3 text-left max-w-md mx-auto">
          {stepsList.map((st) => {
            const isCompleted = step > st.num;
            const isCurrent = step === st.num;
            const Icon = st.icon;

            return (
              <div
                key={st.num}
                className={`p-4 rounded-2xl border transition-all flex items-center space-x-3.5 ${
                  isCompleted
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                    : isCurrent
                    ? 'bg-blue-600/20 border-blue-500 text-white shadow-md shadow-blue-500/20 scale-[1.02]'
                    : 'bg-slate-900/40 border-slate-800 text-slate-500'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs ${
                  isCompleted ? 'bg-emerald-500 text-slate-950' : isCurrent ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : isCurrent ? <RefreshCw className="w-4 h-4 animate-spin" /> : st.num}
                </div>

                <div className="flex-1 min-w-0">
                  <span className="font-heading font-bold text-xs block truncate">{st.label}</span>
                  <span className="text-[10px] text-slate-400">
                    {isCompleted ? 'Completed (0.4s)' : isCurrent ? 'Processing in progress...' : 'Pending execution'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {error && (
          <p className="text-xs text-rose-400 font-medium">{error}</p>
        )}

      </div>
    </div>
  );
}
