import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UploadCloud, FileText, Download, Sparkles, Printer, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LessonPlanner() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState("");
  const { toast } = useToast();

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedContent(`
# Lesson Summary: Photosynthesis

## Key Concepts
1. **Definition**: The process by which green plants and some other organisms use sunlight to synthesize foods with the help of chlorophyll.
2. **Equation**: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂
3. **Importance**: Produces oxygen for us to breathe and food (glucose) for energy.

## Class Activity
- **Group Discussion**: Why do leaves change color?
- **Experiment**: Testing a leaf for starch using iodine solution.

## Homework Questions
1. What is the role of chlorophyll?
2. Why is sunlight necessary for photosynthesis?
3. Draw a diagram of a plant cell.
      `.trim());
      toast({
        title: "Lesson Plan Generated",
        description: "AI has summarized your notes into a structured plan.",
      });
    }, 2000);
  };

  return (
    <Layout headerTitle="Lesson Planner" headerSubtitle="AI Assistant">
      <div className="space-y-6">
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/25 rounded-xl p-10 bg-muted/5 hover:bg-muted/10 transition-colors cursor-pointer">
              <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <UploadCloud className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-lg mb-1">Upload Notes or Textbook Photo</h3>
              <p className="text-sm text-muted-foreground text-center max-w-xs mb-4">
                Take a picture of your textbook or upload a PDF to generate a lesson plan.
              </p>
              <Button variant="outline" className="gap-2">
                <FileText className="h-4 w-4" /> Select File
              </Button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-px bg-border flex-1" />
                <span className="text-xs text-muted-foreground font-medium uppercase">Or type details</span>
                <div className="h-px bg-border flex-1" />
              </div>

              <div className="space-y-2">
                <Label>Topic / Subject</Label>
                <Input placeholder="e.g. Science - Photosynthesis" />
              </div>

              <div className="space-y-2">
                <Label>Key Points (Optional)</Label>
                <Textarea placeholder="Enter rough notes here..." className="min-h-[100px]" />
              </div>

              <Button onClick={handleGenerate} disabled={isGenerating} className="w-full h-11 shadow-md">
                {isGenerating ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" /> Generate Lesson Plan
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {generatedContent && (
          <div className="animate-in fade-in slide-in-from-bottom-8 space-y-4">
            <Tabs defaultValue="summary" className="w-full">
              <TabsList className="w-full grid grid-cols-2">
                <TabsTrigger value="summary">Lesson Summary</TabsTrigger>
                <TabsTrigger value="worksheet">Student Worksheet</TabsTrigger>
              </TabsList>
              
              <TabsContent value="summary" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <Textarea 
                        value={generatedContent} 
                        onChange={(e) => setGeneratedContent(e.target.value)}
                        className="min-h-[300px] font-mono text-sm bg-transparent border-none shadow-none resize-none focus-visible:ring-0 p-0 leading-relaxed"
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="worksheet" className="mt-4">
                <Card>
                  <CardContent className="p-6 flex flex-col items-center justify-center min-h-[300px] text-center space-y-4">
                     <FileText className="h-16 w-16 text-muted-foreground/30" />
                     <div>
                       <h3 className="font-semibold">Worksheet Ready</h3>
                       <p className="text-sm text-muted-foreground">Formatted PDF with questions and space for answers.</p>
                     </div>
                     <Button variant="secondary">Preview Worksheet</Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 gap-2">
                <Printer className="h-4 w-4" /> Print
              </Button>
              <Button className="flex-1 gap-2 shadow-md">
                <Download className="h-4 w-4" /> Download PDF
              </Button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
