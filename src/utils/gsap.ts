import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const setupGSAP = () => {
  // Register ScrollTrigger
  ScrollTrigger.refresh()

  // Default settings
  gsap.defaults({
    ease: 'power2.out',
    duration: 0.6,
  })

  // Register plugins
  gsap.registerPlugin(ScrollTrigger)

  return { gsap, ScrollTrigger }
}

export const animateHero = () => {
  const tl = gsap.timeline()

  tl.from('.hero-title', {
    y: 50,
    opacity: 0,
    stagger: 0.1,
  })
    .from('.hero-subtitle', {
      y: 30,
      opacity: 0,
    }, '-=0.3')
    .from('.hero-cta', {
      y: 30,
      opacity: 0,
      stagger: 0.1,
    }, '-=0.2')
    .from('.hero-bg', {
      scale: 1.1,
      opacity: 0,
    }, 0)
}

export const animateSection = (selector: string, animation: string = 'fade-up') => {
  gsap.from(selector, {
    [animation.includes('up') ? 'y' : animation.includes('left') ? 'x' : 'x']: animation.includes('left') ? -20 : animation.includes('right') ? 20 : 20,
    opacity: 0,
    scrollTrigger: {
      trigger: selector,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  })
}

export const animateCounter = (target: string, end: number, duration: number = 2) => {
  gsap.to(target, {
    innerText: end,
    duration,
    snap: { innerText: 1 },
    scrollTrigger: {
      trigger: target,
      start: 'top 80%',
    },
  })
}

