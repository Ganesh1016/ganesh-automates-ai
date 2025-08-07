import React from 'react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'AI Content Automation Platform',
    description: 'End-to-end content generation platform using OpenAI GPT-4, with automated workflows for social media, blogs, and marketing copy.',
    problem: 'Marketing teams spending 40+ hours/week on content creation',
    solution: 'AI-powered platform that generates, schedules, and optimizes content across multiple channels',
    stack: ['React', 'Node.js', 'OpenAI', 'MongoDB', 'Redis', 'Vercel'],
    impact: '80% reduction in content creation time, 3x increase in publishing frequency',
    image: '/placeholder.svg',
    github: '#',
    demo: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'SaaS Analytics Dashboard',
    description: 'Real-time analytics dashboard for SaaS businesses with AI-powered insights and automated reporting.',
    problem: 'SaaS founders losing visibility into key metrics and user behavior',
    solution: 'Comprehensive dashboard with AI insights, automated reports, and predictive analytics',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Redis', 'Chart.js', 'AWS'],
    impact: '50% faster decision making, 25% improvement in user retention',
    image: '/placeholder.svg',
    github: '#',
    demo: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Workflow Automation Suite',
    description: 'Custom automation platform connecting multiple APIs and services for seamless business operations.',
    problem: 'Manual processes causing delays and human errors across teams',
    solution: 'Visual workflow builder with 100+ integrations and custom logic capabilities',
    stack: ['Node.js', 'React', 'MongoDB', 'RabbitMQ', 'Docker', 'AWS'],
    impact: '90% reduction in manual tasks, saving 20 hours per week per team',
    image: '/placeholder.svg',
    github: '#',
    demo: '#',
    featured: false,
  },
];

export default function Projects() {
  return (
    <Layout>
      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Recent <span className="text-primary">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A showcase of AI-powered tools, SaaS applications, and automation systems 
              I've built for startups and enterprises.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-12">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`gradient-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-card hover:scale-[1.02] ${
                  project.featured ? 'ring-1 ring-primary/20' : ''
                }`}
              >
                <div className="p-8 md:p-12">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Content */}
                    <div className="space-y-6">
                      {project.featured && (
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          Featured Project
                        </div>
                      )}
                      
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">{project.title}</h3>
                        <p className="text-lg text-muted-foreground mb-6">{project.description}</p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-primary mb-2">Problem Solved</h4>
                          <p className="text-muted-foreground">{project.problem}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-primary mb-2">Solution</h4>
                          <p className="text-muted-foreground">{project.solution}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-primary mb-2">Impact</h4>
                          <p className="text-foreground font-medium">{project.impact}</p>
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div>
                        <h4 className="font-semibold mb-3">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Links */}
                      <div className="flex gap-4 pt-4">
                        <Button variant="primary" size="sm">
                          <Github size={16} />
                          View Code
                        </Button>
                        <Button variant="outline" size="sm">
                          <ExternalLink size={16} />
                          Live Demo
                        </Button>
                      </div>
                    </div>

                    {/* Image Placeholder */}
                    <div className="bg-secondary/50 rounded-xl h-64 md:h-80 flex items-center justify-center border border-border">
                      <div className="text-center text-muted-foreground">
                        <ArrowUpRight size={48} className="mx-auto mb-4 opacity-50" />
                        <p>Project Screenshot</p>
                        <p className="text-sm">Coming Soon</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16 p-8 gradient-card rounded-2xl border border-border">
            <h3 className="text-2xl font-bold mb-4">Have a project in mind?</h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss how I can help bring your ideas to life with AI and modern tech.
            </p>
            <Button variant="primary" size="lg">
              Start a Conversation
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}