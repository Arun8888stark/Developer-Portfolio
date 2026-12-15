export const THEME_KEY = "theme";

// Runs in <head> before first paint so a saved theme never flashes.
export const themeBootScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t}}catch(e){}})();`;