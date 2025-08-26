import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Database, Server, Smartphone, Cloud, ExternalLink, Github } from 'lucide-react';
import { getProjectsByCategory } from '@/data/projects';

const FullstackDevelopment = () => {
  const projects = getProjectsByCategory('fullstack-development');

  const services = [
    {
      icon: Server,
      title: 'Backend Development',
      description: 'Robust server-side architecture with APIs, databases, and cloud integration.'
    },
    {
      icon: Smartphone,
      title: 'Frontend Development',
      description: 'Modern, responsive user interfaces with excellent user experience.'
    },
    {
      icon: Database,
      title: 'Database Design',
      description: 'Scalable database architecture for optimal performance and reliability.'
    },
    {
      icon: Cloud,
      title: 'Cloud Deployment',
      description: 'Secure, scalable cloud infrastructure with automated deployment pipelines.'
    }
  ];

  const techStacks = [
    {
      name: 'MERN Stack',
      technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
      description: 'Full JavaScript stack for rapid development'
    },
    {
      name: 'Django + React',
      technologies: ['Python', 'Django', 'PostgreSQL', 'React'],
      description: 'Robust backend with modern frontend'
    },
    {
      name: 'Next.js Full-Stack',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      description: 'Modern full-stack React framework'
    },
    {
      name: 'Laravel + Vue',
      technologies: ['PHP', 'Laravel', 'Vue.js', 'MySQL'],
      description: 'Elegant PHP framework with reactive frontend'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 glow-text">
            Full-Stack Development
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-body">
            Complete end-to-end web applications built with modern technologies. 
            From concept to deployment, we handle every aspect of your digital product.
          </p>
          <Button size="lg" className="animate-glow-pulse">
            Start Your Project
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Full-Stack Services</h2>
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

      {/* Technology Stacks */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Technology Stacks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {techStacks.map((stack, index) => (
              <Card key={index} className="glass-card hover:glow-border transition-all duration-300">
                <CardHeader>
                  <CardTitle className="font-heading">{stack.name}</CardTitle>
                  <CardDescription className="font-body">
                    {stack.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {stack.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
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
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Featured Full-Stack Projects</h2>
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
                      <Badge key={tech} variant="secondary">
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

      {/* Development Process */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Our Development Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Planning',
                description: 'Requirements analysis, architecture design, and technology selection.'
              },
              {
                step: '02',
                title: 'Development',
                description: 'Agile development with regular updates and client feedback.'
              },
              {
                step: '03',
                title: 'Testing',
                description: 'Comprehensive testing including unit, integration, and user testing.'
              },
              {
                step: '04',
                title: 'Deployment',
                description: 'Cloud deployment with CI/CD pipelines and monitoring setup.'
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

      {/* Features We Deliver */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">What We Deliver</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'User Authentication & Authorization',
              'RESTful APIs & GraphQL',
              'Real-time Features (WebSockets)',
              'Database Design & Optimization',
              'Payment Gateway Integration',
              'Cloud Infrastructure Setup',
              'Automated Testing Suite',
              'CI/CD Pipeline Configuration',
              'Performance Monitoring',
              'Security Implementation',
              'Documentation & Training',
              'Ongoing Support & Maintenance'
            ].map((feature, index) => (
              <div key={index} className="glass-card p-4 flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                <span className="font-body">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-4">Ready to Build Your Full-Stack Application?</h2>
            <p className="text-muted-foreground mb-6 font-body">
              Let's create a complete web application that scales with your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="animate-glow-pulse">
                Start Development
              </Button>
              <Button variant="outline" size="lg">
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FullstackDevelopment;