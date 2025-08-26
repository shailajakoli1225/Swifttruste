import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Code, Zap, Smartphone, Globe } from 'lucide-react';
import { getProjectsByCategory } from '@/data/projects';

const WebDevelopment = () => {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const projects = getProjectsByCategory('web-development');

  const services = [
    {
      icon: Globe,
      title: 'Responsive Web Apps',
      description: 'Modern, fast-loading websites that work perfectly on all devices.'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Lightning-fast load times with advanced optimization techniques.'
    },
    {
      icon: Code,
      title: 'Custom Development',
      description: 'Tailored solutions built with cutting-edge technologies.'
    },
    {
      icon: Smartphone,
      title: 'Progressive Web Apps',
      description: 'Native app experience through modern web technologies.'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 glow-text">
            Web Development
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-body">
            Crafting exceptional web experiences with modern technologies. 
            From responsive websites to complex web applications, we bring your digital vision to life.
          </p>
          <Button size="lg" className="animate-glow-pulse">
            Start Your Project
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Our Web Development Services</h2>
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

      {/* Projects Showcase */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Featured Projects</h2>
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
                    <div className="flex gap-2">
                      {project.demoUrl && (
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      )}
                      {project.githubUrl && (
                        <Button variant="ghost" size="sm">
                          <Github className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardTitle>
                  <CardDescription className="font-body">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="secondary"
                        className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                        onClick={() => setSelectedTech(selectedTech === tech ? null : tech)}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-heading font-semibold">Key Features:</h4>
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

      {/* Technology Stack */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-heading font-bold mb-8">Technologies We Master</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'GraphQL', 'Redis', 'Tailwind CSS'].map((tech) => (
              <div 
                key={tech}
                className={`glass-card p-4 hover:glow-border transition-all duration-300 cursor-pointer ${
                  selectedTech === tech ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedTech(selectedTech === tech ? null : tech)}
              >
                <span className="font-body font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-4">Ready to Build Something Amazing?</h2>
            <p className="text-muted-foreground mb-6 font-body">
              Let's discuss your web development project and create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="animate-glow-pulse">
                Get Free Consultation
              </Button>
              <Button variant="outline" size="lg">
                View More Projects
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WebDevelopment;