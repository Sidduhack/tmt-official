import React from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Brain, Cloud, Cpu, Code, Server } from 'tabler-icons-react'

const Services: React.FC = () => {
  const services = [
    {
      icon: <Brain size={48} className="text-primary" />,
      title: 'AI Development',
      description: 'Custom neural networks, computer vision, and NLP solutions tailored to your business.',
      features: ['Neural Architecture Search', 'Model Optimization', 'Real-time Processing'],
    },
    {
      icon: <Cloud size={48} className="text-primary" />,
      title: 'Cloud Solutions',
      description: 'Scalable, secure cloud infrastructure for AI workloads with 99.9% uptime.',
      features: ['Auto-scaling', 'Multi-cloud Support', 'Data Security'],
    },
    {
      icon: <Cpu size={48} className="text-primary" />,
      title: 'Edge Computing',
      description: 'Deploy AI models on edge devices for low-latency, offline-capable applications.',
      features: ['TensorFlow Lite', 'ONNX Runtime', 'Custom Hardware'],
    },
    {
      icon: <Code size={48} className="text-primary" />,
      title: 'API Development',
      description: 'RESTful and GraphQL APIs for seamless integration with your systems.',
      features: ['Documentation', 'SDKs', 'Webhooks'],
    },
    {
      icon: <Server size={48} className="text-primary" />,
      title: 'DevOps & MLOps',
      description: 'End-to-end machine learning operations with CI/CD pipelines.',
      features: ['Automated Training', 'Model Monitoring', 'A/B Testing'],
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 fade-in-up">
            Our Services
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto fade-in-up" data-delay="0.1s">
            From custom AI development to cloud infrastructure, we provide end-to-end
            solutions that drive innovation and efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              variant="feature"
              className="fade-in-up"
              data-delay={`\${index * 0.1}s`}
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-text-muted mb-6">{service.description}</p>
              <ul className="space-y-2 text-text-muted mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <span className="text-primary mr-2">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button variant="ghost" size="sm">
                Learn More
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="primary" size="lg">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Services
