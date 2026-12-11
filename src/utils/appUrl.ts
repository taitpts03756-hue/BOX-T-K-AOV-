export const SHARED_APP_URL = 'https://ais-pre-ltdly2hnmbdmdqdzbvcn6s-595728183109.asia-east1.run.app';

export function getPublicAppUrl(): string {
  if (typeof window !== 'undefined') {
    // If running in browser and already on shared app URL, return that
    if (window.location.origin.includes('ais-pre-')) {
      return window.location.origin;
    }
    // If in dev environment, return the current origin so the user can test opening it
    if (window.location.origin && window.location.origin.includes('run.app')) {
      return window.location.origin;
    }
  }
  return SHARED_APP_URL;
}
