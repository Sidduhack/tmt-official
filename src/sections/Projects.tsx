import React from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Eye, ExternalLink, Rocket, Code, Database } from 'tabler-icons-react';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: 'Healthcare AI Platform',
      client: 'MedTech Solutions',
      description: 'AI-powered diagnostic system that analyzes medical images with 98% accuracy, reducing diagnosis time by 60%.',
      tags: ['Computer Vision', 'Healthcare', 'ML'],
      image: '/images/projects/healthcare-ai.jpg',
      link: '#',
      icon: <Rocket size={48} className="text-primary" />,
    },
    {
      id: 2,
      title: 'Autonomous Delivery System',
      client: 'LogiTech',
      description: 'Computer vision and reinforcement learning for last-mile autonomous delivery robots in urban environments.',
      tags: ['Robotics', 'Computer Vision', 'Reinforcement Learning'],
      image: '/images/projects/autonomous-delivery.jpg',
      link: '#',
      icon: <Code size={48} className="text-primary" />,
    },
    {
      id: 3,
      title: 'Financial Fraud Detection',
      client: 'GlobalBank',
      description: 'Real-time fraud detection system using deep learning that processes 10,000 transactions per second.',
      tags: ['FinTech', 'Deep Learning', 'Real-time'],
      image: '/images/projects/fraud-detection.jpg',
      link: '#',
      icon: <Database size={48} className="text-primary" />,
    },
    {
      id: 4,
      title: 'Smart Manufacturing Platform',
      client: 'IndustrialTech',
      description: 'Predictive maintenance system that reduces equipment downtime by 40% using IoT sensor data.',
      tags: ['IoT', 'Predictive Analytics', 'Manufacturing'],
      image: '/images/projects/smart-manufacturing.jpg',
      link: '#',
      icon: <Eye size={48} className="text-primary" />,
    },
    {
      id: 5,
      title: 'Retail Personalization Engine',
      client: 'ShopSmart',
      description: 'AI-driven recommendation system that increases conversion rates by 35% through personalized shopping experiences.',
      tags: ['E-commerce', 'Recommendation Systems', 'NLP'],
      image: '/images/projects/retail-personalization.jpg',
      link: '#',
      icon: <Rocket size={48} className="text-primary" />,
    },
    {
      id: 6,
      title: 'Autonomous Vehicle Simulation',
      client: 'AutoDrive',
      description: 'High-fidelity simulation platform for training and validating autonomous vehicle AI models.',
      tags: ['Autonomous Vehicles', 'Simulation', 'Computer Vision'],
      image: '/images/projects/autonomous-vehicle.jpg',
      link: '#',
      icon: <Code size={48} className="text-primary" />,
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 fade-in-up"> Our Projects </h2>
          <p className="text-text-muted max-w-2xl mx-auto fade-in-up" data-delay="0.1s">
            Real-world implementations of our AI solutions across healthcare, finance, retail, and autonomous systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              variant="project"
              className="fade-in-up group cursor-pointer"
              data-delay={`${index * 0.1}s`}
              onClick={() => window.open(project.link, '_blank')}
            >
              <div className="aspect-video bg-black rounded-lg overflow-hidden mb-4 relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                  <p className="text-sm text-text-muted mb-3 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-surface/80 backdrop-blur-sm px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-surface rounded-lg">{project.icon}</div>
                  <div>
                    <h4 className="font-medium">{project.title}</h4>
                    <p className="text-sm text-text-muted">{project.client}</p>
                  </div>
                </div>
                <Button variant="icon" size="sm" aria-label="View Project">
                  <ExternalLink size={20} />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="primary" size="lg">
            View All Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
