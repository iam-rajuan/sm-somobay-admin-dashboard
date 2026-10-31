'use client';

import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VoiceInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onVoiceResult?: (transcript: string) => void;
  language?: 'en' | 'bn';
}

export const VoiceInput: React.FC<VoiceInputProps> = ({
  className,
  onVoiceResult,
  language = 'bn',
  value,
  onChange,
  ...props
}) => {
  const [isListening, setIsListening] = useState(false);

  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech Recognition is not supported by your current browser.');
      return;
    }

    // Toggle simulated or Web Speech API recording
    setIsListening(!isListening);
  };

  return (
    <div className="relative flex items-center w-full">
      <input
        value={value}
        onChange={onChange}
        className={cn(
          'flex h-9 w-full rounded-md border border-slate-300 bg-white pl-3 pr-9 py-1.5 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors',
          isListening && 'border-emerald-500 ring-2 ring-emerald-200 bg-emerald-50/20',
          className
        )}
        {...props}
      />
      <button
        type="button"
        onClick={toggleListening}
        className={cn(
          'absolute right-2 p-1 rounded-md transition-colors',
          isListening
            ? 'text-rose-500 animate-pulse bg-rose-50'
            : 'text-slate-400 hover:text-emerald-600 hover:bg-slate-100'
        )}
        title={isListening ? 'Stop listening' : 'Start voice input (বাংলা / English)'}
      >
        {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
      </button>
    </div>
  );
};

