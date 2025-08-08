import React, { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  MessageCircle,
  Phone,
  Linkedin,
  Github,
  Send,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "ganesh@example.com",
      href: "mailto:ganesh@example.com",
      primary: true,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+91 12345 67890",
      href: "https://wa.me/911234567890",
      primary: false,
    },
    {
      icon: MessageCircle,
      label: "Telegram",
      value: "@ganeshgajelly",
      href: "https://t.me/ganeshgajelly",
      primary: false,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "ganesh-gajelly",
      href: "https://linkedin.com/in/ganesh-gajelly",
      primary: false,
    },
  ];

  return (
    <Layout>
      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Let's <span className="text-primary">Connect</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Ready to bring your ideas to life? Let's discuss your project.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="gradient-card rounded-2xl border border-border p-8">
              <h2 className="text-2xl font-bold mb-6">Start a Conversation</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="project">Tell me about your project</Label>
                  <Textarea
                    id="project"
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    placeholder="I need help building an AI-powered..."
                    rows={6}
                    required
                    className="mt-2"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  <Send size={16} />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Direct Contact */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  {contactMethods.map((method) => (
                    <a
                      key={method.label}
                      href={method.href}
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 hover:scale-105 ${
                        method.primary
                          ? "bg-primary/10 border-primary/20 hover:bg-primary/20"
                          : "bg-secondary/50 border-border hover:bg-secondary/70"
                      }`}
                    >
                      <div
                        className={`p-3 rounded-lg ${
                          method.primary ? "bg-primary/20" : "bg-secondary"
                        }`}
                      >
                        <method.icon
                          size={20}
                          className={
                            method.primary ? "text-primary" : "text-foreground"
                          }
                        />
                      </div>
                      <div>
                        <div className="font-medium">{method.label}</div>
                        <div className="text-sm text-muted-foreground">
                          {method.value}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Calendar Booking */}
              <div className="gradient-card rounded-2xl border border-border p-6">
                <h3 className="text-xl font-bold mb-4">Book a Free Call</h3>
                <p className="text-muted-foreground mb-6">
                  Prefer to talk? Schedule a 30-minute discovery call to discuss
                  your project in detail.
                </p>
                <a
                  href="https://calendly.com/ganeshgajelly-dev/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button variant="outline" className="w-full">
                    <Phone size={16} />
                    Schedule Call
                  </Button>
                </a>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-xl font-bold mb-4">Follow My Work</h3>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/ganeshgajelly"
                    className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="https://linkedin.com/in/ganesh-gajelly"
                    className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="https://twitter.com/ganeshgajelly"
                    className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <MessageCircle size={20} />
                  </a>
                </div>
              </div>

              {/* Quick Response */}
              <div className="gradient-card rounded-xl border border-border p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                  <span className="font-medium">Quick Response</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  I typically respond within 2-4 hours during business days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
