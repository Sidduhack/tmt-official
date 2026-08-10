import Lenis from '@studio-freight/lenis'

let lenis: Lenis

export const setupLenis = () => {
  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    smoothTouch: false,
    touchMultiplier: 2,
  })

  function raf(time: number) {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }

  requestAnimationFrame(raf)

  return lenis
}

export const destroyLenis = () => {
  if (lenis) {
    lenis.destroy()
  }
}
