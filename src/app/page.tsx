
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Rocket, 
  Target, 
  BarChart3, 
  ShieldCheck, 
  ChevronRight,
  TrendingUp,
  Search,
  Zap
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-dashboard');
  const heroSrc = heroImage?.imageUrl || "https://picsum.photos/seed/validatepro-default/1200/800";
  const heroHint = heroImage?.imageHint || "business strategy";

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Rocket className="text-white h-5 w-5" />
            </div>
            <span className="font-headline font-bold text-xl tracking-tight">ValidatePro<span className="text-accent">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-primary transition-colors">How it works</Link>
            <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/dashboard">Log in</Link>
            </Button>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/dashboard/new">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-background py-20 lg:py-32">
          <div className="absolute inset-0 bg-dot-pattern opacity-50" />
          <div className="container relative mx-auto px-4 text-center">
            <Badge variant="secondary" className="mb-4 py-1 px-4 text-sm font-medium">
              <Zap className="w-4 h-4 mr-2 text-accent fill-accent" />
              The Intelligence Layer for Startups
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-extrabold text-foreground mb-6 leading-tight">
              Validate Your Startup Idea <br />
              <span className="text-primary">In Seconds, Not Weeks.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
              Skip the guesswork. Our AI provides professional-grade competitor analysis, 
              SWOT reports, and strategic roadmaps to turn your vision into a reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="h-12 px-8 text-base font-semibold group" asChild>
                <Link href="/dashboard/new">
                  Start Your Analysis
                  <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold">
                View Sample Report
              </Button>
            </div>

            {/* Mock Dashboard Preview */}
            <div className="mt-16 relative mx-auto max-w-5xl rounded-2xl border bg-card p-1.5 shadow-[0_0_50px_-12px_rgba(0,0,0,0.15)] shadow-primary/20 overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-1000">
              <div className="bg-muted/50 rounded-xl overflow-hidden aspect-[16/10] relative">
                <Image 
                  src={heroSrc}
                  alt="ValidatePro AI Strategy Dashboard"
                  fill
                  priority
                  className="object-cover"
                  data-ai-hint={heroHint}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-primary py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-primary-foreground">
              <div>
                <p className="text-3xl md:text-4xl font-bold mb-1">10k+</p>
                <p className="text-sm opacity-80 uppercase tracking-wider">Ideas Validated</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold mb-1">98%</p>
                <p className="text-sm opacity-80 uppercase tracking-wider">Time Saved</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold mb-1">500+</p>
                <p className="text-sm opacity-80 uppercase tracking-wider">Success Stories</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold mb-1">24/7</p>
                <p className="text-sm opacity-80 uppercase tracking-wider">AI Support</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Validation Suite</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Everything you need to move from a "maybe" to a "must-build" venture.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard 
                icon={<Search className="w-6 h-6 text-accent" />}
                title="Competitor Analysis"
                description="Deep dive into your market landscape with detailed competitor positioning and gap analysis."
              />
              <FeatureCard 
                icon={<BarChart3 className="w-6 h-6 text-accent" />}
                title="AI SWOT Reports"
                description="Uncover internal strengths and weaknesses alongside external opportunities and threats."
              />
              <FeatureCard 
                icon={<Target className="w-6 h-6 text-accent" />}
                title="Strategic Marketing"
                description="Get a tailored marketing plan with high-impact channels and actionable growth strategies."
              />
              <FeatureCard 
                icon={<TrendingUp className="w-6 h-6 text-accent" />}
                title="Revenue Modeling"
                description="Intelligent pricing strategies and revenue model suggestions to maximize your startup's potential."
              />
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Expertise built into every prompt</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our AI agents are trained on thousands of successful business case studies and market reports. 
                We don't just generate text; we provide strategic insights that seasoned analysts would charge thousands for.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1 rounded-full"><ShieldCheck className="w-5 h-5 text-primary" /></div>
                  <span className="font-medium">Enterprise-grade data security</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1 rounded-full"><ShieldCheck className="w-5 h-5 text-primary" /></div>
                  <span className="font-medium">Dynamic market trends integration</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1 rounded-full"><ShieldCheck className="w-5 h-5 text-primary" /></div>
                  <span className="font-medium">Actionable execution roadmaps</span>
                </li>
              </ul>
            </div>
            <div className="lg:w-1/2">
               <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-square bg-white rounded-2xl shadow-sm border p-6 flex flex-col justify-center items-center text-center">
                    <Rocket className="w-10 h-10 text-primary mb-4" />
                    <h3 className="font-bold">Fast Execution</h3>
                  </div>
                  <div className="aspect-square bg-white rounded-2xl shadow-sm border p-6 flex flex-col justify-center items-center text-center mt-8">
                    <Target className="w-10 h-10 text-accent mb-4" />
                    <h3 className="font-bold">Market Precision</h3>
                  </div>
               </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Rocket className="text-primary h-6 w-6" />
              <span className="font-headline font-bold text-xl tracking-tight">ValidatePro<span className="text-accent">AI</span></span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} ValidatePro AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group p-8 rounded-2xl border bg-card hover:border-primary/50 hover:shadow-xl transition-all duration-300">
      <div className="mb-6 p-3 bg-accent/10 rounded-xl w-fit group-hover:bg-accent group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
