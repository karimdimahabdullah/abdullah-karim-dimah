import { useEffect } from 'react'

// Two identical copies sit side by side, so one copy's width (half the total) is the loop length.
export function wrap(pos, half) {
  if (half <= 0) return pos
  return ((pos % half) + half) % half
}

// Drifts a horizontally scrollable strip left forever, but stays a normal scroller:
// a finger, mouse hover or keyboard focus takes over, and the drift resumes 2s after they let go.
export function useMarquee(ref, speed = 60) {
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let held = false, idleUntil = 0, last = performance.now(), pos = el.scrollLeft, raf
    const hold = () => { held = true }
    const release = () => { held = false; idleUntil = performance.now() + 2000 }
    const mouse = (fn) => (e) => { if (e.pointerType === 'mouse') fn() }
    const tick = (now) => {
      const dt = Math.min(now - last, 50) // a backgrounded tab must not jump the strip
      last = now
      if (held || now < idleUntil) pos = el.scrollLeft // follow the visitor's own scrolling
      else el.scrollLeft = pos = wrap(pos + (speed * dt) / 1000, el.scrollWidth / 2)
      raf = requestAnimationFrame(tick)
    }
    const on = [['touchstart', hold], ['touchend', release], ['touchcancel', release], ['focusin', hold], ['focusout', release], ['pointerenter', mouse(hold)], ['pointerleave', mouse(release)]]
    on.forEach(([t, fn]) => el.addEventListener(t, fn, { passive: true }))
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); on.forEach(([t, fn]) => el.removeEventListener(t, fn)) }
  }, [ref, speed])
}
