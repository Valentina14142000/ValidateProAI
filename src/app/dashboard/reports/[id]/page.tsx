
import { getReportAction } from "../../new/action";
import { notFound } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  Search, 
  Target, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle,
  Lightbulb,
  ArrowUpRight,
  Zap,
  Shield
} from "lucide-react";
import { cn } from "@/lib/utils";

export default async function ReportPage({ params }: { params: { id: string } }) {
  const report = await getReportAction(params.id);

  if (!report) {
    notFound();
  }

  const { results } = report;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Shield className="w-4 h-4" />
            Report #{report.id} • {new Date(report.timestamp).toLocaleDateString()}
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Market Validation Report</h1>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="py-1 px-3">PDF Export</Badge>
          <Badge className="bg-accent py-1 px-3">Verified Strategy</Badge>
        </div>
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Idea Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-8">
          <div>
            <span className="text-xs font-bold uppercase text-muted-foreground block mb-1">Concept</span>
            <p className="text-sm font-medium leading-relaxed">{report.businessIdea}</p>
          </div>
          <div>
            <span className="text-xs font-bold uppercase text-muted-foreground block mb-1">Target Market</span>
            <p className="text-sm font-medium leading-relaxed">{report.targetMarket}</p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="competitors" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1 bg-muted/50 rounded-xl">
          <TabsTrigger value="competitors" className="py-3 rounded-lg flex items-center gap-2">
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Competitors</span>
          </TabsTrigger>
          <TabsTrigger value="swot" className="py-3 rounded-lg flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            <span className="hidden sm:inline">SWOT Analysis</span>
          </TabsTrigger>
          <TabsTrigger value="revenue" className="py-3 rounded-lg flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            <span className="hidden sm:inline">Revenue Models</span>
          </TabsTrigger>
          <TabsTrigger value="marketing" className="py-3 rounded-lg flex items-center gap-2">
            <Target className="w-4 h-4" />
            <span className="hidden sm:inline">Marketing</span>
          </TabsTrigger>
        </TabsList>

        {/* Competitor Analysis Tab */}
        <TabsContent value="competitors" className="mt-6 space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Market Landscape</CardTitle>
                <CardDescription>{results.competitorAnalysis.summary}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {results.competitorAnalysis.keyCompetitors.map((comp, idx) => (
                    <div key={idx} className="border-l-4 border-primary pl-4 py-1">
                      <h4 className="font-bold text-lg mb-1">{comp.name}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{comp.description}</p>
                      <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-bold text-xs uppercase text-primary/70 block mb-1">Strengths</span>
                          <ul className="list-disc list-inside space-y-1">
                            {comp.strengths.slice(0, 3).map((s, i) => <li key={i}>{s}</li>)}
                          </ul>
                        </div>
                        <div>
                          <span className="font-bold text-xs uppercase text-accent block mb-1">Unique Selling Proposition</span>
                          <p className="italic text-accent-foreground/80">{comp.usp}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <div className="space-y-6">
              <Card className="bg-accent/5 border-accent/20">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <ArrowUpRight className="w-4 h-4 text-accent" />
                    Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {results.competitorAnalysis.marketOpportunities.map((op, idx) => (
                      <li key={idx} className="text-sm flex gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                        {op}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card className="bg-destructive/5 border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-destructive" />
                    Market Challenges
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {results.competitorAnalysis.marketChallenges.map((ch, idx) => (
                      <li key={idx} className="text-sm flex gap-2">
                        <AlertTriangle className="w-4 h-4 text-destructive shrink-0" />
                        {ch}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* SWOT Report Tab */}
        <TabsContent value="swot" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SwotCard title="Strengths" items={results.swotReport.strengths} variant="positive" icon={<Zap />} />
            <SwotCard title="Weaknesses" items={results.swotReport.weaknesses} variant="negative" icon={<AlertTriangle />} />
            <SwotCard title="Opportunities" items={results.swotReport.opportunities} variant="positive" icon={<Target />} />
            <SwotCard title="Threats" items={results.swotReport.threats} variant="negative" icon={<Shield />} />
          </div>
        </TabsContent>

        {/* Revenue Model Tab */}
        <TabsContent value="revenue" className="mt-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-primary" />
                Recommended Models
              </h3>
              {results.revenueModels.revenueModels.map((model, idx) => (
                <Card key={idx} className="border-l-4 border-l-primary">
                  <CardHeader>
                    <CardTitle className="text-lg">{model.name}</CardTitle>
                    <CardDescription>{model.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase text-green-600">Pros</p>
                      <ul className="text-xs space-y-1">
                        {model.pros.map((p, i) => <li key={i} className="flex gap-1"><span>•</span>{p}</li>)}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase text-red-600">Cons</p>
                      <ul className="text-xs space-y-1">
                        {model.cons.map((c, i) => <li key={i} className="flex gap-1"><span>•</span>{c}</li>)}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Target className="w-5 h-5 text-accent" />
                Pricing Strategies
              </h3>
              {results.revenueModels.pricingStrategies.map((strat, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="text-lg">{strat.name}</CardTitle>
                    <CardDescription>{strat.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted p-3 rounded-lg text-sm italic">
                      <span className="font-bold text-primary not-italic">Recommendation: </span>
                      {strat.recommendation}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Marketing Plan Tab */}
        <TabsContent value="marketing" className="mt-6">
           <Card>
              <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                <CardTitle>Executive Marketing Summary</CardTitle>
                <CardDescription className="text-primary-foreground/80">{results.marketingPlan.executiveSummary}</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-12">
                   <div className="space-y-6">
                      <h4 className="font-bold text-lg flex items-center gap-2">
                        <ArrowUpRight className="w-5 h-5 text-accent" />
                        Target Channels
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {results.marketingPlan.targetChannels.map((channel, i) => (
                          <Badge key={i} variant="secondary" className="px-3 py-1 text-sm">{channel}</Badge>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground italic">
                        Recommended based on your target demographic behavior and acquisition cost projections.
                      </p>
                   </div>
                   <div className="space-y-6">
                      <h4 className="font-bold text-lg flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-primary" />
                        Key Strategies
                      </h4>
                      <ul className="space-y-4">
                        {results.marketingPlan.marketingStrategies.map((strat, i) => (
                          <li key={i} className="flex gap-4">
                            <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold text-xs">{i+1}</div>
                            <p className="text-sm leading-relaxed">{strat}</p>
                          </li>
                        ))}
                      </ul>
                   </div>
                </div>
              </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SwotCard({ title, items, variant, icon }: { title: string, items: string[], variant: 'positive' | 'negative', icon: React.ReactNode }) {
  return (
    <Card className={cn(
      "border-2",
      variant === 'positive' ? "border-green-100 bg-green-50/20" : "border-red-100 bg-red-50/20"
    )}>
      <CardHeader className="flex flex-row items-center gap-3 space-y-0">
        <div className={cn(
          "p-2 rounded-lg",
          variant === 'positive' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        )}>
          {icon}
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item, idx) => (
            <li key={idx} className="text-sm flex gap-2">
              <span className="text-muted-foreground shrink-0">•</span>
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
