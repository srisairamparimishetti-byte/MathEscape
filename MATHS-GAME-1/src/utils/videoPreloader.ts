/**
 * High-Performance Sequential Video Preloader & Cache Engine
 * Preloads videos sequentially in the background to ensure 100% network
 * bandwidth and zero CPU/GPU decoder choking during active video playback.
 */

const VIDEO_LIST: string[] = Array.from({ length: 29 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `/VIDEO-${num}.mp4`;
});

const preloadedVideoMap: Map<string, HTMLVideoElement> = new Map();
const loadedUrlsSet: Set<string> = new Set();
let queueIndex = 0;
let isPreloadingInitiated = false;
let isPaused = false;
let activePreloadVid: HTMLVideoElement | null = null;
let preloadTimeoutId: any = null;

/**
 * Pauses background preloading immediately to free 100% network bandwidth & GPU decoder resources for active video playback.
 */
export function pausePreloader() {
  isPaused = true;
  if (preloadTimeoutId) {
    clearTimeout(preloadTimeoutId);
    preloadTimeoutId = null;
  }
  if (activePreloadVid) {
    try {
      activePreloadVid.src = '';
      activePreloadVid.load();
    } catch {
      // Graceful release
    }
    activePreloadVid = null;
  }
}

/**
 * Resumes background preloading when active video playback completes.
 */
export function resumePreloader() {
  if (!isPaused) return;
  isPaused = false;
  processNextInQueue();
}

/**
 * Preloads a specific video URL with top priority.
 */
export function preloadSpecificVideo(url: string) {
  if (loadedUrlsSet.has(url)) return;

  try {
    const vid = document.createElement('video');
    vid.src = url;
    vid.preload = 'auto';
    vid.muted = true;
    vid.playsInline = true;
    vid.load();

    preloadedVideoMap.set(url, vid);
    loadedUrlsSet.add(url);
  } catch (err) {
    console.warn(`Video preload warning for ${url}:`, err);
  }
}

/**
 * Preloads videos one-by-one sequentially so background downloads never compete
 * with active video playback.
 */
function processNextInQueue() {
  if (isPaused || queueIndex >= VIDEO_LIST.length) return;
  const url = VIDEO_LIST[queueIndex];

  if (loadedUrlsSet.has(url)) {
    queueIndex++;
    processNextInQueue();
    return;
  }

  activePreloadVid = document.createElement('video');
  activePreloadVid.src = url;
  activePreloadVid.preload = 'auto';
  activePreloadVid.muted = true;
  activePreloadVid.playsInline = true;

  const handleNext = () => {
    if (isPaused) return;
    loadedUrlsSet.add(url);
    if (activePreloadVid) {
      preloadedVideoMap.set(url, activePreloadVid);
      activePreloadVid.removeEventListener('canplaythrough', handleNext);
      activePreloadVid.removeEventListener('error', handleNext);
    }
    queueIndex++;
    // Delay before processing next item to leave headroom for UI
    preloadTimeoutId = setTimeout(processNextInQueue, 800);
  };

  activePreloadVid.addEventListener('canplaythrough', handleNext, { once: true });
  activePreloadVid.addEventListener('error', handleNext, { once: true });
  activePreloadVid.load();
}

/**
 * Initializes sequential preloader on app startup.
 */
export function initVideoPreloader() {
  if (isPreloadingInitiated || typeof window === 'undefined') return;
  isPreloadingInitiated = true;
  // Delay initial background preloader by 2 seconds so landing UI loads smoothly first
  setTimeout(() => {
    if (!isPaused) processNextInQueue();
  }, 2000);
}

/**
 * Gets a preloaded video element if available.
 */
export function getPreloadedVideo(url: string): HTMLVideoElement | undefined {
  return preloadedVideoMap.get(url);
}

/**
 * Returns whether a given video URL has been loaded into memory cache.
 */
export function isVideoLoaded(url: string): boolean {
  return loadedUrlsSet.has(url);
}
