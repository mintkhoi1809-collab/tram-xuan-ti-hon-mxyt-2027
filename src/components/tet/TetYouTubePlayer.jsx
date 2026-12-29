import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipForward,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Music,
} from 'lucide-react';

export const TET_YOUTUBE_VIDEO_ID = 'UqUB2wFCLmM';
export const TET_YOUTUBE_URL = `https://www.youtube.com/watch?v=${TET_YOUTUBE_VIDEO_ID}`;
export const TET_YOUTUBE_TITLE = 'Nhạc Tết Remix 2027 Dọn Nhà Đón Xuân — H2O Remix';

let ytApiPromise = null;
function loadYouTubeIframeAPI() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      resolve(window.YT);
    };
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
  });
  return ytApiPromise;
}

export default function TetYouTubePlayer({ isPlaying, onPlayStateChange, onShowToast }) {
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const readyRef = useRef(false);
  const desiredPlayingRef = useRef(isPlaying);

  const [ready, setReady] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [volume, setVolume] = useState(70);
  const [muted, setMuted] = useState(false);
  const [embedError, setEmbedError] = useState(false);

  desiredPlayingRef.current = isPlaying;

  useEffect(() => {
    let destroyed = false;

    loadYouTubeIframeAPI().then((YT) => {
      if (destroyed || !YT || !containerRef.current) return;

      playerRef.current = new YT.Player(containerRef.current, {
        videoId: TET_YOUTUBE_VIDEO_ID,
        width: '240',
        height: '135',
        playerVars: {
          autoplay: 0,
          controls: 1,
          loop: 1,
          playlist: TET_YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (ev) => {
            if (destroyed) return;
            readyRef.current = true;
            setReady(true);
            ev.target.setVolume(volume);
            if (desiredPlayingRef.current) {
              ev.target.playVideo();
            }
          },
          onStateChange: (ev) => {
            if (destroyed || !window.YT) return;
            const st = ev.data;
            if (st === window.YT.PlayerState.PLAYING) {
              onPlayStateChange(true);
            } else if (st === window.YT.PlayerState.PAUSED) {
              onPlayStateChange(false);
            } else if (st === window.YT.PlayerState.ENDED) {
              ev.target.playVideo();
            }
          },
          onError: () => {
            if (destroyed) return;
            setEmbedError(true);
            onPlayStateChange(false);
          },
        },
      });
    });

    return () => {
      destroyed = true;
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        try {
          playerRef.current.destroy();
        } catch {}
      }
    };
  }, []);

  // Sync play/pause from parent controls (Header button & Welcome Modal)
  useEffect(() => {
    if (!readyRef.current || !playerRef.current) return;
    try {
      if (isPlaying) {
        if (muted) {
          playerRef.current.unMute();
          setMuted(false);
        }
        playerRef.current.setVolume(volume);
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch {}
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (embedError) {
      window.open(TET_YOUTUBE_URL, '_blank', 'noopener,noreferrer');
      return;
    }
    const next = !isPlaying;
    onPlayStateChange(next);
    if (readyRef.current && playerRef.current) {
      try {
        if (next) {
          playerRef.current.unMute();
          setMuted(false);
          playerRef.current.setVolume(volume);
          playerRef.current.playVideo();
        } else {
          playerRef.current.pauseVideo();
        }
      } catch {}
    }
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
    if (readyRef.current && playerRef.current) {
      try {
        if (val === 0) {
          playerRef.current.mute();
          setMuted(true);
        } else {
          playerRef.current.unMute();
          setMuted(false);
          playerRef.current.setVolume(val);
        }
      } catch {}
    }
  };

  const handleToggleMute = () => {
    if (!readyRef.current || !playerRef.current) return;
    try {
      if (muted) {
        playerRef.current.unMute();
        setMuted(false);
      } else {
        playerRef.current.mute();
        setMuted(true);
      }
    } catch {}
  };

  const handleSeek = (deltaSec) => {
    if (!readyRef.current || !playerRef.current) return;
    try {
      const cur = playerRef.current.getCurrentTime() || 0;
      const dur = playerRef.current.getDuration() || 0;
      const target = Math.max(0, Math.min(dur > 0 ? dur - 2 : cur + deltaSec, cur + deltaSec));
      playerRef.current.seekTo(target, true);
      if (onShowToast) {
        onShowToast(deltaSec > 0 ? `⏭️ Tua tới +${deltaSec}s trong liên khúc Tết` : `⏮️ Tua lại ${Math.abs(deltaSec)}s`);
      }
    } catch {}
  };

  return (
    <div className="no-print fixed bottom-3 left-3 z-40 max-w-[calc(100vw-24px)]">
      <div className="rounded-2xl border-2 border-amber-300 bg-[#FFFDF7]/95 backdrop-blur-md shadow-xl overflow-hidden w-[276px] sm:w-[300px]">
        {/* Top Compact Control Bar */}
        <div className="px-3 py-2 bg-gradient-to-r from-[#D72638] to-[#EA580C] text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <motion.div
              animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={isPlaying ? { duration: 4, repeat: Infinity, ease: 'linear' } : {}}
              className="w-7 h-7 rounded-full bg-amber-300 text-[#B91C1C] flex items-center justify-center shrink-0 shadow-xs"
            >
              <Music className="w-3.5 h-3.5" />
            </motion.div>
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold text-amber-100 truncate leading-tight">
                Nhạc Tết Remix 2027
              </div>
              <div className="text-[10px] text-white/85 truncate">
                {embedError
                  ? 'Nhấn để mở trên YouTube'
                  : isPlaying
                  ? 'Đang phát • H2O Remix'
                  : ready
                  ? 'Sẵn sàng • Nhấn phát nhạc'
                  : 'Đang tải trình phát...'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={handleTogglePlay}
              className="w-7 h-7 rounded-full bg-white text-[#D72638] hover:bg-amber-100 flex items-center justify-center cursor-pointer shadow-xs"
              title={isPlaying ? 'Tạm dừng nhạc Tết' : 'Phát Nhạc Tết Remix 2027'}
              aria-label={isPlaying ? 'Tạm dừng nhạc Tết' : 'Phát nhạc Tết'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
            </button>
            <button
              onClick={() => setExpanded((v) => !v)}
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              title={expanded ? 'Thu gọn trình phát' : 'Mở rộng điều khiển & video'}
              aria-label="Mở rộng hoặc thu gọn trình phát nhạc"
            >
              {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mini Playback Controls (Skip Track / Volume) */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="px-3 py-2 space-y-2 border-b border-amber-200 bg-[#FFF8EB]"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#9A3412]">
                <button
                  onClick={() => handleSeek(-30)}
                  className="px-2 py-1 rounded-lg bg-white border border-amber-200 hover:bg-amber-50 flex items-center gap-1 cursor-pointer"
                  title="Lùi 30 giây"
                >
                  <RotateCcw className="w-3 h-3" /> -30s
                </button>
                <button
                  onClick={() => handleSeek(60)}
                  className="px-2 py-1 rounded-lg bg-white border border-amber-200 hover:bg-amber-50 flex items-center gap-1 cursor-pointer"
                  title="Tua tới 1 phút (chuyển bài trong mix)"
                >
                  <SkipForward className="w-3 h-3" /> Qua bài (+60s)
                </button>
                <a
                  href={TET_YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 rounded-lg bg-white border border-amber-200 hover:bg-amber-50 text-[#D72638] flex items-center gap-1"
                  title="Mở trực tiếp trên YouTube"
                >
                  <ExternalLink className="w-3 h-3" /> YT
                </a>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleToggleMute}
                  className="text-[#9A3412] hover:text-[#D72638] cursor-pointer"
                  aria-label="Bật hoặc tắt tiếng"
                >
                  {muted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={muted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="w-full accent-[#D72638] cursor-pointer"
                  aria-label="Âm lượng nhạc nền Tết"
                />
                <span className="text-[11px] font-bold text-[#7C2D12] w-8 text-right tabular-nums">
                  {muted ? 0 : volume}%
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Keep YouTube IFrame mounted (never display:none so playback stays uninterrupted!) */}
        <div
          className={`flex justify-center bg-black transition-all duration-200 overflow-hidden ${
            expanded ? 'h-[135px] opacity-100' : 'h-[1px] opacity-0 pointer-events-none'
          }`}
        >
          <div ref={containerRef} title={TET_YOUTUBE_TITLE} />
        </div>
      </div>
    </div>
  );
}
