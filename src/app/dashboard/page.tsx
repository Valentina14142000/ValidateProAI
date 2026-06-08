
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlusCircle, FileText, TrendingUp, Search, Target, LayoutDashboard } from 'lucide-react';

export default function DashboardOverview() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Entrepreneur!</h1>
          <p className="text-muted-foreground">Here's an overview of your validated ideas and market research.</p>
        </div>
        <Button asChild size="lg" className="shadow-lg shadow-primary/20">
          <Link href="/dashboard/new">
            <PlusCircle className="mr-2 h-5 w-5" />
            New Validation
          </Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <StatCard 
          icon={<FileText className="w-5 h-5 text-primary" />} 
          title="Total Reports" 
          value="12" 
          description="4 generated this month" 
        />
        <StatCard 
          icon={<Search className="w-5 h-5 text-accent" />} 
          title="Competitors Analyzed" 
          value="48" 
          description="+8% increase in market coverage" 
        />
        <StatCard 
          icon={<TrendingUp className="w-5 h-5 text-green-500" />} 
          title="Potential Reach" 
          value="2.4M" 
          description="Based on target market data" 
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your most recent business idea validations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <RecentItem 
              title="Organic Farm-to-Table App" 
              date="2 hours ago" 
              status="Completed" 
              href="/dashboard/reports/demo1"
            />
            <RecentItem 
              title="AI Personal Fitness Coach" 
              date="Yesterday" 
              status="Completed" 
              href="/dashboard/reports/demo2"
            />
            <RecentItem 
              title="Web3 Freelance Marketplace" 
              date="3 days ago" 
              status="Completed" 
              href="/dashboard/reports/demo3"
            />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-6 h-6" />
              Pro Insights
            </CardTitle>
            <CardDescription className="text-primary-foreground/70">Take your validation further with deep analysis.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
              <h4 className="font-bold mb-1">Coming Soon: Investor Pitch Deck Generator</h4>
              <p className="text-sm opacity-80">Automatically generate a professional pitch deck based on your validation reports.</p>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>Your subscription plan:</span>
              <span className="font-bold bg-accent px-3 py-1 rounded-full">ValidatePro Expert</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, description }: { icon: React.ReactNode, title: string, value: string, description: string }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}

function RecentItem({ title, date, status, href }: { title: string, date: string, status: string, href: string }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border hover:bg-muted/50 transition-colors group">
      <div className="flex items-center gap-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <LayoutDashboard className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h4 className="font-semibold">{title}</h4>
          <p className="text-xs text-muted-foreground">{date}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden sm:block text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">{status}</span>
        <Button variant="ghost" size="sm" asChild>
          <Link href={href}>View Report</Link>
        </Button>
      </div>
    </div>
  );
}
