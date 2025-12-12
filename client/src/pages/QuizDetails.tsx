import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Users, Clock, Award, Play } from "lucide-react";
import { getQuizById } from "@/lib/quizStore";

export default function QuizDetails({ params }: { params: { id: string } }) {
  const quizId = parseInt(params.id);
  const quiz = getQuizById(quizId);
  const [, setLocation] = useLocation();

  if (!quiz) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <h2 className="text-xl font-bold mb-2">Quiz Not Found</h2>
          <Button onClick={() => setLocation("/")}>Go Home</Button>
        </div>
      </Layout>
    )
  }

  return (
    <Layout hideHeader>
      <div className="pb-20">
        <div className="relative bg-primary h-48 -mx-4 md:mx-0 md:rounded-t-xl p-6 text-primary-foreground flex flex-col justify-end">
          <Button 
            variant="ghost" 
            size="sm" 
            className="absolute top-4 left-4 text-primary-foreground hover:bg-white/10"
            onClick={() => setLocation("/")}
          >
            <ArrowLeft className="h-5 w-5 mr-1" /> Back
          </Button>
          
          <Badge className="self-start mb-2 bg-white/20 hover:bg-white/30 text-white border-none">
            {quiz.subject}
          </Badge>
          <h1 className="text-3xl font-heading font-bold">{quiz.title}</h1>
          <p className="text-primary-foreground/80">{quiz.grade} • Created on {quiz.date}</p>
        </div>

        <div className="container px-4 -mt-8 relative z-10 space-y-6">
          {/* Stats Row */}
          <Card className="shadow-lg border-none">
            <CardContent className="p-6 grid grid-cols-3 gap-4 divide-x divide-border">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1 text-muted-foreground">
                  <Users className="h-4 w-4 mr-1" />
                </div>
                <div className="text-2xl font-bold">
                  {quiz.status === 'Active' ? '0' : '24'}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Submitted</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1 text-muted-foreground">
                  <Award className="h-4 w-4 mr-1" />
                </div>
                <div className="text-2xl font-bold">{quiz.avgScore > 0 ? quiz.avgScore + "%" : "-"}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Avg Score</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1 text-muted-foreground">
                  <Clock className="h-4 w-4 mr-1" />
                </div>
                <div className="text-2xl font-bold">15m</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Avg Time</div>
              </div>
            </CardContent>
          </Card>

          {/* Action Section */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-lg">Actions</h3>
            
            <div className="grid gap-3">
              <Link href={`/marking/${quiz.id}`}>
                <Button className="w-full h-12 text-lg shadow-md flex items-center justify-between group">
                  <span className="flex items-center">
                     <Play className="h-5 w-5 mr-3 fill-current" /> 
                     Start Marking
                  </span>
                  <Badge variant="secondary" className="group-hover:bg-background">
                     {quiz.status === 'Active' ? '0 Pending' : '12 Pending'}
                  </Badge>
                </Button>
              </Link>
              
              <Button variant="outline" className="w-full h-12 justify-start px-4">
                View Questions
              </Button>
              <Button variant="outline" className="w-full h-12 justify-start px-4">
                Export Results (CSV)
              </Button>
            </div>
          </div>
          
          {/* If new quiz, show questions list instead of stats */}
          {quiz.status === 'Active' && quiz.questions && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quiz Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 {quiz.questions.map((q: any, i: number) => (
                   <div key={i} className="space-y-1 pb-3 border-b last:border-0">
                     <div className="flex justify-between text-sm font-medium">
                       <span>{i+1}. {q.question}</span>
                       <span className="text-muted-foreground">{q.points} pts</span>
                     </div>
                     <p className="text-xs text-muted-foreground">Answer: {q.correctAnswer}</p>
                   </div>
                 ))}
              </CardContent>
            </Card>
          )}

          {/* Performance Breakdown Placeholder (only for old quizzes) */}
          {quiz.status !== 'Active' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Question Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-2">
                   <div className="flex justify-between text-sm">
                     <span>Q1. Algebra Basics</span>
                     <span className="text-green-600 font-bold">92% Correct</span>
                   </div>
                   <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                     <div className="h-full bg-green-500 w-[92%]" />
                   </div>
                 </div>
                 {/* ... other stats ... */}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
