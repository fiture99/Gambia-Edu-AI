import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Save, Trash2, PlusCircle, CheckCircle, Wifi } from "lucide-react";
import { SUBJECTS, GRADES, MOCK_QUIZ_QUESTIONS } from "@/lib/mockData";
import { MOCK_QUESTIONS_BY_SUBJECT } from "@/lib/mockDataQuestions";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

import { saveQuiz } from "@/lib/quizStore";
import { format } from "date-fns";

export default function QuizGenerator() {
  const [step, setStep] = useState<"config" | "generating" | "review">("config");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [grade, setGrade] = useState(GRADES[2]);
  const [topic, setTopic] = useState("");
  const [generatedQuestions, setGeneratedQuestions] = useState(MOCK_QUIZ_QUESTIONS);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleGenerate = () => {
    setStep("generating");
    
    // Simulate AI delay with "Online" feel
    setTimeout(() => {
      // Pick questions based on subject, or fallback to generic ones
      const questions = MOCK_QUESTIONS_BY_SUBJECT[subject] || MOCK_QUESTIONS_BY_SUBJECT["Mathematics"];
      setGeneratedQuestions(questions);
      
      setStep("review");
      toast({
        title: "Quiz Generated Successfully",
        description: `AI has created 10 questions for ${subject}.`,
      });
    }, 2500);
  };

  const handleSave = () => {
    const newQuizId = saveQuiz({
      title: topic || `${subject} Quiz`,
      subject: subject,
      grade: grade,
      date: format(new Date(), "yyyy-MM-dd"),
      status: "Active",
      avgScore: 0,
      questions: generatedQuestions
    });

    toast({
      title: "Quiz Saved & Published",
      description: "Redirecting to quiz details...",
    });
    
    setLocation(`/quiz/${newQuizId}`);
  };

  return (
    <Layout headerTitle="New Quiz" headerSubtitle="AI Generator">
      
      {step === "config" && (
        <Card className="border-border/60 shadow-sm animate-in fade-in slide-in-from-bottom-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Quiz Configuration
              <span className="text-[10px] font-normal px-2 py-0.5 rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                <Wifi className="h-3 w-3" /> Online
              </span>
            </CardTitle>
            <CardDescription>Select the topic and grade level for the AI.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Subject</Label>
              <Select value={subject} onValueChange={setSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent className="max-h-[200px]">
                  {SUBJECTS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Grade Level</Label>
              <Select value={grade} onValueChange={setGrade}>
                <SelectTrigger>
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  {GRADES.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Topic / Keywords</Label>
              <Input 
                placeholder="e.g. Photosynthesis, Fractions, African History" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">The AI will generate questions based on these keywords.</p>
            </div>

            <div className="pt-4">
              <Button onClick={handleGenerate} className="w-full h-11 text-base shadow-md bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary transition-all">
                <Sparkles className="mr-2 h-4 w-4" /> Generate Quiz with AI
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === "generating" && (
        <div className="flex flex-col items-center justify-center py-20 animate-in fade-in">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
            <Loader2 className="h-12 w-12 text-primary animate-spin relative z-10" />
          </div>
          <h3 className="mt-6 text-lg font-semibold">Connecting to AI Service...</h3>
          <p className="text-muted-foreground text-center max-w-xs mt-2 text-sm animate-pulse">
            Analyzing {subject} curriculum... <br/>
            Formulating questions...
          </p>
        </div>
      )}

      {step === "review" && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-heading">Review Questions</h2>
            <Button size="sm" variant="outline" onClick={() => setStep("config")}>Edit Config</Button>
          </div>

          <div className="space-y-4">
            {generatedQuestions.map((q, idx) => (
              <Card key={q.id} className="border-l-4 border-l-primary shadow-sm overflow-hidden">
                <CardContent className="p-4 pt-5">
                  <div className="flex gap-3 mb-3">
                    <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold">
                      {idx + 1}
                    </span>
                    <Input 
                      className="font-medium text-base border-none shadow-none p-0 h-auto focus-visible:ring-0" 
                      defaultValue={q.question} 
                    />
                  </div>
                  
                  <div className="ml-9 space-y-3">
                    <div className="bg-muted/50 p-3 rounded-md">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                        <Label className="text-xs font-medium text-muted-foreground">Correct Answer</Label>
                      </div>
                      <Textarea 
                        className="min-h-[60px] bg-transparent border-none shadow-none p-0 text-sm focus-visible:ring-0 resize-none" 
                        defaultValue={q.correctAnswer} 
                      />
                    </div>
                    
                    <div className="flex justify-between items-center pt-1">
                      <div className="flex items-center gap-2">
                        <Label className="text-xs text-muted-foreground">Points:</Label>
                        <Input className="w-16 h-7 text-xs" type="number" defaultValue={q.points} />
                      </div>
                      <Button variant="ghost" size="sm" className="h-7 text-destructive hover:text-destructive/80 hover:bg-destructive/10">
                        <Trash2 className="h-3 w-3 mr-1" /> Remove
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button variant="outline" className="w-full border-dashed">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Question
            </Button>
          </div>

          <div className="sticky bottom-20 bg-background/80 backdrop-blur-md p-4 border-t border-border -mx-4 md:mx-0 md:rounded-lg md:border md:shadow-lg mt-8 flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setStep("config")}>Cancel</Button>
            <Button className="flex-1 shadow-lg" onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" /> Save & Publish
            </Button>
          </div>
        </div>
      )}
    </Layout>
  );
}
