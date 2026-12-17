/**
 * Automatic 100% Fullscreen Mode Helper
 * Ensures the website opens in 100% full screen on user interaction.
 */

let hasEnforcedFullscreen = false;

/**
 * Requests true 100% fullscreen mode on the document element across all browsers.
 */
export function enableFullscreen() {
  try {
    const docEl = document.documentElement as any;
    if (
      !document.fullscreenElement &&
      !(document as any).webkitFullscreenElement &&
      !(document as any).msFullscreenElement
    ) {
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      } else if (docEl.msRequestFullscreen) {
        docEl.msRequestFullscreen();
      }
    }
  } catch (err) {
    // Ignore browser user-gesture restrictions gracefully
  }
}

/**
 * Attaches global click, pointer, and keydown listeners to automatically launch fullscreen mode
 * on the user's first interaction anywhere on the website.
 */
export function initGlobalFullscreenEnforcer() {
  if (hasEnforcedFullscreen || typeof window === 'undefined') return;
  hasEnforcedFullscreen = true;

  const handleUserInteraction = () => {
    enableFullscreen();
  };

  window.addEventListener('click', handleUserInteraction, { capture: true, passive: true });
  window.addEventListener('pointerdown', handleUserInteraction, { capture: true, passive: true });
  window.addEventListener('keydown', handleUserInteraction, { capture: true, passive: true });
  window.addEventListener('touchstart', handleUserInteraction, { capture: true, passive: true });
}
