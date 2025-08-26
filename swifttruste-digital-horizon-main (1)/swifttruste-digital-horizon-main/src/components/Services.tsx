import { Brain, Code, Palette, Megaphone, GraduationCap, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Solutions",
      description: "Intelligent automation, chatbots, and machine learning solutions that transform your business processes.",
      features: ["Custom AI Models", "Intelligent Automation", "Predictive Analytics"]
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development", 
      description: "Future-ready web applications with cutting-edge technologies and seamless user experiences.",
      features: ["Next.js Applications", "Progressive Web Apps", "Real-time Features"]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Stunning interfaces that captivate users and drive conversions with psychological design principles.",
      features: ["User Research", "Conversion Optimization", "Design Systems"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Branding",
      description: "Powerful brand identities that resonate with your audience and differentiate you from competitors.",
      features: ["Logo Design", "Brand Strategy", "Visual Identity"]
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Training & Mentorship",
      description: "Comprehensive training programs and internships to level up your team's technical skills.",
      features: ["Developer Training", "AI Workshops", "Mentorship Programs"]
    },
    {
      icon: <Megaphone className="w-8 h-8" />,
      title: "Digital Marketing",
      description: "Data-driven marketing strategies that amplify your reach and generate qualified leads.",
      features: ["SEO Optimization", "Content Strategy", "Performance Analytics"]
    }
  ];

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-body font-medium">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 glow-text">
            Future-Ready Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-body">
            From AI-powered applications to stunning designs, we deliver comprehensive digital solutions 
            that propel your business into the future.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="glass-card rounded-2xl p-8 hover:glow-border transition-all duration-500 group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="text-white">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-heading font-bold mb-4 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed font-body">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm font-body">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Hover Effect */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="h-1 bg-gradient-primary rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;