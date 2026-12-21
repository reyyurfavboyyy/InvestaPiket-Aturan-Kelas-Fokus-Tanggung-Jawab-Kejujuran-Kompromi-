"use client";

import { useEffect, useRef } from "react";

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YouTubePlayer }) => void;
        onError?: () => void;
      };
    }
  ) => YouTubePlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YouTubeBacksoundProps {
  videoId: string;
  enabled: boolean;
  shouldPlay: boolean;
  onFallbackNeeded?: () => void;
}

export function YouTubeBacksound({
  videoId,
  enabled,
  shouldPlay,
  onFallbackNeeded,
}: YouTubeBacksoundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const readyRef = useRef(false);
  const enabledRef = useRef(enabled);
  const shouldPlayRef = useRef(shouldPlay);

  enabledRef.current = enabled;
  shouldPlayRef.current = shouldPlay;

  useEffect(() => {
    if (typeof window === "undefined") return;

    let destroyed = false;

    const initPlayer = () => {
      if (destroyed || !containerRef.current || !window.YT?.Player) return;
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        height: "1",
        width: "1",
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: videoId,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (destroyed) return;
            readyRef.current = true;
            event.target.setVolume(35);
            if (enabledRef.current && shouldPlayRef.current) {
              event.target.unMute();
              event.target.playVideo();
            }
          },
          onError: () => {
            if (!destroyed) {
              onFallbackNeeded?.();
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initPlayer();
      };

      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        tag.onerror = () => {
          if (!destroyed) {
            onFallbackNeeded?.();
          }
        };
        document.body.appendChild(tag);
      }
    }

    return () => {
      destroyed = true;
      readyRef.current = false;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore cleanup error
        }
        playerRef.current = null;
      }
    };
  }, [videoId, onFallbackNeeded]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;

    try {
      if (enabled && shouldPlay) {
        player.unMute();
        player.setVolume(35);
        player.playVideo();
      } else {
        player.pauseVideo();
      }
    } catch {
      // Ignore player state errors before full initialization
    }
  }, [enabled, shouldPlay]);

  return (
    <div
      className="pointer-events-none fixed bottom-0 right-0 h-px w-px overflow-hidden opacity-0"
      aria-hidden="true"
    >
      <div ref={containerRef} />
    </div>
  );
}
