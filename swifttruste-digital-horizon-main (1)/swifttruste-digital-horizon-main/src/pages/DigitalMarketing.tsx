import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Megaphone, Users, Mail, BarChart3 } from 'lucide-react';
import { getProjectsByCategory } from '@/data/projects';

const DigitalMarketing = () => {
  const projects = getProjectsByCategory('digital-marketing');

  const services = [
    {
      icon: Megaphone,
      title: 'Social Media Marketing',
      description: 'Engage your audience across all social platforms with targeted campaigns.'
    },
    {
      icon: Mail,
      title: 'Email Marketing',
      description: 'Nurture leads and customers with personalized email automation.'
    },
    {
      icon: Users,
      title: 'Content Marketing',
      description: 'Create valuable content that attracts and converts your target audience.'
    },
    {
      icon: BarChart3,
      title: 'PPC Advertising',
      description: 'Drive immediate results with optimized pay-per-click campaigns.'
    }
  ];

  const platforms = [
    {
      name: 'Google Ads',
      description: 'Search, Display, Shopping, and YouTube advertising',
      features: ['Keyword targeting', 'Audience segmentation', 'Conversion tracking', 'A/B testing']
    },
    {
      name: 'Facebook & Instagram',
      description: 'Social media advertising and organic content strategy',
      features: ['Custom audiences', 'Lookalike targeting', 'Video campaigns', 'Story ads']
    },
    {
      name: 'LinkedIn Marketing',
      description: 'B2B marketing and professional networking campaigns',
      features: ['Lead generation', 'Sponsored content', 'InMail campaigns', 'Company pages']
    },
    {
      name: 'Email Automation',
      description: 'Automated email sequences and newsletter campaigns',
      features: ['Drip campaigns', 'Behavioral triggers', 'Segmentation', 'Analytics']
    }
  ];

  const marketingMetrics = [
    { metric: 'Average ROAS', value: '4.2x', description: 'Return on ad spend' },
    { metric: 'Lead Generation', value: '300%', description: 'Increase in qualified leads' },
    { metric: 'Conversion Rate', value: '85%', description: 'Improvement average' },
    { metric: 'Client Success Rate', value: '98%', description: 'Campaigns meeting goals' }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 glow-text">
            Digital Marketing
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-body">
            Grow your business with data-driven digital marketing strategies. 
            From social media to PPC campaigns, we deliver measurable results that drive ROI.
          </p>
          <Button size="lg" className="animate-glow-pulse">
            Grow Your Business
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Marketing Services</h2>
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

      {/* Marketing Metrics */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Marketing Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {marketingMetrics.map((result, index) => (
              <Card key={index} className="glass-card text-center hover:glow-border transition-all duration-300">
                <CardHeader>
                  <div className="text-4xl font-heading font-bold text-primary mb-2">{result.value}</div>
                  <CardTitle className="font-heading text-lg">{result.metric}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-body">
                    {result.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Marketing Platforms */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Marketing Platforms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {platforms.map((platform, index) => (
              <Card key={index} className="glass-card hover:glow-border transition-all duration-300">
                <CardHeader>
                  <CardTitle className="font-heading">{platform.name}</CardTitle>
                  <CardDescription className="font-body">
                    {platform.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-heading font-semibold">Key Features:</h4>
                    <div className="flex flex-wrap gap-2">
                      {platform.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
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
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Marketing Success Stories</h2>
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
                    <h4 className="font-heading font-semibold">Campaign Features:</h4>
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

      {/* Marketing Process */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Our Marketing Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Strategy & Planning',
                description: 'Market research, competitor analysis, and campaign planning.'
              },
              {
                step: '02',
                title: 'Creative Development',
                description: 'Compelling ad creatives, copy, and content creation.'
              },
              {
                step: '03',
                title: 'Campaign Launch',
                description: 'Multi-platform campaign deployment and optimization.'
              },
              {
                step: '04',
                title: 'Analysis & Optimization',
                description: 'Performance tracking and continuous campaign improvement.'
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

      {/* Marketing Services List */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Complete Marketing Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Google Ads Management',
              'Facebook & Instagram Ads',
              'LinkedIn Marketing',
              'Email Marketing Automation',
              'Content Marketing Strategy',
              'Social Media Management',
              'Influencer Marketing',
              'Video Marketing',
              'Marketing Analytics',
              'Conversion Rate Optimization',
              'Landing Page Design',
              'Marketing Automation Setup'
            ].map((service, index) => (
              <div key={index} className="glass-card p-4 flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                <span className="font-body">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-4">Ready to Scale Your Marketing?</h2>
            <p className="text-muted-foreground mb-6 font-body">
              Get a free marketing audit and discover how we can grow your business with proven strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="animate-glow-pulse">
                Free Marketing Audit
              </Button>
              <Button variant="outline" size="lg">
                View Case Studies
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DigitalMarketing;