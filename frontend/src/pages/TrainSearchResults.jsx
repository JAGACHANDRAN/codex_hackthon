import React, { useState, useEffect } from 'react';
import { Search, Filter, Sparkles, RefreshCw, Train as TrainIcon, ArrowUpDown } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { searchTrains } from '../services/api';
import TrainCard from '../components/TrainCard';

export default function TrainSearchResults() {
  const {
    source, setSource,
    destination, setDestination,
    travelDate, setTravelDate,
    travelClass, setTravelClass,
    quota, setQuota
  } = useBooking();

  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('recommendation'); // recommendation, departure, duration, rating, probability

  const fetchResults = async () => {
    setLoading(true);
    try {
      const data = await searchTrains(source, destination, travelDate, travelClass, quota);
      setTrains(data);
    } catch (err) {
      console.error("Failed fetching trains:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, [source, destination, travelDate, travelClass, quota]);

  // Sort trains
  const sortedTrains = [...trains].sort((a, b) => {
    if (sortBy === 'recommendation') {
      return (a.recommendation_badge !== 'Best Choice') - (b.recommendation_badge !== 'Best Choice');
    } else if (sortBy === 'departure') {
      return a.departure_time.localeCompare(b.departure_time);
    } else if (sortBy === 'duration') {
      return a.duration.localeCompare(b.duration);
    } else if (sortBy === 'rating') {
      return (b.rating || 0) - (a.rating || 0);
    } else if (sortBy === 'probability') {
      return (b.confirmation_probability || 0) - (a.confirmation_probability || 0);
    }
    return 0;
  });

  return (
    <div className="space-y-8 py-4">
      
      {/* Header Search Filter Bar */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-extrabold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded border border-blue-500/30 uppercase tracking-wider">
                Corridor Search
              </span>
              <span className="text-xs text-slate-400 font-medium">Route: {source} → {destination}</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl text-white mt-1">
              Available Trains & AI Recommendations
            </h2>
          </div>

          {/* Quick Refresh */}
          <button
            onClick={fetchResults}
            disabled={loading}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 font-medium flex items-center space-x-1.5 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Results</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
          
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Quota</label>
            <select
              value={quota}
              onChange={(e) => setQuota(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-semibold focus:outline-none"
            >
              <option value="TQ">Tatkal Quota (TQ)</option>
              <option value="GN">General Quota (GN)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Class</label>
            <select
              value={travelClass}
              onChange={(e) => setTravelClass(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-semibold focus:outline-none"
            >
              <option value="3A">AC 3 Tier (3A)</option>
              <option value="2A">AC 2 Tier (2A)</option>
              <option value="1A">AC 1st Class (1A)</option>
              <option value="SL">Sleeper (SL)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Travel Date</label>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-semibold focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-semibold focus:outline-none"
            >
              <option value="recommendation">AI Best Choice Priority</option>
              <option value="probability">Waitlist Confirmation %</option>
              <option value="departure">Departure Time</option>
              <option value="duration">Fastest Duration</option>
              <option value="rating">Passenger Rating</option>
            </select>
          </div>

        </div>

      </div>

      {/* Results Count Summary */}
      <div className="flex items-center justify-between text-xs text-slate-400 font-medium px-1">
        <span>Found <strong>{trains.length} trains</strong> matching corridor {source} → {destination}</span>
        <span className="flex items-center space-x-1 text-emerald-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Waitlist Predictions active</span>
        </span>
      </div>

      {/* Train Cards List */}
      {loading ? (
        <div className="glass-panel p-12 rounded-2xl text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
          <p className="text-sm font-semibold text-slate-300">Fetching trains & calculating AI Waitlist predictions...</p>
        </div>
      ) : sortedTrains.length > 0 ? (
        <div className="space-y-4">
          {sortedTrains.map((train) => (
            <TrainCard key={train.id || train.number} train={train} />
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-2xl text-center space-y-4">
          <TrainIcon className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="font-heading font-bold text-lg text-white">No direct trains found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search stations (e.g. Chennai to Madurai or Bangalore).
          </p>
        </div>
      )}

    </div>
  );
}
