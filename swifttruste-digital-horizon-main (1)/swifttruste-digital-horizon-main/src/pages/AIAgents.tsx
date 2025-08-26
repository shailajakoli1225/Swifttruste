import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, MessageSquare, Zap, Shield, ExternalLink } from 'lucide-react';
import { getProjectsByCategory } from '@/data/projects';

const AIAgents = () => {
  const [selectedUseCase, setSelectedUseCase] = useState<string | null>(null);
  const projects = getProjectsByCategory('ai-agents');

  const services = [
    {
      icon: Brain,
      title: 'Custom AI Agents',
      description: 'Intelligent agents tailored to your specific business needs and workflows.'
    },
    {
      icon: MessageSquare,
      title: 'Conversational AI',
      description: 'Advanced chatbots and virtual assistants for customer engagement.'
    },
    {
      icon: Zap,
      title: 'Automation Agents',
      description: 'AI-powered automation for repetitive tasks and decision making.'
    },
    {
      icon: Shield,
      title: 'Enterprise Integration',
      description: 'Secure AI agents that integrate seamlessly with your existing systems.'
    }
  ];

  const useCases = [
    {
      title: 'Customer Support',
      description: '24/7 intelligent customer service with human-like interactions',
      benefits: ['Instant responses', 'Multi-language support', 'Escalation handling', 'Analytics tracking']
    },
    {
      title: 'Sales Automation',
      description: 'AI agents that qualify leads and assist with sales processes',
      benefits: ['Lead qualification', 'Meeting scheduling', 'Follow-up automation', 'CRM integration']
    },
    {
      title: 'Data Analysis',
      description: 'Intelligent agents that analyze data and provide insights',
      benefits: ['Real-time analysis', 'Pattern recognition', 'Predictive insights', 'Report generation']
    },
    {
      title: 'Content Generation',
      description: 'AI agents for creating marketing content and documentation',
      benefits: ['Content creation', 'Brand consistency', 'SEO optimization', 'Multi-format output']
    }
  ];

  const capabilities = [
    'Natural Language Processing',
    'Machine Learning Models',
    'Context Awareness',
    'Multi-modal Input',
    'Real-time Learning',
    'Integration APIs',
    'Security & Compliance',
    'Performance Monitoring'
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 glow-text">
            AI Agents Development
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-body">
            Build intelligent AI agents that understand, learn, and act on your behalf. 
            Transform your business operations with cutting-edge artificial intelligence.
          </p>
          <Button size="lg" className="animate-glow-pulse">
            Build Your AI Agent
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">AI Agent Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="glass-card hover:glow-border transition-all duration-300">
                <CardHeader className="text-center">
                  <service.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <CardTitle className="font-heading">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center font-body">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">AI Agent Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((useCase, index) => (
              <Card 
                key={index} 
                className={`glass-card hover:glow-border transition-all duration-300 cursor-pointer ${
                  selectedUseCase === useCase.title ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedUseCase(selectedUseCase === useCase.title ? null : useCase.title)}
              >
                <CardHeader>
                  <CardTitle className="font-heading">{useCase.title}</CardTitle>
                  <CardDescription className="font-body">
                    {useCase.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-heading font-semibold">Key Benefits:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {useCase.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Featured AI Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="glass-card overflow-hidden hover:glow-border transition-all duration-300">
                <div className="aspect-video bg-gradient-card flex items-center justify-center">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-heading flex items-center justify-between">
                    {project.title}
                    {project.demoUrl && (
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                  </CardTitle>
                  <CardDescription className="font-body">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-heading font-semibold">Capabilities:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Capabilities */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Our AI Capabilities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {capabilities.map((capability, index) => (
              <div key={index} className="glass-card p-4 text-center hover:glow-border transition-all duration-300">
                <span className="font-body font-medium">{capability}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Development Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Requirements Analysis',
                description: 'Understanding your business needs and defining AI agent objectives.'
              },
              {
                step: '02',
                title: 'Model Training',
                description: 'Training and fine-tuning AI models for your specific use case.'
              },
              {
                step: '03',
                title: 'Integration & Deployment',
                description: 'Seamlessly integrating the AI agent into your existing systems.'
              }
            ].map((phase, index) => (
              <Card key={index} className="glass-card text-center">
                <CardHeader>
                  <div className="text-4xl font-heading font-bold text-primary mb-2">{phase.step}</div>
                  <CardTitle className="font-heading">{phase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-body">
                    {phase.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-4">Ready to Build Your AI Agent?</h2>
            <p className="text-muted-foreground mb-6 font-body">
              Let's create an intelligent AI agent that transforms your business operations and customer experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="animate-glow-pulse">
                Start AI Project
              </Button>
              <Button variant="outline" size="lg">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIAgents;