import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Users, Trophy, Star, ExternalLink, Github } from 'lucide-react';
import { getProjectsByCategory } from '@/data/projects';

const Internships = () => {
  const projects = getProjectsByCategory('internships');

  const programs = [
    {
      icon: Briefcase,
      title: 'Web Development Internship',
      description: '3-6 month program focused on modern web technologies and real client projects.'
    },
    {
      icon: Users,
      title: 'UI/UX Design Internship',
      description: 'Learn design thinking and create user experiences for real-world applications.'
    },
    {
      icon: Trophy,
      title: 'AI/ML Research Internship',
      description: 'Work on cutting-edge AI projects and contribute to research publications.'
    },
    {
      icon: Star,
      title: 'Digital Marketing Internship',
      description: 'Hands-on experience with digital campaigns and marketing analytics.'
    }
  ];

  const benefits = [
    {
      title: 'Real Project Experience',
      description: 'Work on actual client projects and see your code in production.',
      icon: '🚀'
    },
    {
      title: 'Mentorship Program',
      description: 'Get guidance from senior developers and industry experts.',
      icon: '👨‍🏫'
    },
    {
      title: 'Skills Development',
      description: 'Learn latest technologies and best practices in software development.',
      icon: '💻'
    },
    {
      title: 'Portfolio Building',
      description: 'Build a strong portfolio with real-world projects and achievements.',
      icon: '📁'
    },
    {
      title: 'Networking Opportunities',
      description: 'Connect with professionals and expand your industry network.',
      icon: '🤝'
    },
    {
      title: 'Career Guidance',
      description: 'Receive career advice and job placement assistance.',
      icon: '🎯'
    }
  ];

  const requirements = [
    'Basic programming knowledge',
    'Passion for learning and growth',
    'Good communication skills',
    'Commitment to program duration',
    'Portfolio or personal projects (preferred)',
    'Availability for full-time or part-time'
  ];

  const stats = [
    { number: '200+', label: 'Interns Mentored', description: 'Successful program completions' },
    { number: '85%', label: 'Job Placement Rate', description: 'Full-time offers after internship' },
    { number: '40+', label: 'Partner Companies', description: 'Providing internship opportunities' },
    { number: '4.8/5', label: 'Program Rating', description: 'Intern satisfaction score' }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 glow-text">
            Internship Programs
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-body">
            Launch your tech career with hands-on internship programs. 
            Gain real-world experience, build your portfolio, and connect with industry professionals.
          </p>
          <Button size="lg" className="animate-glow-pulse">
            Apply for Internship
          </Button>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Internship Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <Card key={index} className="glass-card hover:glow-border transition-all duration-300">
                <CardHeader className="text-center">
                  <program.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <CardTitle className="font-heading">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center font-body">
                    {program.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Program Success</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="glass-card text-center hover:glow-border transition-all duration-300">
                <CardHeader>
                  <div className="text-4xl font-heading font-bold text-primary mb-2">{stat.number}</div>
                  <CardTitle className="font-heading text-lg">{stat.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-body">
                    {stat.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Why Intern With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="glass-card hover:glow-border transition-all duration-300">
                <CardHeader>
                  <div className="text-4xl mb-4 text-center">{benefit.icon}</div>
                  <CardTitle className="font-heading text-center">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center font-body">
                    {benefit.description}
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
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Intern Projects</h2>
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
                    <h4 className="font-heading font-semibold">Learning Outcomes:</h4>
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

      {/* Requirements */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="font-heading">Requirements</CardTitle>
                <CardDescription className="font-body">
                  What we look for in our interns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {requirements.map((requirement, index) => (
                    <li key={index} className="flex items-center font-body">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {requirement}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="font-heading">Application Process</CardTitle>
                <CardDescription className="font-body">
                  How to join our internship program
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { step: '1', title: 'Apply Online', description: 'Submit your application with resume and portfolio' },
                    { step: '2', title: 'Technical Interview', description: 'Complete coding challenge and technical discussion' },
                    { step: '3', title: 'Final Interview', description: 'Meet with team and discuss your goals' },
                    { step: '4', title: 'Onboarding', description: 'Start your internship journey with us' }
                  ].map((phase, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm mr-3 mt-1">
                        {phase.step}
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold">{phase.title}</h4>
                        <p className="text-sm text-muted-foreground font-body">{phase.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-4">Ready to Start Your Career Journey?</h2>
            <p className="text-muted-foreground mb-6 font-body">
              Join our internship program and gain the experience you need to launch your tech career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="animate-glow-pulse">
                Apply Now
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Internships;