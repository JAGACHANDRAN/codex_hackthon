import React from 'react';
import { Train, ShieldAlert, Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80 text-slate-400 text-xs py-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Train className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold text-base text-white">RailSathi AI</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Smart Tatkal Booking Companion powered by AI waitlist predictions, readiness scoring, and automated passenger auto-fill profiles.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-heading font-semibold text-slate-200 text-sm">Disclaimer</h4>
            <div className="flex items-start space-x-2 text-slate-400 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-[11px] leading-snug">
                <strong>NOT AN OFFICIAL IRCTC PRODUCT.</strong> Built as an educational hackathon prototype. All seat allocations, ticket predictions, and booking workflows are 100% simulated using mock data. No government or real IRCTC APIs are integrated.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-heading font-semibold text-slate-200 text-sm">Hackathon Deliverable</h4>
            <p className="text-slate-400 text-xs">
              Built with React 19, Vite, Tailwind CSS, FastAPI, SQLAlchemy, and SQLite.
            </p>
            <div className="pt-2 flex items-center space-x-2 text-slate-400 text-xs">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>RailSathi AI • National Hackathon Prototype 2026</span>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-slate-400 text-[11px]">
          <p>© 2026 RailSathi AI. Prototype for Demonstration Purposes Only.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Indian Railway Passengers</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
