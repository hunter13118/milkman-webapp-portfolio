import { useEffect, useRef, useState } from "react";

/**
 * Dimmed, muted, looping demo clip shown behind the sign-in card of a /projects/<slug>/ app.
 *
 * Clips are listed in the portfolio's /hub/demos/manifest.json, keyed by app slug, so a new
 * or re-recorded clip only needs a manifest change, not a rebuild of the app.
 * Every demo asset must be public domain (see docs/demo-videos.md).
 *
 * Add ?demo=test to the app URL to load the test pattern and check the slot.
 */
const MANIFEST_URL = "/hub/demos/manifest.json";
const NARROW_QUERY = "(max-width: 700px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** "/projects/gyokan/" -> "gyokan" */
export function demoSlugFromBase(base = import.meta.env.BASE_URL || "/") {
  const match = String(base).match(/\/projects\/([^/]+)\/?$/);
  return match ? match[1] : null;
}

function hasMedia(clip) {
  return Boolean(clip && ((clip.sources && clip.sources.length) || clip.poster));
}

/** Loads this app's clip from the manifest; null when there is none. */
export function useDemoClip(slug = demoSlugFromBase()) {
  const [clip, setClip] = useState(null);
  useEffect(() => {
    if (!slug || typeof window === "undefined" || typeof fetch !== "function") return undefined;
    const testMode = new URLSearchParams(window.location.search).get("demo") === "test";
    const key = testMode ? "_test" : slug;
    let cancelled = false;
    fetch(MANIFEST_URL, { cache: "no-cache" })
      .then((res) => (res.ok ? res.json() : null))
      .then((manifest) => {
        const found = manifest && manifest.clips && manifest.clips[key];
        if (!cancelled && hasMedia(found)) setClip(found);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [slug]);
  return clip;
}

function useMedia(query) {
  const get = () =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia(query).matches
      : false;
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, [query]);
  return matches;
}

function prefersLessData() {
  if (typeof navigator === "undefined") return false;
  const conn = navigator.connection;
  if (!conn) return false;
  return Boolean(conn.saveData) || /(^|-)2g$/.test(conn.effectiveType || "");
}

export function useNarrowScreen() {
  return useMedia(NARROW_QUERY);
}

/** Full-screen layer that sits behind the sign-in card. Renders nothing without a clip. */
export function DemoBackdrop({ clip }) {
  const reducedMotion = useMedia(REDUCED_MOTION_QUERY);
  const narrow = useMedia(NARROW_QUERY);
  const [lessData] = useState(prefersLessData);
  const [userChoice, setUserChoice] = useState(null); // null = follow the defaults
  const [ready, setReady] = useState(false);
  const videoRef = useRef(null);

  const sources = (clip && clip.sources) || [];
  const canPlay = sources.length > 0;
  const autoPlay = canPlay && !reducedMotion && !lessData;
  const playing = canPlay && (userChoice === null ? autoPlay : userChoice);

  // Narrow screens get the portrait cut first when there is one.
  const ordered =
    narrow && clip && clip.portrait
      ? [{ src: clip.portrait, type: "video/mp4" }, ...sources]
      : sources;

  useEffect(() => {
    const onVisibility = () => {
      const v = videoRef.current;
      if (!v) return;
      if (document.hidden) v.pause();
      else if (playing) v.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [playing]);

  if (!hasMedia(clip)) return null;

  const attachVideo = (el) => {
    videoRef.current = el;
    if (!el) return;
    // iOS only autoplays inline video that is muted as an attribute, not just a property.
    el.muted = true;
    el.defaultMuted = true;
    el.setAttribute("muted", "");
    el.play?.().catch(() => {});
  };

  const fill = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  return (
    <>
      <div
        aria-hidden="true"
        data-demo-backdrop=""
        style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}
      >
        {clip.poster ? <img src={clip.poster} alt="" style={fill} /> : null}
        {playing ? (
          <video
            key={narrow ? "narrow" : "wide"}
            ref={attachVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={clip.poster || undefined}
            disablePictureInPicture
            onPlaying={() => setReady(true)}
            style={{ ...fill, opacity: ready ? 1 : 0, transition: "opacity 600ms ease" }}
          >
            {ordered.map((s) => (
              <source key={s.src} src={s.src} type={s.type} />
            ))}
          </video>
        ) : null}
        <div style={{ ...fill, background: "rgba(2, 6, 23, 0.5)" }} />
      </div>
      {canPlay ? (
        <button
          type="button"
          onClick={() => {
            setReady(false);
            setUserChoice(!playing);
          }}
          aria-label={playing ? "Pause the preview video" : "Play the preview video"}
          style={{
            position: "fixed",
            right: 16,
            bottom: 16,
            zIndex: 2,
            padding: "0.4rem 0.8rem",
            borderRadius: 999,
            border: "1px solid rgba(226, 232, 240, 0.35)",
            background: "rgba(15, 23, 42, 0.7)",
            color: "#e2e8f0",
            font: "inherit",
            fontSize: "0.8rem",
            cursor: "pointer",
          }}
        >
          {playing ? "Pause preview" : "Play preview"}
        </button>
      ) : null}
    </>
  );
}
