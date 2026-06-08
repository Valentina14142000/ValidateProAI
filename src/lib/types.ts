
import { GenerateCompetitorAnalysisOutput } from '@/ai/flows/generate-competitor-analysis-flow';
import { GenerateSwotReportOutput } from '@/ai/flows/generate-swot-report';
import { SuggestRevenueModelsOutput } from '@/ai/flows/suggest-revenue-models-flow';
import { GenerateMarketingPlanOutput } from '@/ai/flows/generate-marketing-plan';

export interface ValidationReport {
  id: string;
  businessIdea: string;
  targetMarket: string;
  timestamp: number;
  results: {
    competitorAnalysis: GenerateCompetitorAnalysisOutput;
    swotReport: GenerateSwotReportOutput;
    revenueModels: SuggestRevenueModelsOutput;
    marketingPlan: GenerateMarketingPlanOutput;
  };
}
