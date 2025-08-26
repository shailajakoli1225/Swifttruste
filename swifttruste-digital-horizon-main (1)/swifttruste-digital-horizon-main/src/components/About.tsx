import { useEffect, useState } from 'react';
import { Award, Users, Clock, Target } from 'lucide-react';

const About = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    experience: 0,
    satisfaction: 0
  });

  const finalValues = {
    projects: 150,
    clients: 80,
    experience: 5,
    satisfaction: 99
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    const intervals = Object.keys(finalValues).map(key => {
      const finalValue = finalValues[key as keyof typeof finalValues];
      const increment = finalValue / steps;
      let currentValue = 0;

      return setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
          setCounters(prev => ({ ...prev, [key]: finalValue }));
          clearInterval(intervals.find(interval => interval === this));
        } else {
          setCounters(prev => ({ ...prev, [key]: Math.floor(currentValue) }));
        }
      }, stepDuration);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  const stats = [
    {
      icon: <Target className="w-6 h-6" />,
      value: counters.projects,
      suffix: "+",
      label: "Projects Completed"
    },
    {
      icon: <Users className="w-6 h-6" />,
      value: counters.clients,
      suffix: "+",
      label: "Happy Clients"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      value: counters.experience,
      suffix: "+",
      label: "Years Experience"
    },
    {
      icon: <Award className="w-6 h-6" />,
      value: counters.satisfaction,
      suffix: "%",
      label: "Client Satisfaction"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
              <Award className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-body font-medium">About Swifttruste</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 glow-text">
              Pioneering Digital Excellence
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-body">
              At Swifttruste, we're not just developers and designers – we're digital architects 
              crafting the future of technology. Our mission is to transform ambitious ideas into 
              extraordinary digital experiences that captivate audiences and drive business growth.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <p className="text-muted-foreground font-body">
                  <strong className="text-foreground">Innovation-First Approach:</strong> We leverage cutting-edge AI 
                  and emerging technologies to create solutions that are ahead of their time.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <p className="text-muted-foreground font-body">
                  <strong className="text-foreground">Client-Centric Philosophy:</strong> Every project is a partnership 
                  where your vision becomes our blueprint for digital excellence.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <p className="text-muted-foreground font-body">
                  <strong className="text-foreground">Future-Proof Solutions:</strong> We build scalable, maintainable 
                  systems that evolve with your business needs.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="glass-card rounded-2xl p-6 text-center hover:glow-border transition-all duration-500 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl mb-4">
                  <div className="text-white">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-heading font-bold text-primary mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <p className="text-sm text-muted-foreground font-body">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center">
          <div className="glass-card rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl font-heading font-bold mb-6 text-foreground">
              Our Mission
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed font-body">
              "To empower businesses with next-generation digital solutions that not only meet today's needs 
              but anticipate tomorrow's opportunities. We believe in the transformative power of technology 
              and design to create meaningful connections between brands and their audiences."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;