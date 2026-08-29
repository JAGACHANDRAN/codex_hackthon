import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Mic, Sparkles, Train, ArrowRight, ShieldCheck, Zap, Users, CheckCircle2, Calendar, MapPin, ArrowLeftRight, Wifi, Clock3, BookmarkCheck } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { nlpSearch } from '../services/api';
import VoiceSearchModal from '../components/VoiceSearchModal';

export default function LandingPage() {
  const navigate = useNavigate();
  const {
    source, setSource,
    destination, setDestination,
    travelDate, setTravelDate,
    travelClass, setTravelClass,
    quota, setQuota
  } = useBooking();

  const [nlQuery, setNlQuery] = useState('');
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [journeySaved, setJourneySaved] = useState(false);
  const [lowDataMode, setLowDataMode] = useState(false);

  const swapStations = () => {
    const currentSource = source;
    setSource(destination);
    setDestination(currentSource);
  };

  const saveJourney = () => {
    localStorage.setItem('railsathi-last-journey', JSON.stringify({ source, destination, travelDate, travelClass, quota }));
    setJourneySaved(true);
    setTimeout(() => setJourneySaved(false), 2200);
  };

  const handleStandardSearch = (e) => {
    e.preventDefault();
    navigate('/trains');
  };

  const handleNLPSearch = async (e) => {
    e.preventDefault();
    if (!nlQuery.trim()) return;

    setIsParsing(true);
    try {
      const res = await nlpSearch(nlQuery);
      if (res.parsed_query) {
        setSource(res.parsed_query.source);
        setDestination(res.parsed_query.destination);
        setTravelDate(res.parsed_query.date);
        setTravelClass(res.parsed_query.travel_class || '3A');
        setQuota(res.parsed_query.quota || 'TQ');
      }
      navigate('/trains');
    } catch (err) {
      console.error("NLP Search failed:", err);
      navigate('/trains');
    } finally {
      setIsParsing(false);
    }
  };

  const popularRoutes = [
    { src: 'Chennai', dst: 'Madurai' },
    { src: 'Chennai', dst: 'Bangalore' },
    { src: 'Delhi', dst: 'Mumbai' },
    { src: 'Mumbai', dst: 'Goa' },
    { src: 'Delhi', dst: 'Kolkata' },
  ];

  return (
    <div className={`space-y-12 py-8 ${lowDataMode ? 'low-data-mode' : ''}`}>
      
      {/* Voice Search Modal */}
      <VoiceSearchModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onSearchSuccess={(res) => {
          if (res.parsed_query) {
            setSource(res.parsed_query.source);
            setDestination(res.parsed_query.destination);
            setTravelDate(res.parsed_query.date);
          }
          navigate('/trains');
        }}
      />

      {/* Hero Section */}
      <section className="relative text-center space-y-6 pt-6 pb-10">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/65 px-4 py-2.5 text-left text-xs text-slate-300">
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />Planning service online · mock data only</span>
          <button onClick={() => setLowDataMode(!lowDataMode)} className="flex items-center gap-1.5 text-blue-300 hover:text-blue-200"><Wifi className="w-3.5 h-3.5" />{lowDataMode ? 'Standard visuals' : 'Low-data mode'}</button>
        </div>
        
        {/* Glowing backdrop elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border border-blue-500/30 text-xs font-semibold text-blue-300">
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
          <span>Independent Tatkal preparation prototype</span>
        </div>

        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Beat the Tatkal Rush with <span className="text-gradient">RailSathi AI</span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
          Smart Tatkal booking preparation designed for Indian railway passengers. Zero friction, AI waitlist prediction, auto-filled profiles, and 1-click readiness score.
        </p>

        {/* Dual Search Container Card */}
        <div className="max-w-4xl mx-auto glass-panel p-6 sm:p-8 rounded-3xl border border-slate-700/80 shadow-2xl space-y-6">
          
          {/* Natural Language Query Search Bar */}
          <form onSubmit={handleNLPSearch} className="relative">
            <div className="flex items-center bg-slate-900/90 border border-indigo-500/40 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-blue-500/50 shadow-inner">
              <Sparkles className="w-5 h-5 text-indigo-400 ml-3 shrink-0" />
              <input
                type="text"
                value={nlQuery}
                onChange={(e) => setNlQuery(e.target.value)}
                placeholder='Type naturally e.g. "I need a Tatkal ticket from Chennai to Bangalore tomorrow."'
                className="w-full bg-transparent px-3 py-2 text-white text-sm focus:outline-none placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setIsVoiceOpen(true)}
                title="Voice Search"
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors mr-2"
              >
                <Mic className="w-4 h-4 text-rose-400" />
              </button>
              <button
                type="submit"
                disabled={isParsing}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-indigo-500/25 shrink-0"
              >
                {isParsing ? 'AI Parsing...' : 'AI Search'}
              </button>
            </div>
          </form>

          <div className="flex items-center justify-center space-x-4 text-xs text-slate-400">
            <div className="h-px bg-slate-800 flex-1" />
            <span>or use standard station search</span>
            <div className="h-px bg-slate-800 flex-1" />
          </div>

          {/* Standard Search Form */}
          <form onSubmit={handleStandardSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-left">
            
            <div className="sm:col-span-4 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center">
                <MapPin className="w-3 h-3 text-blue-400 mr-1" /> From Station
              </label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="e.g. Chennai"
                className="w-full bg-transparent font-heading font-bold text-white text-base focus:outline-none"
                required
              />
            </div>

            <div className="sm:col-span-12 -my-1 flex justify-center">
              <button type="button" onClick={swapStations} className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-blue-300 hover:border-blue-400 hover:text-white"><ArrowLeftRight className="w-3.5 h-3.5" />Swap stations</button>
            </div>

            <div className="sm:col-span-4 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center">
                <MapPin className="w-3 h-3 text-emerald-400 mr-1" /> To Station
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Madurai"
                className="w-full bg-transparent font-heading font-bold text-white text-base focus:outline-none"
                required
              />
            </div>

            <div className="sm:col-span-4 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center">
                <Calendar className="w-3 h-3 text-amber-400 mr-1" /> Journey Date
              </label>
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full bg-transparent font-heading font-bold text-white text-base focus:outline-none"
                required
              />
            </div>

            <div className="sm:col-span-12 pt-2">
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-heading font-bold text-base shadow-xl shadow-blue-500/30 flex items-center justify-center space-x-2 transition-all hover:scale-[1.01]"
              >
                <Search className="w-5 h-5" />
                <span>Search Trains & AI Recommendations</span>
              </button>
            </div>

            <div className="sm:col-span-12 flex items-center justify-between gap-3 px-1 text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><BookmarkCheck className="w-4 h-4 text-emerald-400" />Keep your plan ready for Tatkal time</span>
              <button type="button" onClick={saveJourney} className="font-semibold text-blue-300 hover:text-blue-200">{journeySaved ? 'Journey saved ✓' : 'Save journey'}</button>
            </div>

          </form>

          {/* Popular Routes Quick Chips */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-slate-400 font-medium">Popular Tatkal Corridors:</span>
            {popularRoutes.map((r, i) => (
              <button
                key={i}
                onClick={() => {
                  setSource(r.src);
                  setDestination(r.dst);
                  navigate('/trains');
                }}
                className="px-3 py-1 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium transition-colors"
              >
                {r.src} → {r.dst}
              </button>
            ))}
          </div>

        </div>

      </section>

      <section className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-indigo-500/15 to-slate-900 p-4"><Clock3 className="w-5 h-5 text-indigo-300 mb-2" /><p className="text-xs text-indigo-200 font-bold mb-1">Plan before the rush</p><p className="text-xs text-slate-400 m-0">Complete passenger details, route and class before your booking window.</p></div>
        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-4"><ShieldCheck className="w-5 h-5 text-emerald-300 mb-2" /><p className="text-xs text-emerald-200 font-bold mb-1">Your details stay simulated</p><p className="text-xs text-slate-400 m-0">Use demo-only profiles. Never enter payment, OTP or government ID details.</p></div>
        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4"><Sparkles className="w-5 h-5 text-amber-300 mb-2" /><p className="text-xs text-amber-200 font-bold mb-1">Understand your options</p><p className="text-xs text-slate-400 m-0">See transparent simulated waitlist signals before choosing a train.</p></div>
      </section>

      <section className="max-w-4xl mx-auto rounded-2xl border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-left">
        <p className="m-0 text-xs leading-relaxed text-amber-100"><strong>Prototype disclosure:</strong> RailSathi AI is not affiliated with IRCTC or Indian Railways. Train availability, waitlist chances, profiles, payments, PNRs and tickets are synthetic simulations designed to demonstrate a safer, clearer citizen journey.</p>
      </section>

      {/* Value Proposition Features Grid */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-lg text-white">Tatkal Readiness Score</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Get an instant 0-100 preparation score evaluating passenger details, ID verification, and quick-pay methods before 10:00 AM.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-lg text-white">AI Waitlist Predictor</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Predict waitlist confirmation odds with simulated historical cancellation algorithms so you never get stuck on RAC.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-lg text-white">1-Click Tatkal Rush Mode</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Speed-optimized booking dashboard with live countdown timer and instant simulated PNR seat allocation.
          </p>
        </div>

      </section>

    </div>
  );
}
