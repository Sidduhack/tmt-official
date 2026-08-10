import React from 'react'
import Card from '../components/ui/Card'
import Stat from '../components/ui/Stats'
import Timeline from '../components/ui/Timeline'
import { Building, Users, Code, Rocket } from 'tabler-icons-react'

const About: React.FC = () => {
  const timelineItems = [
    {
      year: '2010',
      title: 'Founded in Silicon Valley',
      description: 'Started by a team of ex-NASA engineers passionate about AI.',
    },
    {
      year: '2015',
      title: 'First AI Product Launch',
      description: 'Released our first machine learning platform for enterprise.',
    },
    {
      year: '2018',
      title: 'Series A Funding',
      description: 'Raised \$10M from top-tier investors.',
    },
    {
      year: '2020',
      title: 'AI Research Lab',
      description: 'Established dedicated AI research facility in Boston.',
    },
    {
      year: '2023',
      title: '100+ Projects Completed',
      description: 'Delivered cutting-edge solutions to Fortune 500 companies.',
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 fade-in-up">
              About TMT OFFICIAL
            </h2>
            <p className="text-text-muted mb-6 fade-in-up" data-delay="0.1s">
              We are a team of passionate engineers, designers, and researchers dedicated to
              building the next generation of AI-powered technologies. Our mission is to
              make artificial intelligence accessible and impactful for businesses worldwide.
            </p>
            <p className="text-text-muted mb-8 fade-in-up" data-delay="0.2s">
              Founded in 2010 by former NASA engineers, we've grown into a global leader
              in AI innovation, serving clients across healthcare, finance, and
              autonomous systems.
            </p>
            <div className="flex flex-wrap gap-4 fade-in-up" data-delay="0.3s">
              <Card variant="feature" className="w-24 h-24 flex items-center justify-center">
                <Building size={32} className="text-primary" />
              </Card>
              <Card variant="feature" className="w-24 h-24 flex items-center justify-center">
                <Users size={32} className="text-primary" />
              </Card>
              <Card variant="feature" className="w-24 h-24 flex items-center justify-center">
                <Code size={32} className="text-primary" />
              </Card>
              <Card variant="feature" className="w-24 h-24 flex items-center justify-center">
                <Rocket size={32} className="text-primary" />
              </Card>
            </div>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <Stat value={100} label="Projects Completed" />
              <Stat value={50} label="Happy Clients" />
              <Stat value={200} label="Team Members" />
              <Stat value={99} label="Client Satisfaction" />
            </div>
            <div className="bg-surface rounded-xl p-6">
              <h3 className="font-semibold mb-4">Our Values</h3>
              <ul className="space-y-2 text-text-muted">
                <li>• Innovation First</li>
                <li>• Technical Excellence</li>
                <li>• Customer Obsession</li>
                <li>• Transparency</li>
                <li>• Continuous Learning</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h3 className="text-2xl font-semibold mb-8 fade-in-up">Our Journey</h3>
          <Timeline items={timelineItems} />
        </div>
      </div>
    </section>
  )
}

export default About
