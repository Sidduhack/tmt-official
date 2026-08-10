import { gsap } from 'gsap'

export const rippleEffect = (e: React.MouseEvent<HTMLButtonElement>) => {
  const button = e.currentTarget
  const ripple = document.createElement('span')
  const rect = button.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const x = e.clientX - rect.left - size / 2
  const y = e.clientY - rect.top - size / 2

  ripple.classList.add('ripple')
  ripple.style.width = ripple.style.height = size + 'px'
  ripple.style.left = x + 'px'
  ripple.style.top = y + 'px'

  button.appendChild(ripple)

  setTimeout(() => {
    ripple.remove()
  }, 600)
}

export const buttonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
  const button = e.currentTarget
  gsap.to(button, {
    scale: 1.05,
    duration: 0.2,
  })
}

export const buttonLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
  const button = e.currentTarget
  gsap.to(button, {
    scale: 1,
    duration: 0.2,
  })
}

export const cardHover = (e: React.MouseEvent<HTMLDivElement>) => {
  const card = e.currentTarget
  gsap.to(card, {
    y: -4,
    boxShadow: '0 8px 16px rgba(0, 102, 255, 0.2), 0 0 0 1px rgba(0, 102, 255, 0.1)',
    duration: 0.3,
  })
}

export const cardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
  const card = e.currentTarget
  gsap.to(card, {
    y: 0,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    duration: 0.3,
  })
}

export const modalOpen = (modal: HTMLElement, content: HTMLElement) => {
  gsap.to(modal, {
    opacity: 1,
    pointerEvents: 'auto',
    duration: 0.3,
  })
  gsap.from(content, {
    y: 50,
    opacity: 0,
    duration: 0.4,
    ease: 'back.out(1.7)',
  })
}

export const modalClose = (modal: HTMLElement, content: HTMLElement) => {
  gsap.to(content, {
    y: 50,
    opacity: 0,
    duration: 0.3,
    onComplete: () => {
      gsap.to(modal, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.3,
      })
    },
  })
}
