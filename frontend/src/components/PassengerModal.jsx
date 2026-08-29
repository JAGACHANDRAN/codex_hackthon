import React, { useState, useEffect } from 'react';
import { X, UserPlus, Save, Check } from 'lucide-react';
import { createPassenger, updatePassenger } from '../services/api';

export default function PassengerModal({ isOpen, onClose, passengerToEdit, onSuccess }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState(28);
  const [gender, setGender] = useState('Male');
  const [berthPreference, setBerthPreference] = useState('Lower');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idNumberMasked, setIdNumberMasked] = useState('XXXX-XXXX-1234');
  const [isDefault, setIsDefault] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (passengerToEdit) {
      setName(passengerToEdit.name || '');
      setAge(passengerToEdit.age || 28);
      setGender(passengerToEdit.gender || 'Male');
      setBerthPreference(passengerToEdit.berth_preference || 'Lower');
      setIdType(passengerToEdit.id_type || 'Aadhaar Card');
      setIdNumberMasked(passengerToEdit.id_number_masked || 'XXXX-XXXX-1234');
      setIsDefault(passengerToEdit.is_default || false);
    } else {
      setName('');
      setAge(28);
      setGender('Male');
      setBerthPreference('Lower');
      setIdType('Aadhaar Card');
      setIdNumberMasked('XXXX-XXXX-1234');
      setIsDefault(false);
    }
  }, [passengerToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Passenger name is required');
      return;
    }

    setLoading(true);
    setError(null);

    const payload = {
      name: name.trim(),
      age: parseInt(age, 10),
      gender,
      berth_preference: berthPreference,
      id_type: idType,
      id_number_masked: idNumberMasked,
      is_default: isDefault
    };

    try {
      if (passengerToEdit) {
        await updatePassenger(passengerToEdit.id, payload);
      } else {
        await createPassenger(payload);
      }
      onSuccess();
      onClose();
    } catch (err) {
      setError('Failed to save passenger profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-md rounded-2xl p-6 border border-slate-700 shadow-2xl relative space-y-4">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-lg text-white">
              {passengerToEdit ? 'Edit Passenger Profile' : 'Add Passenger Profile'}
            </h3>
            <p className="text-xs text-slate-400">Auto-fill details during fast Tatkal booking</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name (as per Govt ID)</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Anand Kumar"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          {/* Age & Gender */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Age</label>
              <input
                type="number"
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Transgender">Other</option>
              </select>
            </div>
          </div>

          {/* Berth Preference */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Berth Preference</label>
            <select
              value={berthPreference}
              onChange={(e) => setBerthPreference(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="Lower">Lower Berth (Recommended for Seniors)</option>
              <option value="Middle">Middle Berth</option>
              <option value="Upper">Upper Berth</option>
              <option value="Side Lower">Side Lower</option>
              <option value="Side Upper">Side Upper</option>
              <option value="No Preference">No Preference</option>
            </select>
          </div>

          {/* ID Type */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Govt ID Type</label>
              <select
                value={idType}
                onChange={(e) => setIdType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500"
              >
                <option value="Aadhaar Card">Aadhaar Card</option>
                <option value="PAN Card">PAN Card</option>
                <option value="Voter ID">Voter ID</option>
                <option value="Passport">Passport</option>
                <option value="Driving License">Driving License</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Masked ID Number</label>
              <input
                type="text"
                value={idNumberMasked}
                onChange={(e) => setIdNumberMasked(e.target.value)}
                placeholder="XXXX-XXXX-1234"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>
          </div>

          {/* Default passenger toggle */}
          <div className="flex items-center space-x-2 pt-1">
            <input
              type="checkbox"
              id="isDefault"
              checked={isDefault}
              onChange={(e) => setIsDefault(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 bg-slate-900 border-slate-700 focus:ring-blue-500"
            />
            <label htmlFor="isDefault" className="text-xs font-medium text-slate-300 cursor-pointer">
              Set as primary passenger for 1-click Tatkal auto-select
            </label>
          </div>

          {error && (
            <p className="text-xs text-rose-400 font-medium">{error}</p>
          )}

          {/* Actions */}
          <div className="flex items-center space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-medium text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{loading ? 'Saving...' : passengerToEdit ? 'Update Profile' : 'Save Profile'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
