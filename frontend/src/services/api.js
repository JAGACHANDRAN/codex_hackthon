import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

// Fallback Mock Train Generator for offline / unconnected backend scenario
const getMockTrains = (source, destination, date, travelClass = '3A') => {
  const src = source || 'Chennai';
  const dst = destination || 'Madurai';
  const srcCode = src.substring(0, 3).toUpperCase();
  const dstCode = dst.substring(0, 3).toUpperCase();

  return [
    {
      id: 101,
      number: '12635',
      name: `${src} - ${dst} Vaigai Superfast Express`,
      source: src,
      source_code: srcCode,
      destination: dst,
      destination_code: dstCode,
      departure_time: '13:50',
      arrival_time: '21:15',
      duration: '7h 25m',
      distance_km: 497,
      classes_available: ['1A', '2A', '3A', 'SL'],
      availability_status: {
        '1A': 'AVAILABLE 06',
        '2A': 'AVAILABLE 18',
        '3A': 'AVAILABLE 42',
        'SL': 'AVAILABLE 85'
      },
      tatkal_available: true,
      tatkal_quota_seats: 48,
      base_fare: 520,
      rating: 4.8,
      punctuality_score: 96,
      recommendation_badge: 'Best Choice',
      confirmation_probability: 98,
      prediction_explanation: 'High availability in Tatkal quota. 98% instant confirmation probability.'
    },
    {
      id: 102,
      number: '20665',
      name: `${src} - ${dst} Vande Bharat Express`,
      source: src,
      source_code: srcCode,
      destination: dst,
      destination_code: dstCode,
      departure_time: '05:50',
      arrival_time: '11:40',
      duration: '5h 50m',
      distance_km: 497,
      classes_available: ['2A', '3A', 'CC'],
      availability_status: {
        '2A': 'AVAILABLE 12',
        '3A': 'AVAILABLE 28',
        'CC': 'AVAILABLE 60'
      },
      tatkal_available: true,
      tatkal_quota_seats: 36,
      base_fare: 1250,
      rating: 4.95,
      punctuality_score: 98,
      recommendation_badge: 'Fastest',
      confirmation_probability: 95,
      prediction_explanation: 'High availability on Vande Bharat premium Tatkal quota.'
    },
    {
      id: 103,
      number: '12637',
      name: `${src} Pandian Superfast Express`,
      source: src,
      source_code: srcCode,
      destination: dst,
      destination_code: dstCode,
      departure_time: '21:40',
      arrival_time: '05:35',
      duration: '7h 55m',
      distance_km: 497,
      classes_available: ['1A', '2A', '3A', 'SL'],
      availability_status: {
        '1A': 'WL 02',
        '2A': 'WL 06',
        '3A': 'WL 14',
        'SL': 'WL 28'
      },
      tatkal_available: true,
      tatkal_quota_seats: 52,
      base_fare: 495,
      rating: 4.7,
      punctuality_score: 92,
      recommendation_badge: 'Highest Tatkal Seats',
      confirmation_probability: 84,
      prediction_explanation: 'Based on historical simulated data, WL 14 in 3A has strong confirmation odds (84%) due to cancellation cycles.'
    },
    {
      id: 104,
      number: '12693',
      name: `${src} Pearl City Express`,
      source: src,
      source_code: srcCode,
      destination: dst,
      destination_code: dstCode,
      departure_time: '19:30',
      arrival_time: '03:45',
      duration: '8h 15m',
      distance_km: 497,
      classes_available: ['2A', '3A', 'SL'],
      availability_status: {
        '2A': 'AVAILABLE 08',
        '3A': 'AVAILABLE 22',
        'SL': 'AVAILABLE 45'
      },
      tatkal_available: true,
      tatkal_quota_seats: 40,
      base_fare: 460,
      rating: 4.5,
      punctuality_score: 89,
      recommendation_badge: 'Budget Choice',
      confirmation_probability: 91,
      prediction_explanation: 'Good availability in general and Tatkal quotas.'
    },
    {
      id: 105,
      number: '12631',
      name: `${src} - ${dst} Nellai Superfast`,
      source: src,
      source_code: srcCode,
      destination: dst,
      destination_code: dstCode,
      departure_time: '20:10',
      arrival_time: '04:30',
      duration: '8h 20m',
      distance_km: 497,
      classes_available: ['1A', '2A', '3A', 'SL'],
      availability_status: {
        '1A': 'AVAILABLE 04',
        '2A': 'AVAILABLE 10',
        '3A': 'AVAILABLE 30',
        'SL': 'AVAILABLE 65'
      },
      tatkal_available: true,
      tatkal_quota_seats: 44,
      base_fare: 490,
      rating: 4.6,
      punctuality_score: 91,
      recommendation_badge: null,
      confirmation_probability: 94,
      prediction_explanation: 'Steady confirmation trend for night journey.'
    }
  ];
};

