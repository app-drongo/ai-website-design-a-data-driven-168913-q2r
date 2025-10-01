'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, TrendingUp, Mail, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function Pricing() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/');
  };
  const handleSecondaryAction = () => {
    router.push('/');
  };
  const handleEnterpriseContact = () => {
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  const plans = [
    {
      name: 'Growth',
      description: 'Perfect for small businesses starting their automation journey',
      price: '$49',
      period: '/month',
      badge: null,
      features: [
        'Up to 5,000 contacts',
        'Email automation workflows',
        'Basic conversion tracking',
        'ROI dashboard',
        'A/B testing (2 variants)',
        'Standard integrations',
        'Email support',
      ],
      cta: 'Start Automating',
      popular: false,
      icon: Mail,
      savings: 'Save 47% vs manual campaigns',
    },
    {
      name: 'Professional',
      description: 'Advanced automation for scaling businesses',
      price: '$149',
      period: '/month',
      badge: 'Most Popular',
      features: [
        'Up to 25,000 contacts',
        'Advanced email sequences',
        'Multi-channel automation',
        'Conversion attribution tracking',
        'Advanced ROI analytics',
        'Behavioral triggers',
        'Lead scoring algorithms',
        'Custom integrations',
        'Priority support',
      ],
      cta: 'Boost Revenue Now',
      popular: true,
      icon: TrendingUp,
      savings: 'Average 312% ROI increase',
    },
    {
      name: 'Enterprise',
      description: 'Complete automation suite for large organizations',
      price: 'Custom',
      period: '',
      badge: 'White Glove Setup',
      features: [
        'Unlimited contacts',
        'AI-powered optimization',
        'Predictive analytics',
        'Advanced attribution modeling',
        'Custom conversion tracking',
        'Dedicated success manager',
        'Custom workflow builder',
        'API access & webhooks',
        '24/7 phone support',
        'SLA guarantee',
      ],
      cta: 'Scale Your Success',
      popular: false,
      icon: Target,
      savings: 'Enterprise clients see 450% ROI',
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20"
          >
            <TrendingUp className="size-3 mr-2" />
            Proven Results
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Marketing Automation That
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Delivers Results
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Join 15,000+ businesses using Acme Marketing Automation to increase conversions by
            <span className="font-semibold text-primary"> 284% on average</span>. Our platform has
            generated over{' '}
            <span className="font-semibold text-primary">$2.3B in tracked revenue</span>.
          </p>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary mb-1">284%</div>
              <div className="text-sm text-muted-foreground">Average Conversion Increase</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary mb-1">$2.3B</div>
              <div className="text-sm text-muted-foreground">Revenue Tracked</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary mb-1">15,000+</div>
              <div className="text-sm text-muted-foreground">Active Businesses</div>
            </div>
          </div>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm">
              Monthly
            </button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Annual
              <Badge variant="secondary" className="ml-2 text-xs">
                Save 25%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                'relative overflow-hidden transition-all duration-300 hover:shadow-lg',
                plan.popular
                  ? 'border-primary/50 shadow-lg shadow-primary/10 scale-105'
                  : 'border-border/50 hover:border-primary/20'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit bg-accent/10">
                    {plan.badge}
                  </Badge>
                )}

                <div className="mb-4">
                  <plan.icon className="size-8 mx-auto text-primary" />
                </div>

                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">{plan.description}</CardDescription>

                <div className="flex items-end justify-center gap-1 mb-3">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground mb-1">{plan.period}</span>}
                </div>

                {/* ROI Badge */}
                <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                  {plan.savings}
                </Badge>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={
                    plan.name === 'Enterprise' ? handleEnterpriseContact : handlePrimaryAction
                  }
                  className={cn(
                    'w-full text-base py-6',
                    plan.popular ? 'bg-primary hover:bg-primary/90' : ''
                  )}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === 'Professional' && (
                  <p className="text-center text-sm text-muted-foreground">
                    14-day free trial • Setup in under 5 minutes
                  </p>
                )}

                {plan.name === 'Growth' && (
                  <p className="text-center text-sm text-muted-foreground">
                    No setup fees • Cancel anytime
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section with Proof */}
        <div className="text-center mt-16 max-w-3xl mx-auto">
          <div className="bg-card border rounded-lg p-8 mb-8">
            <h3 className="text-xl font-semibold mb-4">
              Why 15,000+ Businesses Choose Acme Marketing Automation
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="size-2 bg-primary rounded-full"></div>
                  <span className="text-sm">98.7% email deliverability rate</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Real-time conversion attribution</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-2 bg-primary rounded-full"></div>
                  <span className="text-sm">AI-powered send time optimization</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="size-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Advanced behavioral triggers</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Comprehensive ROI tracking</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-2 bg-primary rounded-full"></div>
                  <span className="text-sm">500+ native integrations</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground mb-6">
            Need a custom solution? Our enterprise team has helped companies like yours achieve an
            average of <span className="font-semibold text-primary">450% ROI</span> within 6 months.
          </p>
          <Button onClick={handleSecondaryAction} variant="outline" size="lg">
            Schedule Revenue Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
