import React from 'react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Check, Zap, Rocket, Settings, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'AI Workflow Automation',
    price: '₹49k+',
    duration: '2-3 weeks',
    description: 'Custom AI workflows that eliminate repetitive tasks and boost productivity',
    features: [
      'OpenAI & LangChain integration',
      'Custom workflow builder',
      'Multi-platform connectivity',
      'Real-time monitoring',
      'Performance analytics',
      '30-day support included'
    ],
    icon: Zap,
    popular: false,
  },
  {
    title: 'SaaS MVP in 7 Days',
    price: '₹69k+',
    duration: '7 days',
    description: 'Full-stack SaaS application from concept to deployment',
    features: [
      'MERN stack development',
      'Authentication & payments',
      'Admin dashboard',
      'Responsive design',
      'Cloud deployment',
      'Source code included',
      '60-day maintenance'
    ],
    icon: Rocket,
    popular: true,
  },
  {
    title: 'Custom Integrations',
    price: '₹40k+',
    duration: '1-2 weeks',
    description: 'API integrations and custom dashboards for your existing systems',
    features: [
      'API development',
      'Database optimization',
      'Real-time dashboards',
      'Data visualization',
      'System integrations',
      'Documentation included'
    ],
    icon: Settings,
    popular: false,
  },
];

const workProcess = [
  {
    step: '01',
    title: 'Discovery Call',
    description: 'We discuss your needs, goals, and technical requirements in detail.'
  },
  {
    step: '02',
    title: 'Project Planning',
    description: 'I create a detailed roadmap with timelines, milestones, and deliverables.'
  },
  {
    step: '03',
    title: 'Development',
    description: 'Async-first development with daily updates and iterative feedback.'
  },
  {
    step: '04',
    title: 'Deployment',
    description: 'Full deployment with documentation, training, and ongoing support.'
  },
];

export default function Services() {
  return (
    <Layout>
      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              How I Can <span className="text-primary">Help You</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              I work with fast-moving teams to build AI-powered tools, scalable MVPs, 
              and automation systems that drive real business outcomes.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {services.map((service) => (
              <div
                key={service.title}
                className={`relative gradient-card rounded-2xl border p-8 transition-all duration-300 hover:shadow-card hover:scale-105 ${
                  service.popular 
                    ? 'border-primary ring-1 ring-primary/20' 
                    : 'border-border'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
                    <service.icon size={32} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <div className="text-3xl font-bold text-primary mb-2">{service.price}</div>
                  <div className="text-sm text-muted-foreground">{service.duration}</div>
                </div>
                
                <p className="text-muted-foreground mb-6 text-center">{service.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check size={16} className="text-primary flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={service.popular ? "primary" : "outline"} 
                  className="w-full"
                >
                  Get Started
                  <ArrowRight size={16} />
                </Button>
              </div>
            ))}
          </div>

          {/* How I Work Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How I Work</h2>
              <p className="text-lg text-muted-foreground">
                Async-first, fast iterations, flexible collaboration
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {workProcess.map((process, index) => (
                <div key={process.step} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <span className="text-2xl font-bold text-primary">{process.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{process.title}</h3>
                  <p className="text-muted-foreground">{process.description}</p>
                  {index < workProcess.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-primary/50 to-transparent transform translate-x-4" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="gradient-card rounded-2xl border border-border p-8 mb-16">
            <h3 className="text-2xl font-bold text-center mb-8">Tools I Use</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                'OpenAI & GPT-4',
                'FastAPI & Python',
                'React & Node.js',
                'MongoDB & Redis',
                'LangChain & Vector DBs',
                'Vercel & AWS',
                'Docker & CI/CD',
                'Stripe & Payments'
              ].map((tool) => (
                <div key={tool} className="p-4 bg-secondary/50 rounded-lg">
                  <span className="font-medium">{tool}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center p-8 gradient-card rounded-2xl border border-border">
            <h3 className="text-3xl font-bold mb-4">Ready to Start Building?</h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Book a free 30-minute discovery call to discuss your project and see how I can help you ship faster.
            </p>
            <Button variant="primary" size="lg">
              Book Free Discovery Call
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}