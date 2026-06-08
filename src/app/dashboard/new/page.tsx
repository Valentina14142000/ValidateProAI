
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { 
  Rocket, 
  Lightbulb, 
  Target, 
  Loader2, 
  Sparkles,
  ArrowRight
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { generateValidationAction } from "./action";

const formSchema = z.object({
  businessIdea: z.string().min(20, {
    message: "Please describe your idea in at least 20 characters.",
  }),
  targetMarket: z.string().min(10, {
    message: "Please describe your target market in at least 10 characters.",
  }),
});

export default function NewValidationPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessIdea: "",
      targetMarket: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const reportId = await generateValidationAction(values);
      toast({
        title: "Analysis complete!",
        description: "Your comprehensive startup report is ready.",
      });
      router.push(`/dashboard/reports/${reportId}`);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error generating report",
        description: "There was a problem with the AI generation. Please try again.",
      });
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">New Validation</h1>
        <p className="text-muted-foreground">Describe your vision and let our AI do the market research for you.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="border-primary/20 shadow-lg shadow-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                Input Details
              </CardTitle>
              <CardDescription>
                The more detail you provide, the more accurate the analysis will be.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <FormField
                    control={form.control}
                    name="businessIdea"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base">Business Idea</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="e.g., A subscription-based platform for local organic farmers to sell surplus produce directly to consumers with zero-waste packaging." 
                            className="min-h-[150px] resize-none text-base"
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>
                          Explain what your product or service does and the problem it solves.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="targetMarket"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base">Target Market</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="e.g., Eco-conscious urban professionals aged 25-45 in Metropolitan areas." 
                            className="text-base"
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>
                          Define who your ideal customers are.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full text-base font-semibold"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Generating Insights...
                      </>
                    ) : (
                      <>
                        Run Analysis
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Why Validate?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 opacity-90 text-sm leading-relaxed">
              <p>Validation reduces risk and saves time. By analyzing competitors and market fit early, you can pivot faster.</p>
              <div className="pt-2">
                <ul className="space-y-2">
                  <li className="flex gap-2">
                    <div className="h-5 w-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">✓</div>
                    Uncover market gaps
                  </li>
                  <li className="flex gap-2">
                    <div className="h-5 w-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">✓</div>
                    Define your USP
                  </li>
                  <li className="flex gap-2">
                    <div className="h-5 w-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">✓</div>
                    Avoid costly mistakes
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">What you'll get</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg"><Target className="w-4 h-4 text-accent" /></div>
                <span className="text-sm font-medium">Competitor Deep-Dive</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg"><Rocket className="w-4 h-4 text-accent" /></div>
                <span className="text-sm font-medium">Marketing Strategy</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg"><Sparkles className="w-4 h-4 text-accent" /></div>
                <span className="text-sm font-medium">SWOT Analysis</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
