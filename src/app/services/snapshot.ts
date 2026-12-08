import { afterNextRender, Signal, signal } from '@angular/core';

/**
 * Loads a build-time JSON snapshot (public/assets/*.json) in the browser.
 * Returns a signal that stays null during prerendering and until the file
 * arrives, or if it doesn't exist yet. Must be called in an injection
 * context (a constructor or field initializer).
 */
export function snapshot<T>(path: string, onLoad?: (data: T | null) => void): Signal<T | null> {
  const data = signal<T | null>(null);
  afterNextRender(() => {
    fetch(path)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: T | null) => {
        data.set(d);
        onLoad?.(d);
      })
      .catch(() => {});
  });
  return data.asReadonly();
}
