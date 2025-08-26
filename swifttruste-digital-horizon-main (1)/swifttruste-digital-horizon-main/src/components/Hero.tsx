import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Zap, Rocket } from 'lucide-react';

const Hero = () => {
  const [currentText, setCurrentText] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const heroTexts = [
    "Next-Generation Digital Creation Hub",
    "AI-Powered Innovation Solutions", 
    "Futuristic Web Development",
    "Intelligent Design & Branding"
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % heroTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-32 w-32 h-32 bg-secondary/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-accent/20 rounded-full blur-xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-body font-medium">Launching Next-Gen Solutions</span>
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 glow-text leading-tight">
            Swifttruste
          </h1>
          
          {/* Animated Subtitle */}
          <div className="h-20 flex items-center justify-center mb-8">
            <h2 className="text-xl md:text-3xl font-heading font-medium text-muted-foreground transition-all duration-500">
              {heroTexts[currentText]}
            </h2>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-body">
            Transform your digital presence with cutting-edge AI solutions, futuristic web development, 
            and innovative design that converts visitors into customers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-medium animate-glow-pulse group">
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="glass-card hover:glass-border px-8 py-4 text-lg font-medium border-primary/30 hover:border-primary/50">
              View Portfolio
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Rocket className="w-6 h-6 text-primary mr-2" />
                <span className="text-2xl font-heading font-bold text-primary">100+</span>
              </div>
              <p className="text-sm text-muted-foreground font-body">Projects Delivered</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Zap className="w-6 h-6 text-primary mr-2" />
                <span className="text-2xl font-heading font-bold text-primary">99%</span>
              </div>
              <p className="text-sm text-muted-foreground font-body">Client Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Sparkles className="w-6 h-6 text-primary mr-2" />
                <span className="text-2xl font-heading font-bold text-primary">24/7</span>
              </div>
              <p className="text-sm text-muted-foreground font-body">AI Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;