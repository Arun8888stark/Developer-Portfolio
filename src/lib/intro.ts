export const INTRO_KEY = "intro-seen";

// Runs in <head> before first paint. Marks the intro as seen for returning
// visitors and for people who prefer reduced motion.
export const introBootScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="seen"}}catch(e){}})();`;