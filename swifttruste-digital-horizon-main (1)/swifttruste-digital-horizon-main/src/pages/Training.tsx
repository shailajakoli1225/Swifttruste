import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Code, Users, Award } from 'lucide-react';
import { getProjectsByCategory } from '@/data/projects';

const Training = () => {
  const projects = getProjectsByCategory('training');

  const services = [
    {
      icon: Code,
      title: 'Web Development Bootcamp',
      description: 'Intensive 12-week program covering full-stack development skills.'
    },
    {
      icon: GraduationCap,
      title: 'AI/ML Workshop Series',
      description: 'Hands-on workshops in artificial intelligence and machine learning.'
    },
    {
      icon: Users,
      title: 'Corporate Training',
      description: 'Custom training programs for teams and organizations.'
    },
    {
      icon: Award,
      title: 'Certification Programs',
      description: 'Industry-recognized certifications in various tech domains.'
    }
  ];

  const courses = [
    {
      title: 'Full-Stack Web Development',
      duration: '12 weeks',
      level: 'Beginner to Advanced',
      technologies: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
      highlights: ['Live projects', 'Job placement assistance', '1:1 mentoring', 'Portfolio development']
    },
    {
      title: 'AI & Machine Learning',
      duration: '8 weeks',
      level: 'Intermediate',
      technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
      highlights: ['Real-world datasets', 'Model deployment', 'Industry projects', 'Research guidance']
    },
    {
      title: 'Mobile App Development',
      duration: '10 weeks',
      level: 'Beginner to Intermediate',
      technologies: ['React Native', 'Flutter', 'Firebase', 'App Store', 'Play Store'],
      highlights: ['Cross-platform apps', 'App publishing', 'UI/UX principles', 'Backend integration']
    },
    {
      title: 'Digital Marketing Mastery',
      duration: '6 weeks',
      level: 'All levels',
      technologies: ['Google Ads', 'Facebook Ads', 'SEO', 'Analytics', 'Email Marketing'],
      highlights: ['Campaign management', 'ROI optimization', 'Analytics setup', 'Strategy development']
    }
  ];

  const stats = [
    { number: '500+', label: 'Students Trained', description: 'Successful graduates' },
    { number: '95%', label: 'Job Placement Rate', description: 'Within 6 months' },
    { number: '50+', label: 'Partner Companies', description: 'Hiring our graduates' },
    { number: '4.9/5', label: 'Average Rating', description: 'Student satisfaction' }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 glow-text">
            Training & Education
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-body">
            Master cutting-edge technologies with our comprehensive training programs. 
            From coding bootcamps to AI workshops, we prepare you for the future of tech.
          </p>
          <Button size="lg" className="animate-glow-pulse">
            Start Learning Today
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Training Programs</h2>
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

      {/* Stats Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Training Success</h2>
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

      {/* Courses */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Featured Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course, index) => (
              <Card key={index} className="glass-card hover:glow-border transition-all duration-300">
                <CardHeader>
                  <CardTitle className="font-heading">{course.title}</CardTitle>
                  <CardDescription className="font-body">
                    {course.duration} • {course.level}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-heading font-semibold mb-2">Technologies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {course.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold mb-2">Course Highlights:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {course.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-center">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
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
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Training Programs in Action</h2>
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
                  <CardTitle className="font-heading">{project.title}</CardTitle>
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
                    <h4 className="font-heading font-semibold">Program Features:</h4>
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

      {/* Learning Path */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Your Learning Journey</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Enrollment',
                description: 'Choose your program and complete enrollment process.'
              },
              {
                step: '02',
                title: 'Learning',
                description: 'Hands-on training with expert instructors and real projects.'
              },
              {
                step: '03',
                title: 'Practice',
                description: 'Build portfolio projects and gain practical experience.'
              },
              {
                step: '04',
                title: 'Career',
                description: 'Job placement assistance and career guidance.'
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

      {/* Training Benefits */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Why Choose Our Training</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Industry-experienced instructors',
              'Hands-on project-based learning',
              'Small class sizes for personalized attention',
              'Job placement assistance',
              'Flexible schedules (weekend & evening options)',
              'Modern curriculum updated regularly',
              'One-on-one mentoring sessions',
              'Access to exclusive job portal',
              'Networking opportunities with alumni',
              'Continuous learning support',
              'Industry certification preparation',
              'Career guidance and interview prep'
            ].map((benefit, index) => (
              <div key={index} className="glass-card p-4 flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                <span className="font-body">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-4">Ready to Advance Your Career?</h2>
            <p className="text-muted-foreground mb-6 font-body">
              Join our next cohort and transform your career with industry-relevant skills and hands-on experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="animate-glow-pulse">
                Enroll Now
              </Button>
              <Button variant="outline" size="lg">
                Download Curriculum
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Training;