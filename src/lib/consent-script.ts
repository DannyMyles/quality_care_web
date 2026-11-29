/**
 * Runs in <head> before the first paint: marks <html data-consent-set> for visitors who have already
 * answered the cookie banner, so CSS keeps the banner hidden and it never flashes. Kept tiny and
 * dependency-free; it must match the storage key in lib/consent.ts.
 */
export const consentScript = `try{if(localStorage.getItem("qc-cookie-consent"))document.documentElement.setAttribute("data-consent-set","")}catch(e){}`
