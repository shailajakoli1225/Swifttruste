import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, TrendingUp, Target, BarChart } from 'lucide-react';
import { getProjectsByCategory } from '@/data/projects';

const SEO = () => {
  const projects = getProjectsByCategory('seo');

  const services = [
    {
      icon: Search,
      title: 'Technical SEO',
      description: 'Optimize website structure, speed, and crawlability for search engines.'
    },
    {
      icon: TrendingUp,
      title: 'Content Strategy',
      description: 'Create SEO-optimized content that ranks and converts visitors.'
    },
    {
      icon: Target,
      title: 'Keyword Research',
      description: 'Find high-value keywords that drive qualified traffic to your site.'
    },
    {
      icon: BarChart,
      title: 'Analytics & Reporting',
      description: 'Track performance and provide actionable insights for improvement.'
    }
  ];

  const seoAreas = [
    {
      title: 'On-Page SEO',
      description: 'Optimize individual pages for target keywords and user experience.',
      techniques: ['Title Optimization', 'Meta Descriptions', 'Header Tags', 'Internal Linking', 'Schema Markup', 'Image Optimization']
    },
    {
      title: 'Technical SEO',
      description: 'Improve website technical foundation for better search engine crawling.',
      techniques: ['Site Speed', 'Mobile Optimization', 'SSL Certificates', 'XML Sitemaps', 'Robots.txt', 'Core Web Vitals']
    },
    {
      title: 'Off-Page SEO',
      description: 'Build authority and trust through external signals and link building.',
      techniques: ['Link Building', 'Brand Mentions', 'Social Signals', 'Directory Listings', 'Guest Posting', 'PR Outreach']
    },
    {
      title: 'Local SEO',
      description: 'Dominate local search results and Google My Business listings.',
      techniques: ['GMB Optimization', 'Local Citations', 'Reviews Management', 'Local Keywords', 'NAP Consistency', 'Local Content']
    }
  ];

  const results = [
    { metric: 'Average Traffic Increase', value: '250%', period: '6 months' },
    { metric: 'Keywords Ranked', value: '500+', period: 'Top 10 positions' },
    { metric: 'Conversion Rate Boost', value: '180%', period: 'Organic traffic' },
    { metric: 'Client Retention Rate', value: '95%', period: 'Long-term success' }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 glow-text">
            SEO Services
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-body">
            Drive organic traffic and dominate search results with data-driven SEO strategies. 
            We help businesses achieve sustainable growth through search engine optimization.
          </p>
          <Button size="lg" className="animate-glow-pulse">
            Boost Your Rankings
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">SEO Services</h2>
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

      {/* Results Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Proven Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((result, index) => (
              <Card key={index} className="glass-card text-center hover:glow-border transition-all duration-300">
                <CardHeader>
                  <div className="text-4xl font-heading font-bold text-primary mb-2">{result.value}</div>
                  <CardTitle className="font-heading text-lg">{result.metric}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-body">
                    {result.period}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Areas */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">SEO Focus Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {seoAreas.map((area, index) => (
              <Card key={index} className="glass-card hover:glow-border transition-all duration-300">
                <CardHeader>
                  <CardTitle className="font-heading">{area.title}</CardTitle>
                  <CardDescription className="font-body">
                    {area.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-heading font-semibold">Key Techniques:</h4>
                    <div className="flex flex-wrap gap-2">
                      {area.techniques.map((technique) => (
                        <Badge key={technique} variant="secondary" className="text-xs">
                          {technique}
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
          <h2 className="text-3xl font-heading font-bold text-center mb-12">SEO Success Stories</h2>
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
                    <h4 className="font-heading font-semibold">SEO Strategies:</h4>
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

      {/* SEO Process */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Our SEO Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Audit & Analysis',
                description: 'Comprehensive website audit and competitor analysis.'
              },
              {
                step: '02',
                title: 'Strategy Development',
                description: 'Custom SEO strategy based on your goals and market.'
              },
              {
                step: '03',
                title: 'Implementation',
                description: 'Execute on-page, technical, and content optimizations.'
              },
              {
                step: '04',
                title: 'Monitor & Optimize',
                description: 'Track performance and continuously optimize for better results.'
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

      {/* SEO Tools & Technologies */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">SEO Tools We Use</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              'Google Analytics',
              'Google Search Console',
              'SEMrush',
              'Ahrefs',
              'Screaming Frog',
              'Moz Pro',
              'Yoast SEO',
              'GTmetrix',
              'Google PageSpeed',
              'Schema.org',
              'Bing Webmaster',
              'Google My Business'
            ].map((tool, index) => (
              <div key={index} className="glass-card p-4 text-center hover:glow-border transition-all duration-300">
                <span className="font-body font-medium text-sm">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-4">Ready to Dominate Search Results?</h2>
            <p className="text-muted-foreground mb-6 font-body">
              Get a free SEO audit and discover how we can boost your organic traffic and rankings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="animate-glow-pulse">
                Free SEO Audit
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

export default SEO;