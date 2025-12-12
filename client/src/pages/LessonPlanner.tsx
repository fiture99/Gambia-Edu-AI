import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { UploadCloud, FileText, Download, Sparkles, Printer, Share2, Clock, BookOpen, CheckSquare, List } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

export default function LessonPlanner() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const { toast } = useToast();

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
      toast({
        title: "Lesson Plan Generated",
        description: "AI has structured your lesson with objectives and activities.",
      });
    }, 2500);
  };

  return (
    <Layout headerTitle="Lesson Planner" headerSubtitle="AI Assistant">
      <div className="space-y-6 pb-20">
        {!generated ? (
          <Card className="border-border/60 shadow-sm animate-in fade-in slide-in-from-bottom-4">
            <CardHeader>
              <CardTitle>Create New Lesson Plan</CardTitle>
              <CardDescription>Upload resources or describe your topic to get a detailed plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/25 rounded-xl p-10 bg-muted/5 hover:bg-muted/10 transition-colors cursor-pointer group">
                <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-lg mb-1">Upload Notes or Textbook</h3>
                <p className="text-sm text-muted-foreground text-center max-w-xs mb-4">
                  PDF, JPG, or PNG supported. Max 10MB.
                </p>
                <Button variant="outline" className="gap-2">
                  <FileText className="h-4 w-4" /> Select File
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or start from scratch</span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input placeholder="e.g. Integrated Science" />
                </div>
                <div className="space-y-2">
                  <Label>Grade Level</Label>
                  <Input placeholder="e.g. Grade 9" />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input placeholder="e.g. 45 minutes" />
                </div>
                <div className="space-y-2">
                  <Label>Topic</Label>
                  <Input placeholder="e.g. Photosynthesis & Respiration" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Learning Goals / Key Concepts</Label>
                <Textarea 
                  placeholder="What should students understand by the end of the lesson?" 
                  className="min-h-[100px] resize-none"
                />
              </div>

              <Button onClick={handleGenerate} disabled={isGenerating} className="w-full h-12 text-base shadow-md bg-gradient-to-r from-primary to-primary/90">
                {isGenerating ? (
                  <>
                    <Sparkles className="mr-2 h-4 w-4 animate-spin" /> Analyzing Resources...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" /> Generate Detailed Plan
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold font-heading text-primary">Photosynthesis</h2>
                <p className="text-sm text-muted-foreground">Grade 9 • Integrated Science • 45 mins</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setGenerated(false)}>Edit Info</Button>
                <Button size="sm" className="shadow-sm"><Download className="h-4 w-4 mr-2" /> Save PDF</Button>
              </div>
            </div>

            <Tabs defaultValue="plan" className="w-full">
              <TabsList className="w-full grid grid-cols-3 mb-4">
                <TabsTrigger value="plan">Lesson Plan</TabsTrigger>
                <TabsTrigger value="materials">Materials</TabsTrigger>
                <TabsTrigger value="worksheet">Student Worksheet</TabsTrigger>
              </TabsList>
              
              <TabsContent value="plan" className="space-y-4">
                {/* Objectives Card */}
                <Card className="border-l-4 border-l-blue-500">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckSquare className="h-4 w-4 text-blue-500" /> Learning Objectives
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Define photosynthesis and write its chemical equation.</li>
                      <li>Identify the role of chlorophyll and sunlight in the process.</li>
                      <li>Differentiate between photosynthesis and respiration.</li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Timeline Card */}
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-500" /> Lesson Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="relative pl-4 border-l-2 border-muted space-y-6">
                      <div className="relative">
                        <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-orange-500" />
                        <h4 className="text-sm font-bold">Introduction (5 mins)</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Show a wilting plant vs. a healthy plant. Ask students "How do plants eat?" to trigger discussion.
                        </p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-muted-foreground" />
                        <h4 className="text-sm font-bold">Core Concept (15 mins)</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Explain the equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. Use the blackboard diagram.
                        </p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-muted-foreground" />
                        <h4 className="text-sm font-bold">Activity: Leaf Test (15 mins)</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Demonstrate the iodine test for starch on a leaf (if materials available) or use diagram cards.
                        </p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-green-500" />
                        <h4 className="text-sm font-bold">Assessment & Wrap-up (10 mins)</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Quick quiz and homework assignment.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="materials">
                 <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-purple-500" /> Required Resources
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border">
                         <span className="text-sm font-medium">Iodine Solution</span>
                         <Badge variant="outline">Lab Item</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border">
                         <span className="text-sm font-medium">Green Leaf (boiled in alcohol)</span>
                         <Badge variant="outline">Prep Required</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border">
                         <span className="text-sm font-medium">Diagram of Plant Cell</span>
                         <Badge variant="secondary">Printable</Badge>
                      </div>
                    </div>
                  </CardContent>
                 </Card>
              </TabsContent>

              <TabsContent value="worksheet">
                <Card className="h-[500px] flex flex-col">
                  <CardHeader className="border-b bg-muted/10 pb-4">
                     <div className="flex justify-between items-center">
                        <CardTitle className="text-base">Student Worksheet Preview</CardTitle>
                        <Button variant="ghost" size="sm"><Printer className="h-4 w-4" /></Button>
                     </div>
                  </CardHeader>
                  <CardContent className="flex-1 p-8 bg-white text-black font-serif overflow-y-auto">
                     <div className="text-center mb-8">
                       <h1 className="text-2xl font-bold uppercase tracking-widest">Worksheet</h1>
                       <p className="italic text-gray-500">Topic: Photosynthesis</p>
                     </div>
                     
                     <div className="space-y-6">
                       <div>
                         <h3 className="font-bold border-b border-black mb-2">Part A: Multiple Choice</h3>
                         <ol className="list-decimal list-inside space-y-2">
                           <li>Where does photosynthesis take place? <br/><span className="pl-6 text-sm text-gray-600">a) Roots b) Leaves c) Stem</span></li>
                           <li>What gas is released? <br/><span className="pl-6 text-sm text-gray-600">a) Oxygen b) Carbon Dioxide c) Nitrogen</span></li>
                         </ol>
                       </div>

                       <div>
                         <h3 className="font-bold border-b border-black mb-2">Part B: Short Answer</h3>
                         <div className="space-y-4">
                           <p>1. Explain why plants need sunlight.</p>
                           <div className="h-16 border-b border-dotted border-gray-400"></div>
                           <p>2. Draw and label a chloroplast.</p>
                           <div className="h-24 border border-gray-300"></div>
                         </div>
                       </div>
                     </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </Layout>
  );
}
