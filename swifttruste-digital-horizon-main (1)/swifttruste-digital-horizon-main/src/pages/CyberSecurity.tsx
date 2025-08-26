import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Lock, Eye, AlertTriangle } from 'lucide-react';
import { getProjectsByCategory } from '@/data/projects';

const CyberSecurity = () => {
  const projects = getProjectsByCategory('cyber-security');

  const services = [
    {
      icon: Shield,
      title: 'Security Audits',
      description: 'Comprehensive security assessments to identify vulnerabilities and risks.'
    },
    {
      icon: Lock,
      title: 'Penetration Testing',
      description: 'Ethical hacking to test your systems against real-world attack scenarios.'
    },
    {
      icon: Eye,
      title: 'Security Monitoring',
      description: '24/7 monitoring and threat detection for continuous protection.'
    },
    {
      icon: AlertTriangle,
      title: 'Incident Response',
      description: 'Rapid response and recovery services for security incidents.'
    }
  ];

  const securityDomains = [
    {
      title: 'Web Application Security',
      description: 'OWASP Top 10 compliance, secure coding practices, and vulnerability assessments.',
      threats: ['SQL Injection', 'XSS Attacks', 'CSRF', 'Authentication Bypass']
    },
    {
      title: 'Network Security',
      description: 'Firewall configuration, intrusion detection, and network monitoring.',
      threats: ['DDoS Attacks', 'Man-in-the-Middle', 'Network Intrusion', 'Port Scanning']
    },
    {
      title: 'Cloud Security',
      description: 'AWS, Azure, GCP security configurations and compliance frameworks.',
      threats: ['Data Breaches', 'Misconfigurations', 'Identity Theft', 'Service Disruption']
    },
    {
      title: 'Mobile App Security',
      description: 'iOS and Android security testing, code obfuscation, and secure APIs.',
      threats: ['App Tampering', 'Data Leakage', 'Insecure Storage', 'Weak Encryption']
    }
  ];

  const complianceFrameworks = [
    'ISO 27001',
    'SOC 2',
    'GDPR',
    'HIPAA',
    'PCI DSS',
    'NIST',
    'OWASP',
    'CIS Controls'
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 glow-text">
            Cyber Security Services
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-body">
            Protect your digital assets with comprehensive cyber security solutions. 
            From vulnerability assessments to incident response, we secure your business.
          </p>
          <Button size="lg" className="animate-glow-pulse">
            Secure Your Business
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Security Services</h2>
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

      {/* Security Domains */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Security Domains</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {securityDomains.map((domain, index) => (
              <Card key={index} className="glass-card hover:glow-border transition-all duration-300">
                <CardHeader>
                  <CardTitle className="font-heading">{domain.title}</CardTitle>
                  <CardDescription className="font-body">
                    {domain.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-heading font-semibold">Common Threats:</h4>
                    <div className="flex flex-wrap gap-2">
                      {domain.threats.map((threat) => (
                        <Badge key={threat} variant="destructive" className="text-xs">
                          {threat}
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
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Security Projects</h2>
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
                    <h4 className="font-heading font-semibold">Security Features:</h4>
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

      {/* Compliance Frameworks */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Compliance & Standards</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {complianceFrameworks.map((framework, index) => (
              <div key={index} className="glass-card p-4 text-center hover:glow-border transition-all duration-300">
                <span className="font-body font-medium">{framework}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Process */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Our Security Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Assessment',
                description: 'Comprehensive security assessment and risk analysis.'
              },
              {
                step: '02',
                title: 'Testing',
                description: 'Penetration testing and vulnerability scanning.'
              },
              {
                step: '03',
                title: 'Remediation',
                description: 'Fix identified vulnerabilities and implement security controls.'
              },
              {
                step: '04',
                title: 'Monitoring',
                description: 'Continuous monitoring and incident response.'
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

      {/* Security Services List */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Comprehensive Security Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Vulnerability Assessment',
              'Penetration Testing',
              'Security Code Review',
              'Network Security Audit',
              'Cloud Security Assessment',
              'Mobile App Security Testing',
              'Social Engineering Testing',
              'Security Training & Awareness',
              'Incident Response Planning',
              'Compliance Auditing',
              'Security Architecture Review',
              '24/7 Security Monitoring'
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
            <h2 className="text-3xl font-heading font-bold mb-4">Secure Your Digital Assets Today</h2>
            <p className="text-muted-foreground mb-6 font-body">
              Don't wait for a security breach. Get a free security assessment and protect your business now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="animate-glow-pulse">
                Free Security Assessment
              </Button>
              <Button variant="outline" size="lg">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CyberSecurity;