import { useScroll, useTransform } from "framer-motion";

// Same as useScroll().scrollYProgress, but passed through a JS transform so Framer
// doesn't hand it to the browser's native ScrollTimeline. The native path computes
// wrong ranges for targets that contain sticky/pinned children (and differs across
// browsers), which made pinned sections show stale frames.
export function useScrollProgress(ref, offset) {
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return useTransform(scrollYProgress, (v) => v);
}
