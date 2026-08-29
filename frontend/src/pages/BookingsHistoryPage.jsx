import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { History, Train, Calendar, ArrowRight, Download, CheckCircle2 } from 'lucide-react';
import { fetchBookings } from '../services/api';

export default function BookingsHistoryPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      setLoading(true);
      try {
        const data = await fetchBookings();
        setBookings(data);
      } catch (err) {
        console.error("Failed loading bookings history:", err);
      } finally {
        setLoading(false);
      }
    };
    loadHistory();
  }, []);

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 text-xs font-bold">
            <History className="w-3.5 h-3.5" />
            <span>SQLite Persistent Database Records</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl text-white mt-1">
            My Booking History
          </h2>
          <p className="text-xs text-slate-400">
            View past simulated IRCTC Tatkal tickets and digital PDF receipts ({bookings.length} records).
          </p>
        </div>
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="glass-panel p-12 rounded-2xl text-center space-y-3">
          <Train className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
          <p className="text-sm font-semibold text-slate-300">Loading booking records from database...</p>
        </div>
      ) : bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id || b.pnr}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-extrabold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    PNR: {b.pnr}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {b.status}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-lg text-white">
                  #{b.train_number} {b.train_name}
                </h3>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span>{b.source} → {b.destination}</span>
                  <span>•</span>
                  <span>Date: <strong className="text-white">{b.travel_date}</strong></span>
                  <span>•</span>
                  <span>Class: <strong className="text-blue-400">{b.travel_class}</strong></span>
                </div>
              </div>

              <div className="flex flex-col sm:items-end justify-between gap-2">
                <span className="font-mono font-bold text-lg text-emerald-400">
                  ₹{b.total_fare}
                </span>

                <Link
                  to={`/ticket/${b.pnr}`}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/40 text-blue-400 text-xs font-bold flex items-center space-x-1.5 transition-colors"
                >
                  <span>View E-Ticket</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-2xl text-center space-y-4">
          <History className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="font-heading font-bold text-lg text-white">No booking records found</h3>
          <p className="text-xs text-slate-400">Book your first simulated Tatkal ticket now!</p>
          <Link to="/" className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs">
            Start Search
          </Link>
        </div>
      )}

    </div>
  );
}
