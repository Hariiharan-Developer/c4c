export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Analytics-ready event stub for CTA and booking interactions.
 * Replace or extend with GA4 / Meta Pixel / PostHog when ready.
 */
export function trackEvent(
  eventName: string,
  payload?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") {
    return;
  }

  const win = window as Window & {
    dataLayer?: Array<Record<string, unknown>>;
  };

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: eventName,
      ...payload,
    });
  }
}
