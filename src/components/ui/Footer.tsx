import React from 'react'
import { BrandGithub, BrandLinkedin, BrandTwitter, Mail } from 'tabler-icons-react'
import Button from './Button'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-surface/50 mt-20 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-bold">TMT OFFICIAL</span>
            </div>
            <p className="text-text-muted text-sm">
              Building intelligent systems that redefine what's possible.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <h4 className="font-semibold mb-4">Company</h4>
            <a href="/about" className="block text-text-muted hover:text-text transition-colors">
              About Us
            </a>
            <a href="/team" className="block text-text-muted hover:text-text transition-colors">
              Team
            </a>
            <a href="/careers" className="block text-text-muted hover:text-text transition-colors">
              Careers
            </a>
            <a href="/privacy" className="block text-text-muted hover:text-text transition-colors">
              Privacy Policy
            </a>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h4 className="font-semibold mb-4">Resources</h4>
            <a href="/blog" className="block text-text-muted hover:text-text transition-colors">
              Blog
            </a>
            <a href="/downloads" className="block text-text-muted hover:text-text transition-colors">
              Downloads
            </a>
            <a href="/docs" className="block text-text-muted hover:text-text transition-colors">
              Documentation
            </a>
            <a href="/support" className="block text-text-muted hover:text-text transition-colors">
              Support
            </a>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold">Subscribe to our newsletter</h4>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-surface rounded-lg px-4 py-2 border border-white/20 focus:outline-none focus:border-primary"
              />
              <Button variant="primary" size="sm">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-text-muted">
              Stay updated with our latest AI innovations and releases.
            </p>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <div className="flex space-x-4 mb-4 md:mb-0">
            <a
              href="https://github.com/tmtofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="GitHub"
            >
              <BrandGithub size={20} />
            </a>
            <a
              href="https://linkedin.com/company/tmtofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="LinkedIn"
            >
              <BrandLinkedin size={20} />
            </a>
            <a
              href="https://twitter.com/tmtofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="Twitter"
            >
              <BrandTwitter size={20} />
            </a>
            <a
              href="mailto:contact@tmtofficial.com"
              className="btn-icon"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
          <p className="text-xs text-text-muted">
            © {currentYear} TMT OFFICIAL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