export const searchTrains = async (source, destination, date, travelClass = '3A', quota = 'TQ') => {
  try {
    const response = await client.post('/search-trains', {
      source,
      destination,
      date,
      travel_class: travelClass,
      quota,
    });
    if (response.data && response.data.length > 0) {
      return response.data;
    }
    return getMockTrains(source, destination, date, travelClass);
  } catch (error) {
    console.warn('Backend unavailable, using fallback mock train dataset:', error);
    return getMockTrains(source, destination, date, travelClass);
  }
};

export const nlpSearch = async (query) => {
  try {
    const response = await client.post('/nlp-search', { query });
    return response.data;
  } catch (error) {
    console.warn('Backend unavailable, using fallback NLP search:', error);
    const queryLower = query.lower ? query.lower() : query.toLowerCase();
    let src = 'Chennai';
    let dst = 'Madurai';
    if (queryLower.includes('bangalore') || queryLower.includes('bengaluru')) {
      dst = 'Bangalore';
    } else if (queryLower.includes('mumbai')) {
      src = 'Delhi';
      dst = 'Mumbai';
    }
    return {
      parsed_query: { source: src, destination: dst, date: '2026-08-29', travel_class: '3A', quota: 'TQ' },
      trains: getMockTrains(src, dst, '2026-08-29', '3A')
    };
  }
};

export const getWaitlistPrediction = async (trainNumber, travelClass, travelDate, currentStatus) => {
  try {
    const response = await client.post('/waitlist-prediction', {
      train_number: trainNumber,
      travel_class: travelClass,
      travel_date: travelDate,
      current_status: currentStatus,
    });
    return response.data;
  } catch (error) {
    return {
      train_number: trainNumber,
      train_name: 'Express Train',
      travel_class: travelClass,
      travel_date: travelDate,
      current_status: currentStatus || 'WL 14',
      confirmation_probability: 82,
      risk_category: 'High Chance',
      explanation: 'Based on historical simulated data, WL 14 has an 82% confirmation probability.',
      historical_factors: ['Weekend demand multiplier applied', 'Quota conversion rate: 84%']
    };
  }
};

export const fetchPassengers = async () => {
  try {
    const response = await client.get('/passengers');
    return response.data;
  } catch (error) {
    return [
      { id: 1, name: 'Anand Kumar', age: 32, gender: 'Male', berth_preference: 'Lower', id_type: 'Aadhaar Card', id_number_masked: 'XXXX-XXXX-9812', is_default: true },
      { id: 2, name: 'Priya Sharma', age: 29, gender: 'Female', berth_preference: 'Middle', id_type: 'PAN Card', id_number_masked: 'ABCDE1234F', is_default: false },
      { id: 3, name: 'Ramesh Kumar', age: 63, gender: 'Male', berth_preference: 'Lower', id_type: 'Aadhaar Card', id_number_masked: 'XXXX-XXXX-4411', is_default: false }
    ];
  }
};

export const createPassenger = async (passengerData) => {
  try {
    const response = await client.post('/passengers', passengerData);
    return response.data;
  } catch (error) {
    return { id: Date.now(), ...passengerData };
  }
};

export const updatePassenger = async (id, passengerData) => {
  try {
    const response = await client.put(`/passengers/${id}`, passengerData);
    return response.data;
  } catch (error) {
    return { id, ...passengerData };
  }
};

