import React, { useState, useEffect } from 'react';
import { Mic, MicOff, X, Sparkles, Volume2, Check } from 'lucide-react';
import { nlpSearch } from '../services/api';

export default function VoiceSearchModal({ isOpen, onClose, onSearchSuccess }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const samplePrompts = [
    "I need a Tatkal ticket from Chennai to Bangalore tomorrow.",
    "Show trains from Chennai to Madurai on 2026-08-29 in 3A Tatkal quota.",
    "Book a sleeper train from Delhi to Mumbai tomorrow morning."
  ];

  useEffect(() => {
    if (isOpen) {
      setTranscript('');
      setError(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStartListening = () => {
    setError(null);
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-IN';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const text = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('');
        setTranscript(text);
      };

      recognition.onerror = (event) => {
        console.error('Speech error:', event.error);
        setIsListening(false);
        setError('Voice input error. You can select one of the sample voice prompts below.');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      // Browser Speech API fallback simulation
      setIsListening(true);
      setTimeout(() => {
        setTranscript("I need a Tatkal ticket from Chennai to Madurai tomorrow.");
        setIsListening(false);
      }, 2000);
    }
  };

  const handleExecuteSearch = async (textToSearch) => {
    const queryStr = textToSearch || transcript;
    if (!queryStr.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await nlpSearch(queryStr);
      onSearchSuccess(res);
      onClose();
    } catch (err) {
      setError('Failed to process voice search query. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-lg rounded-2xl p-6 border border-slate-700 shadow-2xl relative space-y-6">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center mx-auto shadow-lg shadow-blue-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h3 className="font-heading font-bold text-xl text-white">AI Voice Assistant Search</h3>
          <p className="text-xs text-slate-400">
            Speak naturally to search trains, Tatkal quotas, and journey dates.
          </p>
        </div>

        {/* Listening Graphic */}
        <div className="flex flex-col items-center justify-center py-6 space-y-4">
          <button
            onClick={handleStartListening}
            disabled={isListening || loading}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
              isListening
                ? 'bg-rose-500 text-white animate-ping'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-xl shadow-blue-500/40 hover:scale-110'
            }`}
          >
            <Mic className="w-8 h-8" />
          </button>
          
          <span className="text-xs font-semibold text-slate-300">
            {isListening ? 'Listening... Speak now!' : 'Tap Microphone to Speak'}
          </span>
        </div>

        {/* Live Transcript Box */}
        {transcript && (
          <div className="p-4 rounded-xl bg-slate-900 border border-blue-500/30 space-y-2">
            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Recognized Text</span>
            <p className="text-sm font-medium text-white italic">"{transcript}"</p>
          </div>
        )}

        {/* Sample Voice Prompts */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-slate-400">Or try clicking a sample voice query:</span>
          <div className="space-y-1.5">
            {samplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setTranscript(prompt);
                  handleExecuteSearch(prompt);
                }}
                className="w-full text-left p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 flex items-center justify-between group transition-colors"
              >
                <span className="truncate pr-2">"{prompt}"</span>
                <Sparkles className="w-3.5 h-3.5 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p className="text-xs text-rose-400 text-center font-medium">{error}</p>
        )}

        {/* Submit */}
        {transcript && (
          <button
            onClick={() => handleExecuteSearch(transcript)}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-blue-500/30 flex items-center justify-center space-x-2"
          >
            {loading ? <span>AI Parsing Route...</span> : <span>Process Voice Search</span>}
          </button>
        )}

      </div>
    </div>
  );
}
