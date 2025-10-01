'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Mail,
  Target,
  BarChart3,
  Zap,
  Users,
  TrendingUp,
  Clock,
  Shield,
  Brain,
} from 'lucide-react';

export default function Features() {
  const handleStartTrial = () => {
    window.location.href = '/signup';
  };

  const handleViewDemo = () => {
    window.location.href = '/demo';
  };

  const features = [
    {
      icon: Mail,
      title: 'Smart Email Automation',
      description:
        'AI-powered email sequences that adapt to customer behavior, delivering 340% higher engagement rates than traditional campaigns.',
      badge: 'AI-Powered',
      metric: '340% Higher Engagement',
    },
    {
      icon: Target,
      title: 'Advanced Conversion Tracking',
      description:
        'Track every touchpoint across multiple channels with pixel-perfect accuracy, capturing 98.7% of conversion events.',
      badge: 'Precision Tracking',
      metric: '98.7% Accuracy',
    },
    {
      icon: BarChart3,
      title: 'Real-Time ROI Analytics',
      description:
        'Comprehensive dashboard showing campaign performance with granular insights that help clients achieve 285% average ROI.',
      badge: 'Analytics',
      metric: '285% Avg ROI',
    },
    {
      icon: Brain,
      title: 'Predictive Lead Scoring',
      description:
        'Machine learning algorithms identify high-value prospects with 92% accuracy, increasing sales team efficiency by 4x.',
      badge: 'Machine Learning',
      metric: '92% Prediction Accuracy',
    },
    {
      icon: Users,
      title: 'Customer Journey Mapping',
      description:
        'Visualize complete customer paths from awareness to purchase, reducing customer acquisition costs by 45%.',
      badge: 'Journey Intelligence',
      metric: '45% Lower CAC',
    },
    {
      icon: TrendingUp,
      title: 'Dynamic Campaign Optimization',
      description:
        'Automated A/B testing and optimization that continuously improves performance, boosting conversion rates by 180%.',
      badge: 'Auto-Optimization',
      metric: '180% Better Conversions',
    },
    {
      icon: Clock,
      title: 'Behavioral Trigger Automation',
      description:
        'Instant responses to customer actions with sub-second trigger processing, improving response rates by 520%.',
      badge: 'Real-Time',
      metric: '520% Response Rate',
    },
    {
      icon: Shield,
      title: 'Compliance & Data Security',
      description:
        'GDPR, CCPA, and SOC 2 compliant platform with enterprise-grade security protecting over 50M customer records.',
      badge: 'Enterprise Security',
      metric: '50M+ Records Protected',
    },
    {
      icon: Zap,
      title: 'Multi-Channel Integration',
      description:
        'Seamlessly connect email, SMS, social media, and web campaigns with 200+ native integrations available.',
      badge: 'Integration Hub',
      metric: '200+ Integrations',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20"
          >
            Proven Results
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Marketing Automation That
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Delivers Measurable Growth
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Join 12,000+ businesses using Acme Marketing Automation to increase revenue by an
            average of 285% while reducing marketing costs by 40%. Our data-driven platform has
            processed over 2.8 billion customer interactions and generated $1.2B in tracked revenue.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">2.8B+</div>
              <div className="text-sm text-muted-foreground">Customer Interactions</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">$1.2B</div>
              <div className="text-sm text-muted-foreground">Revenue Tracked</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">12,000+</div>
              <div className="text-sm text-muted-foreground">Active Businesses</div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs bg-secondary/50">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300 mb-2">
                    {feature.title}
                  </CardTitle>
                  <div className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
                    {feature.metric}
                  </div>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-card border border-border/50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Scale Your Marketing ROI?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of businesses already seeing 285% average ROI increases. Start your
              14-day free trial with full access to all features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleStartTrial}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
              >
                Start 14-Day Free Trial
              </button>
              <button
                onClick={handleViewDemo}
                className="px-8 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
              >
                Watch Live Demo
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              No credit card required • Full feature access • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
