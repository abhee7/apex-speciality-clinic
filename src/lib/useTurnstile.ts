"use client";

import { useCallback, useRef, useState } from "react";

/** The parts of Cloudflare's Turnstile API used here. */
type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string | undefined;
  getResponse: (widgetId: string) => string | undefined;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading: Promise<TurnstileApi> | null = null;

/** Adds Cloudflare's script once, the first time a form with a widget appears. */
function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile did not start")));
    script.onerror = () => {
      script.remove();
      loading = null; // a later form may try again
      reject(new Error("Turnstile could not load"));
    };
    document.head.append(script);
  });
  return loading;
}

/**
 * Cloudflare Turnstile, rendered explicitly into `ref`. Does nothing without a site key.
 * The widget is removed when its container leaves the page, and rendered again when a new one appears.
 */
export function useTurnstile(siteKey: string) {
  const widget = useRef<string | undefined>(undefined);
  /** True when the script or the check itself failed, so the visitor can be told. */
  const [failed, setFailed] = useState(false);

  // A ref callback with a cleanup (React 19), so it follows the container rather than the component.
  const ref = useCallback((element: HTMLDivElement | null) => {
    if (!element || !siteKey) return;
    let gone = false;
    let id: string | undefined;
    loadTurnstile().then(
      (api) => {
        if (gone) return;
        try {
          id = api.render(element, {
            sitekey: siteKey,
            theme: "light",
            size: "flexible",
            callback: () => setFailed(false),
            "error-callback": () => {
              setFailed(true);
              return true; // handled here, so Turnstile doesn't throw
            },
          });
          widget.current = id;
        } catch {
          setFailed(true);
        }
      },
      () => { if (!gone) setFailed(true); },
    );
    return () => {
      gone = true;
      if (id) window.turnstile?.remove(id);
      if (widget.current === id) widget.current = undefined;
    };
  }, [siteKey]);

  /** The current token, or "" when the check isn't complete. */
  const getToken = useCallback(() => (widget.current ? window.turnstile?.getResponse(widget.current) ?? "" : ""), []);

  /** A token works once, so get a fresh one after every attempt. */
  const reset = useCallback(() => {
    if (widget.current) window.turnstile?.reset(widget.current);
  }, []);

  return { enabled: Boolean(siteKey), ref, getToken, reset, failed };
}
