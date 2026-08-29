'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { playJapaneseAudio } from '@/lib/speech';

interface AudioButtonProps {
  text: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  className = '',
  size = 'md',
  label,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) return;

    playJapaneseAudio(
      text,
      () => setIsPlaying(true),
      () => setIsPlaying(false)
    );
  };

  const iconSizes = {
    sm: 14,
    md: 18,
    lg: 22,
  };

  const buttonPaddings = {
    sm: 'p-1 text-xs',
    md: 'p-1.5 text-sm',
    lg: 'px-3 py-1.5 text-base',
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title={`발음 듣기 (${text})`}
      aria-label={`발음 듣기: ${text}`}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full transition-all duration-200 
        ${isPlaying 
          ? 'bg-amber-500 text-white shadow-md shadow-amber-200 scale-105 ring-2 ring-amber-300' 
          : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900'
        } ${buttonPaddings[size]} ${className}`}
    >
      <Volume2
        size={iconSizes[size]}
        className={isPlaying ? 'animate-pulse' : ''}
      />
      {label && <span className="font-medium">{label}</span>}
    </button>
  );
};
