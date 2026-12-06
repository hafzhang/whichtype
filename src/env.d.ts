/// <reference types="astro/client" />

interface Window {
  whichtypeTrack?: (name: string, data?: Record<string, unknown>) => void;
  umami?: {
    track: (name: string, data?: Record<string, unknown>) => void;
  };
}
