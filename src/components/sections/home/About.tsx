'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb,
  Mail,
  BarChart3,
  DollarSign,
} from 'lucide-react';

export default function About() {
  const handleStartAutomating = () => {
    window.location.href = '/';
  };

  const handleWatchDemo = () => {
    window.location.href = '/';
  };

  const handleViewCaseStudies = () => {
    window.location.href = '/';
  };

  const handleJoinTeam = () => {
    window.location.href = '/';
  };

  const values = [
    {
      icon: Target,
      title: 'ROI-Focused Innovation',
      description:
        'Every feature we build is designed to maximize your marketing ROI. Our platform has helped businesses achieve an average 285% return on investment through intelligent automation.',
    },
    {
      icon: BarChart3,
      title: 'Data-Driven Excellence',
      description:
        'With 98.7% tracking accuracy across 2.8B+ customer interactions, we provide the precise analytics you need to optimize every campaign and conversion funnel.',
    },
    {
      icon: Heart,
      title: 'Customer Success Obsessed',
      description:
        "Our 15,000+ businesses trust us because we're committed to their growth. We've helped generate $2.3B in tracked revenue through smarter marketing automation.",
    },
    {
      icon: Globe,
      title: 'Enterprise-Scale Impact',
      description:
        "From startups to Fortune 500 companies, we're powering marketing automation that scales. Our platform processes millions of automated workflows daily.",
    },
  ];

  const stats = [
    { value: '2018', label: 'Founded', icon: Award },
    { value: '15K+', label: 'Active Businesses', icon: Users },
    { value: '285%', label: 'Average ROI', icon: TrendingUp },
    { value: '$2.3B', label: 'Revenue Tracked', icon: DollarSign },
  ];

  const team = [
    {
      name: 'Sarah Martinez',
      role: 'CEO & Co-Founder',
      image: 'SM',
      bio: 'Former VP of Marketing at SalesForce. 12+ years scaling marketing automation platforms.',
    },
    {
      name: 'David Chen',
      role: 'CTO & Co-Founder',
      image: 'DC',
      bio: 'Ex-HubSpot engineer. Expert in marketing analytics and conversion optimization systems.',
    },
    {
      name: 'Lisa Thompson',
      role: 'Head of Product',
      image: 'LT',
      bio: 'Former Mailchimp product lead. Specializes in email automation and user experience.',
    },
    {
      name: 'Marcus Johnson',
      role: 'VP of Data Science',
      image: 'MJ',
      bio: 'Former Google Analytics engineer. Passionate about predictive marketing intelligence.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About Acme Marketing Automation
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Transforming Marketing with
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Data-Driven Automation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're the team behind the marketing automation platform that's delivered 285% average
            ROI for 15,000+ businesses, processing 2.8B+ customer interactions with 98.7% tracking
            accuracy.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Mission: Marketing ROI Revolution</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2018 by marketing automation veterans, we witnessed businesses struggling
                with fragmented tools that couldn't deliver measurable ROI or accurate conversion
                tracking.
              </p>
              <p>
                After seeing countless companies waste budget on ineffective campaigns, we built
                Acme Marketing Automation to solve the core problem: turning marketing spend into
                predictable, measurable revenue growth.
              </p>
              <p>
                Today, our platform has generated $2.3B in tracked revenue for businesses worldwide,
                with email automation workflows that convert 284% better than industry averages.
              </p>
            </div>
            <Button onClick={handleViewCaseStudies} className="group">
              View Success Stories
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Every marketing dollar should be trackable, measurable, and optimizable.
                      That's the foundation of profitable growth."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Sarah Martinez, CEO</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-border/50 hover:border-primary/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">What Drives Our Success</h3>
            <p className="text-muted-foreground">
              The core principles behind our 285% average ROI and 98.7% tracking accuracy that
              15,000+ businesses rely on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet the Revenue Growth Experts</h3>
            <p className="text-muted-foreground">
              The marketing automation specialists who built the platform that's generated $2.3B in
              tracked revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button onClick={handleJoinTeam} variant="outline" className="group">
              Join Our Team
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Acme Marketing Automation transformed our ROI from break-even to 340% in just 6
                months. Their email workflows and conversion tracking are incredibly precise and
                profitable."
              </blockquote>
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  RK
                </div>
                <div className="text-left">
                  <div className="font-semibold">Rachel Kim</div>
                  <div className="text-sm text-muted-foreground">CMO, TechScale Solutions</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleStartAutomating} size="lg" className="group">
                  Start Automating Revenue
                  <Mail className="ml-2 size-4" />
                </Button>
                <Button onClick={handleWatchDemo} variant="outline" size="lg" className="group">
                  Watch ROI Demo
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
