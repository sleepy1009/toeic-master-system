import { useState, useRef, useEffect } from 'react';

const AudioPlayer = ({ src }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [duration, setDuration] = useState(0);

  const handleTimeUpdate = () => {
    const current = audioRef.current.currentTime;
    const total = audioRef.current.duration;
    if (total) {
      setProgress((current / total) * 100);
      setDuration(total);
    }
  };

  const togglePlay = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) audioRef.current.volume = newVolume;
  };

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return "00:00";
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-lg border shadow-sm w-full max-w-xl">
      <audio 
        ref={audioRef} 
        src={src} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        preload="metadata"
      />
      
      <button 
        onClick={togglePlay}
        className="text-blue-600 hover:text-blue-800 focus:outline-none flex items-center justify-center w-6 shrink-0"
      >
        {isPlaying ? '⏸' : '▶️'}
      </button>

      <span className="text-xs font-mono text-gray-600 w-10 text-right shrink-0">
        {formatTime(audioRef.current?.currentTime)}
      </span>

      <div className="flex-1 bg-gray-300 h-1.5 rounded-full overflow-hidden min-w-[150px]">
        <div className="bg-blue-600 h-full transition-all duration-200" style={{ width: `${progress}%` }}></div>
      </div>
      
      <span className="text-xs font-mono text-gray-600 w-10 shrink-0">
        {formatTime(duration)}
      </span>

      <div className="flex items-center space-x-1 pl-3 border-l border-gray-300 shrink-0">
        <span className="text-xs text-gray-500">🔊</span>
        <input 
          type="range" min="0" max="1" step="0.05" value={volume} onChange={handleVolumeChange}
          className="w-16 h-1 accent-blue-600 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default AudioPlayer;