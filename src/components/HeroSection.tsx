import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, Zap } from 'lucide-react';
import { AnimatedBackground } from './AnimatedBackground';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-bg.jpg';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Animated Elements */}
      <AnimatedBackground />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary/50 backdrop-blur-sm text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium mb-8 border border-border">
            <Zap size={16} className="text-primary" />
            Full Stack Dev · AI Engineer · Automation Architect
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            I build{' '}
            <span className="gradient-primary bg-clip-text text-transparent">
              AI-powered tools
            </span>
            ,{' '}
            <span className="text-primary">scalable MVPs</span>, and{' '}
            <span className="gradient-primary bg-clip-text text-transparent">
              smart workflows
            </span>{' '}
            for fast-moving teams.
          </h1>
          
          {/* Subtext */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Helping startups and enterprises automate, optimize, and scale using AI and clean code.
            From concept to deployment in days, not months.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button asChild variant="hero" size="lg" className="group">
              <Link to="/projects">
                <Code size={20} />
                View Projects
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg">
              <Link to="/services">
                Explore Services
              </Link>
            </Button>
            
            <Button variant="cta" size="lg">
              Book a Call
            </Button>
          </div>
          
          {/* Tech Stack Preview */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              React & Node.js
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              FastAPI & MongoDB
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              OpenAI & LangChain
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              AWS & Vercel
            </span>
          </div>
        </div>
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};