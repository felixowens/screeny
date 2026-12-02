import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { MorphIcon } from '../design/SlotText';

interface DemoVideoPlayerProps {
  src?: string;
  poster?: string;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Custom minimal frosted-capsule demo video player modeled after editorial
 * product showcases: crisp 1px hairline card, tabular scrubber, morphing controls.
 */
export const DemoVideoPlayer: React.FC<DemoVideoPlayerProps> = ({
  src = './media/screeny-demo.mp4',
  poster = './media/screeny-demo-poster.png',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [ended, setEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(24);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setCurrentTime(v.currentTime);
    const onMeta = () => {
      if (Number.isFinite(v.duration) && v.duration > 0) setDuration(v.duration);
    };
    const onPlay = () => {
      setPlaying(true);
      setEnded(false);
      setHasStarted(true);
    };
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      setPlaying(false);
      setEnded(true);
    };
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('loadedmetadata', onMeta);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    v.addEventListener('ended', onEnded);
    return () => {
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('loadedmetadata', onMeta);
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('ended', onEnded);
    };
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (ended) {
      v.currentTime = 0;
      v.play().catch(() => {});
      return;
    }
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;
    const next = Number(e.target.value);
    v.currentTime = next;
    setCurrentTime(next);
    setEnded(false);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="mx-auto w-full max-w-[920px]">
      <div
        onClick={togglePlay}
        className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-[22px] border border-[#e7e5e4] bg-[#fafaf9] shadow-[0_2px_8px_rgba(26,24,23,0.04),0_20px_54px_rgba(26,24,23,0.08)]"
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted={muted}
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />

        {/* Center frosted play overlay when paused / before start */}
        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/[0.04] transition-opacity">
            <button
              type="button"
              aria-label={ended ? 'Replay demo' : 'Play demo'}
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              className="press press-compact focus-ring flex size-16 cursor-pointer items-center justify-center rounded-full bg-[#1a1817]/88 text-white shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-md hover:bg-[#1a1817]"
            >
              {ended ? (
                <RotateCcw className="size-6" />
              ) : (
                <Play className="ml-1 size-6 fill-current" />
              )}
            </button>
          </div>
        )}

        {/* Top-right mute pill */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute demo audio' : 'Mute demo audio'}
          className="press press-compact focus-ring absolute top-3.5 right-3.5 flex size-9 cursor-pointer items-center justify-center rounded-full bg-[#1a1817]/65 text-white backdrop-blur-md transition-opacity hover:bg-[#1a1817]/85"
        >
          <MorphIcon iconKey={muted ? 'muted' : 'sound'}>
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </MorphIcon>
        </button>

        {/* Bottom floating frosted scrubber pill — fades cleanly out of the way while playing */}
        <div
          onClick={(e) => e.stopPropagation()}
          className={`absolute bottom-2.5 left-1/2 flex h-9 w-[calc(100%-28px)] max-w-[350px] -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/12 bg-[#1a1817]/86 px-2.5 text-white shadow-[0_8px_24px_rgba(0,0,0,0.24)] backdrop-blur-md transition-opacity duration-200 ${
            playing
              ? 'opacity-0 group-hover:opacity-100 focus-within:opacity-100'
              : hasStarted
                ? 'opacity-100'
                : 'opacity-95'
          }`}
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause demo' : 'Play demo'}
            className="press press-compact focus-ring flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-white/12"
          >
            <MorphIcon iconKey={playing ? 'pause' : 'play'}>
              {playing ? (
                <Pause className="size-3.5 fill-current" />
              ) : (
                <Play className="ml-0.5 size-3.5 fill-current" />
              )}
            </MorphIcon>
          </button>

          <div className="relative flex flex-1 items-center">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/22">
              <div
                className="h-full rounded-full bg-white transition-[width] duration-100"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 24}
              step={0.05}
              value={currentTime}
              onChange={handleScrub}
              aria-label="Seek demo video"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>

          <span className="tabular font-mono-meta shrink-0 text-[11.5px] text-white/78">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
      </div>

      <p className="font-mono-meta mt-3 text-center text-[12px] text-[#928c88]">
        24s product film · real 2× captures from Screeny Popup &amp; Studio
      </p>
    </div>
  );
};
