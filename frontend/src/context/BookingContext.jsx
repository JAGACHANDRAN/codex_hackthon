import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchPassengers, getReadinessScore as fetchReadinessScore } from '../services/api';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [source, setSource] = useState('Chennai');
  const [destination, setDestination] = useState('Madurai');
  const [travelDate, setTravelDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [travelClass, setTravelClass] = useState('3A');
  const [quota, setQuota] = useState('TQ');

  const [selectedTrain, setSelectedTrain] = useState(null);
  const [passengers, setPassengers] = useState([]);
  const [selectedPassengerIds, setSelectedPassengerIds] = useState([]);
  
  // Mock readiness criteria
  const [idProofUploaded, setIdProofUploaded] = useState(true);
  const [paymentMethodSaved, setPaymentMethodSaved] = useState(true);
  const [readinessData, setReadinessData] = useState({
    score: 85,
    level: 'High Readiness',
    breakdown: { passenger_info: 25, train_selected: 20, journey_details: 20, id_verification: 15, payment_setup: 0 },
    missing_items: ['Quick Payment auto-pay method not selected'],
    recommendations: ['Save a default mock UPI ID or Card for fast 1-click checkout.']
  });

  const [lastBooking, setLastBooking] = useState(null);
  const [loadingPassengers, setLoadingPassengers] = useState(false);

  // Load passengers on startup
  const loadPassengers = async () => {
    setLoadingPassengers(true);
    try {
      const data = await fetchPassengers();
      setPassengers(data);
      if (data.length > 0) {
        // Default select default passenger or first 2
        const defaultIds = data.filter(p => p.is_default).map(p => p.id);
        setSelectedPassengerIds(defaultIds.length > 0 ? defaultIds : data.slice(0, 2).map(p => p.id));
      }
    } catch (err) {
      console.error("Failed loading passengers:", err);
    } finally {
      setLoadingPassengers(false);
    }
  };

  useEffect(() => {
    loadPassengers();
  }, []);

  // Update readiness score whenever relevant state updates
  const refreshReadinessScore = async () => {
    try {
      const res = await fetchReadinessScore({
        passengers: selectedPassengerIds,
        selected_train_number: selectedTrain?.number,
        selected_class: travelClass,
        travel_date: travelDate,
        id_proof_uploaded: idProofUploaded,
        payment_method_saved: paymentMethodSaved
      });
      setReadinessData(res);
    } catch (err) {
      console.error("Failed refreshing readiness score:", err);
    }
  };

  useEffect(() => {
    refreshReadinessScore();
  }, [selectedPassengerIds, selectedTrain, travelClass, travelDate, idProofUploaded, paymentMethodSaved]);

  return (
    <BookingContext.Provider
      value={{
        source, setSource,
        destination, setDestination,
        travelDate, setTravelDate,
        travelClass, setTravelClass,
        quota, setQuota,
        selectedTrain, setSelectedTrain,
        passengers, setPassengers,
        selectedPassengerIds, setSelectedPassengerIds,
        idProofUploaded, setIdProofUploaded,
        paymentMethodSaved, setPaymentMethodSaved,
        readinessData, refreshReadinessScore,
        lastBooking, setLastBooking,
        loadPassengers, loadingPassengers
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
