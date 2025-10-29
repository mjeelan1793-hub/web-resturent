import { summarizeReviews } from "@/ai/flows/smart-review-summaries";
import { Card, CardContent } from "@/components/ui/card";
import { Bot, AlertTriangle } from "lucide-react";

type ReviewSummarizerProps = {
  reviews: string[];
};

export async function ReviewSummarizer({ reviews }: ReviewSummarizerProps) {
  const allReviews = reviews.join("\n\n");
  let summary = "";
  let hasError = false;

  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your-google-api-key-here') {
    hasError = true;
    summary =
      "The AI review summarizer is not configured. Please add your Gemini API key to the .env file.";
  } else {
    try {
      const result = await summarizeReviews({ reviews: allReviews });
      summary = result.summary;
    } catch (error) {
      console.error("Error summarizing reviews:", error);
      hasError = true;
      summary =
        "Could not generate AI summary. Please ensure your Gemini API key is configured correctly.";
    }
  }


  return (
    <Card className={`my-12 ${hasError ? 'bg-destructive/10 border-destructive/20' : 'bg-primary/10 border-primary/20'}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${hasError ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground'}`}>
            {hasError ? <AlertTriangle className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
          </div>
          <div>
            <h3 className={`font-headline text-lg font-bold ${hasError ? 'text-destructive' : 'text-primary'}`}>
              {hasError ? "AI Summary Error" : "A Glimpse of Gusto's Glory"}
            </h3>
            <p className="mt-2 text-foreground/80">{summary}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