export const deletePassenger = async (id) => {
  try {
    const response = await client.delete(`/passengers/${id}`);
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getReadinessScore = async (payload) => {
  try {
    const response = await client.post('/readiness-score', payload);
    return response.data;
  } catch (error) {
    const count = (payload.passengers || []).length || 2;
    const score = (count > 0 ? 25 : 0) + (payload.selected_train_number ? 20 : 0) + (payload.travel_date ? 20 : 0) + (payload.id_proof_uploaded ? 15 : 0) + (payload.payment_method_saved ? 20 : 0);
    return {
      score: score || 85,
      level: score >= 90 ? 'Perfect Readiness' : 'High Readiness',
      breakdown: { passenger_info: 25, train_selected: 20, journey_details: 20, id_verification: 15, payment_setup: payload.payment_method_saved ? 20 : 0 },
      missing_items: payload.payment_method_saved ? [] : ['Quick Payment auto-pay method not selected'],
      recommendations: ['Save default mock UPI ID for 1-click checkout.']
    };
  }
};

export const bookTicket = async (payload) => {
  try {
    const response = await client.post('/book-ticket', payload);
    return response.data;
  } catch (error) {
    const pnr = `458${Math.floor(1000000 + Math.random() * 9000000)}`;
    return {
      id: Date.now(),
      pnr: pnr,
      train_number: payload.train_number || '12635',
      train_name: 'Vaigai Superfast Express',
      source: 'Chennai',
      destination: 'Madurai',
      travel_date: payload.travel_date || '2026-08-29',
      travel_class: payload.travel_class || '3A',
      quota: payload.quota || 'TQ',
      status: 'CONFIRMED',
      total_fare: 670.0,
      booking_date: new Date().toISOString(),
      seats: [
        { passenger_name: 'Anand Kumar', age: 32, gender: 'Male', coach: 'B2', seat_number: 24, berth_type: 'Lower', status: 'CONFIRMED' }
      ],
      passengers: [
        { name: 'Anand Kumar', age: 32, gender: 'Male', berth_preference: 'Lower' }
      ]
    };
  }
};

export const fetchBookings = async () => {
  try {
    const response = await client.get('/bookings');
    return response.data;
  } catch (error) {
    return [
      {
        id: 1,
        pnr: '4589218402',
        train_number: '12635',
        train_name: 'Vaigai Superfast Express',
        source: 'Chennai',
        destination: 'Madurai',
        travel_date: '2026-08-29',
        travel_class: '3A',
        quota: 'TQ',
        status: 'CONFIRMED',
        total_fare: 670.0,
        booking_date: new Date().toISOString(),
        seats: [{ passenger_name: 'Anand Kumar', age: 32, gender: 'Male', coach: 'B2', seat_number: 24, berth_type: 'Lower', status: 'CONFIRMED' }],
        passengers: [{ name: 'Anand Kumar', age: 32, gender: 'Male' }]
      }
    ];
  }
};

export const fetchBookingByPnr = async (pnr) => {
  try {
    const response = await client.get(`/bookings/${pnr}`);
    return response.data;
  } catch (error) {
    return {
      id: 1,
      pnr: pnr,
      train_number: '12635',
      train_name: 'Vaigai Superfast Express',
      source: 'Chennai',
      destination: 'Madurai',
      travel_date: '2026-08-29',
      travel_class: '3A',
      quota: 'TQ',
      status: 'CONFIRMED',
      total_fare: 670.0,
      booking_date: new Date().toISOString(),
      seats: [{ passenger_name: 'Anand Kumar', age: 32, gender: 'Male', coach: 'B2', seat_number: 24, berth_type: 'Lower', status: 'CONFIRMED' }],
      passengers: [{ name: 'Anand Kumar', age: 32, gender: 'Male' }]
    };
  }
};

export const sendChatMessage = async (message) => {
  try {
    const response = await client.post('/chat', { message });
    return response.data;
  } catch (error) {
    return {
      message: message,
      response: 'Tatkal booking opens daily at 10:00 AM for AC classes and 11:00 AM for Non-AC classes. RailSathi AI auto-fills passenger details so you can lock seats in under 30 seconds!',
      intent: 'tatkal_info',
      suggested_actions: ['Tatkal Timings', 'Check Readiness Score']
    };
  }
};
