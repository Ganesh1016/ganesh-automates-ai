import React from "react";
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
  Twitter,
  X,
  LucideTwitter,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { API_BASE_URL } from "../lib/config";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email"),
  project: z.string().min(10, "Tell me a bit more (10+ chars)"),
  website: z.string().optional(), // honeypot
});

type FormData = z.infer<typeof schema>;

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
    watch,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  // WhatsApp prefill
  const watchName = watch("name");
  const watchProject = watch("project");
  const waHref = `https://wa.me/917400104321?text=${encodeURIComponent(
    `Hi Ganesh, I’m ${watchName || "(your name)"}. I’m interested in: ${
      watchProject || "(your project brief)"
    }`
  )}`;

  async function onSubmit(data: FormData) {
    if (data.website) return; // honeypot
    try {
      const response = await axios.post(`${API_BASE_URL}/api/contact`, {
        name: data.name,
        email: data.email,
        project: data.project,
      });

      console.log("Form submitted successfully:", response.data);
      reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      // You might want to display an error message to the user here
    }
  }

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "ganeshgajelly.dev@gmail.com",
      href: "mailto:ganeshgajelly.dev@gmail.com",
      primary: true,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+91 7400104321",
      href: waHref,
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
      <section className="relative w-full overflow-x-hidden pt-24 pb-16">
        <BackgroundTexture />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Let&apos;s <span className="text-primary">Build Together</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you have a well-defined project or just an idea, let’s
              explore how we can turn it into something impactful.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch">
            {/* LEFT: Form + Quick Response */}
            <div className="flex min-h-full flex-col gap-8">
              {/* Contact Form */}
              <div className="gradient-card rounded-2xl border border-border p-8 backdrop-blur-md flex-1 flex flex-col">
                <h2 className="text-2xl font-bold mb-6">
                  Start a Conversation
                </h2>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                  noValidate
                >
                  <div>
                    <Label htmlFor="name">Your Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      {...register("name")}
                      className="mt-2"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-400">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@company.com"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      {...register("email")}
                      className="mt-2"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-400">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="project">Tell me about your project</Label>
                    <Textarea
                      id="project"
                      rows={6}
                      placeholder="I need help building an AI-powered..."
                      aria-invalid={!!errors.project}
                      {...register("project")}
                      className="mt-2"
                    />
                    {errors.project && (
                      <p className="mt-1 text-sm text-red-400">
                        {errors.project.message}
                      </p>
                    )}
                  </div>

                  {/* Honeypot */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                    className="hidden"
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    <Send size={16} />
                    {isSubmitting ? "Sending…" : "Send Message"}
                  </Button>

                  {isSubmitSuccessful && (
                    <p className="text-sm text-emerald-400">
                      Thanks! I’ll get back to you shortly.
                    </p>
                  )}
                </form>
              </div>

              {/* Quick Response — moved under the form */}
              <div className="gradient-card rounded-xl border border-border p-6 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                  <span className="font-medium">Quick Response</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  I typically respond within 2–4 hours during business days.
                </p>
              </div>
            </div>

            {/* RIGHT: Contact Info / Booking / Social */}
            <div className="space-y-8">
              {/* Direct Contact */}
              <div className="gradient-card rounded-2xl border border-border p-6 backdrop-blur-md">
                <h3 className="text-xl font-bold mb-6">Direct Contact</h3>
                <div className="space-y-4">
                  {contactMethods.map((method) => (
                    <a
                      key={method.label}
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
                        method.primary
                          ? "bg-primary/10 border-primary/30 hover:bg-primary/20"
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
              <div className="gradient-card rounded-2xl border border-border p-6 backdrop-blur-md">
                <h3 className="text-xl font-bold mb-4">Book a Free Call</h3>
                <p className="text-muted-foreground mb-6">
                  Schedule a 30-minute discovery call to explore your idea or
                  project in depth.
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
              <div className="gradient-card rounded-2xl border border-border p-6 backdrop-blur-md">
                <h3 className="text-xl font-bold mb-4">Follow My Work</h3>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/Ganesh1016"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="https://linkedin.com/in/ganesh-gajelly"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="https://twitter.com/ganugajelly"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <LucideTwitter size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

/* Background texture matching the rest of the site */
function BackgroundTexture() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden max-w-[100vw]"
    >
      <div className="absolute inset-0 bg-[#050816]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_80%_10%,rgba(56,189,248,0.16),transparent_60%),radial-gradient(700px_520px_at_20%_30%,rgba(99,102,241,0.18),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(70%_50%_at_50%_40%,black,transparent)] bg-[linear-gradient(to_right,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.07)_1px,transparent_1px)] bg-[size:32px_32px]" />
    </div>
  );
}
