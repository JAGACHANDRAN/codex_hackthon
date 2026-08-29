import React, { useState } from 'react';
import { Users, UserPlus, Edit3, Trash2, CheckCircle2, ShieldCheck, CheckSquare, Square } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { deletePassenger } from '../services/api';
import PassengerModal from '../components/PassengerModal';

export default function PassengersPage() {
  const { passengers, selectedPassengerIds, setSelectedPassengerIds, loadPassengers, loadingPassengers } = useBooking();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPassenger, setEditingPassenger] = useState(null);

  const handleOpenAdd = () => {
    setEditingPassenger(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (passenger) => {
    setEditingPassenger(passenger);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this passenger profile?")) {
      try {
        await deletePassenger(id);
        loadPassengers();
      } catch (err) {
        alert("Failed to delete passenger");
      }
    }
  };

  const toggleSelectPassenger = (id) => {
    if (selectedPassengerIds.includes(id)) {
      setSelectedPassengerIds(selectedPassengerIds.filter(item => item !== id));
    } else {
      setSelectedPassengerIds([...selectedPassengerIds, id]);
    }
  };

  return (
    <div className="space-y-8 py-4">
      
      {/* Passenger Modal */}
      <PassengerModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        passengerToEdit={editingPassenger}
        onSuccess={loadPassengers}
      />

      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 text-xs font-bold">
            <Users className="w-3.5 h-3.5" />
            <span>Tatkal Auto-Fill Profiles</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl text-white mt-1">
            Passenger Profile Manager
          </h2>
          <p className="text-xs text-slate-400">
            Save traveler details in SQLite to skip typing during 10:00 AM Tatkal rush.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 flex items-center space-x-2 transition-all hover:scale-105"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add New Passenger</span>
        </button>
      </div>

      {/* Selected for Active Booking Summary */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2 text-slate-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Active Booking Profile Selection: <strong>{selectedPassengerIds.length} passenger(s) selected</strong></span>
        </div>
        <span className="text-slate-400">Max 4 passengers per Tatkal ticket</span>
      </div>

      {/* Passengers Grid */}
      {loadingPassengers ? (
        <div className="p-12 text-center text-slate-400 font-medium">
          Loading passenger profiles...
        </div>
      ) : passengers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {passengers.map((p) => {
            const isSelected = selectedPassengerIds.includes(p.id);

            return (
              <div
                key={p.id}
                className={`glass-panel p-5 rounded-2xl border transition-all relative ${
                  isSelected
                    ? 'border-blue-500/80 bg-blue-950/20 shadow-md shadow-blue-500/10'
                    : 'border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {/* Select Checkbox Top Right */}
                <button
                  onClick={() => toggleSelectPassenger(p.id)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-blue-400 transition-colors"
                  title={isSelected ? "Deselect for Tatkal booking" : "Select for Tatkal booking"}
                >
                  {isSelected ? (
                    <CheckSquare className="w-5 h-5 text-blue-400" />
                  ) : (
                    <Square className="w-5 h-5" />
                  )}
                </button>

                <div className="space-y-3 pr-8">
                  
                  {/* Name & Badge */}
                  <div className="flex items-center space-x-2">
                    <h3 className="font-heading font-bold text-lg text-white">{p.name}</h3>
                    {p.is_default && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        Primary Default
                      </span>
                    )}
                  </div>

                  {/* Attributes */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase block font-semibold">Age & Gender</span>
                      <span className="font-medium text-white">{p.age} yrs • {p.gender}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase block font-semibold">Berth Pref.</span>
                      <span className="font-medium text-emerald-400">{p.berth_preference}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase block font-semibold">Govt ID</span>
                      <span className="font-medium text-slate-300">{p.id_type || 'Aadhaar Card'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase block font-semibold">ID Number</span>
                      <span className="font-mono text-slate-300">{p.id_number_masked || 'XXXX-XXXX-1234'}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex items-center justify-between">
                    <button
                      onClick={() => toggleSelectPassenger(p.id)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-500'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {isSelected ? '✓ Selected for Tatkal' : '+ Select for Tatkal'}
                    </button>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                        title="Edit profile"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                        title="Delete profile"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-2xl text-center space-y-4">
          <Users className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="font-heading font-bold text-lg text-white">No passenger profiles saved yet</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Add passenger profiles now to enable 1-click auto-fill during fast Tatkal bookings.
          </p>
          <button
            onClick={handleOpenAdd}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs"
          >
            + Add First Passenger
          </button>
        </div>
      )}

    </div>
  );
}
