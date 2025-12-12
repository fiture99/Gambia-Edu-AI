import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { MOCK_STUDENT_ANSWERS, MOCK_QUIZ_QUESTIONS } from "@/lib/mockData";
import { Check, X, Edit2, Bot, ChevronLeft, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function Marking() {
  const [currentStudentIndex, setCurrentStudentIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const { toast } = useToast();

  const student = MOCK_STUDENT_ANSWERS[currentStudentIndex];
  const totalQuestions = student.answers.length;

  const nextStudent = () => {
    if (currentStudentIndex < MOCK_STUDENT_ANSWERS.length - 1) {
      setCurrentStudentIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      toast({
        title: "All marking completed!",
        description: "Great job completing the marking for this class.",
      });
    }
  };

  const prevStudent = () => {
    if (currentStudentIndex > 0) {
      setCurrentStudentIndex(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  return (
    <Layout headerTitle="Auto-Marking" headerSubtitle={`${student.studentName} (${currentStudentIndex + 1}/${MOCK_STUDENT_ANSWERS.length})`}>
      
      {/* Student Progress Header */}
      <div className="mb-6 flex items-center justify-between bg-card p-4 rounded-xl border border-border shadow-sm">
        <Button variant="outline" size="icon" onClick={prevStudent} disabled={currentStudentIndex === 0}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="text-center">
          <h2 className="font-bold text-lg">{student.studentName}</h2>
          <p className="text-xs text-muted-foreground">Grade 9 • Basic Algebra</p>
        </div>
        <Button variant="outline" size="icon" onClick={nextStudent} disabled={currentStudentIndex === MOCK_STUDENT_ANSWERS.length - 1}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-6 pb-20">
        {student.answers.map((answer, idx) => {
          const question = MOCK_QUIZ_QUESTIONS.find(q => q.id === answer.questionId);
          const currentScore = scores[`${student.studentId}-${answer.questionId}`] ?? answer.aiScore;
          const maxPoints = question?.points || 1;
          const isFullScore = currentScore === maxPoints;
          
          return (
            <Card key={answer.questionId} className="overflow-hidden border-border/60 shadow-sm">
              <CardHeader className="bg-muted/30 pb-3">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-medium text-foreground">
                    <span className="text-primary font-bold mr-2">Q{idx + 1}.</span>
                    {question?.question}
                  </h3>
                  <Badge variant="outline" className="bg-background whitespace-nowrap">
                    {currentScore} / {maxPoints} pts
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="pt-4 space-y-4">
                {/* Answer Comparison */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Student Answer</span>
                    <div className="p-3 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900 rounded-md text-sm font-medium">
                      {answer.answer}
                    </div>
                  </div>
                  
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-green-600/80 uppercase tracking-wider flex items-center gap-1">
                      <Check className="h-3 w-3" /> Correct Answer
                    </span>
                    <div className="p-3 bg-green-50/50 dark:bg-green-950/20 border border-green-100 dark:border-green-900 rounded-md text-sm text-muted-foreground">
                      {question?.correctAnswer}
                    </div>
                  </div>
                </div>

                {/* AI Feedback & Scoring */}
                <div className="bg-secondary/30 rounded-lg p-3 border border-secondary">
                  <div className="flex items-center gap-2 mb-2">
                    <Bot className="h-4 w-4 text-primary" />
                    <span className="text-xs font-bold text-primary">AI Evaluation</span>
                    <span className="text-[10px] text-muted-foreground ml-auto">Confidence: {(answer.confidence * 100).toFixed(0)}%</span>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <Slider 
                        value={[currentScore]} 
                        max={maxPoints} 
                        step={0.5} 
                        onValueChange={(val) => setScores(prev => ({...prev, [`${student.studentId}-${answer.questionId}`]: val[0]}))}
                        className="py-2"
                      />
                    </div>
                    <div className="flex gap-1">
                      <Button 
                        size="sm" 
                        variant={isFullScore ? "default" : "outline"} 
                        className={cn("h-8 w-8 p-0 rounded-full", isFullScore ? "bg-green-600 hover:bg-green-700" : "")}
                        onClick={() => setScores(prev => ({...prev, [`${student.studentId}-${answer.questionId}`]: maxPoints}))}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant={currentScore === 0 ? "destructive" : "outline"} 
                        className="h-8 w-8 p-0 rounded-full"
                        onClick={() => setScores(prev => ({...prev, [`${student.studentId}-${answer.questionId}`]: 0}))}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                   <Edit2 className="h-3 w-3 text-muted-foreground" />
                   <Input 
                     placeholder="Add feedback for student..." 
                     className="h-8 text-xs border-transparent hover:border-border focus:border-primary bg-transparent px-0" 
                   />
                </div>
              </CardContent>
            </Card>
          );
        })}

        <div className="sticky bottom-20 flex justify-center pt-4">
           <Button className="w-full max-w-sm shadow-xl" size="lg" onClick={nextStudent}>
             {currentStudentIndex === MOCK_STUDENT_ANSWERS.length - 1 ? 'Finish Marking' : 'Submit & Next Student'}
           </Button>
        </div>
      </div>
    </Layout>
  );
}
