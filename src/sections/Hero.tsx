import React, { useEffect } from 'react'
import { animateHero } from '../utils/gsap'
import Button from '../components/ui/Button'
import { BrandGithub, Rocket } from 'tabler-icons-react'

const Hero: React.FC = () => {
  useEffect(() => {
    animateHero()
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-surface to-background"></div>

        {/* Particles */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-2 h-2 bg-primary rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 text-center z-10">
        <h1 className="hero-title text-4xl md:text-6xl font-bold mb-6 opacity-0">
          AI-Powered Solutions<br />
          for the Future
        </h1>
        <p className="hero-subtitle text-lg md:text-xl text-text-muted mb-8 max-w-2xl mx-auto opacity-0">
          Building intelligent systems that redefine what's possible.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center hero-cta opacity-0">
          <Button variant="primary" size="lg">
            <Rocket size={20} />
            Explore AI Studio
          </Button>
          <Button variant="secondary" size="lg">
            View Portfolio
          </Button>
        </div>
        <div className="mt-12 flex justify-center space-x-4">
          <a
            href="https://github.com/tmtofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-icon"
            aria-label="GitHub"
          >
            <BrandGithub size={24} />
          </a>
          <Button variant="ghost" size="sm">
            Learn More
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-text rounded-full flex justify-center">
          <div className="w-1 h-3 bg-text rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
