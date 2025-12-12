import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Users, BookOpen, BrainCircuit, ArrowRight, FileText, PenTool } from "lucide-react";
import { Link } from "wouter";
import { RECENT_ACTIVITY } from "@/lib/mockData";
import { getQuizzes, Quiz } from "@/lib/quizStore";
import { cn } from "@/lib/utils";
import generatedImage from '@assets/generated_images/minimalist_education_illustration_with_books_and_mobile_phone.png';

export default function Home() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    // Load quizzes from our store (which merges local + mock)
    setQuizzes(getQuizzes());
  }, []);

  return (
    <Layout headerTitle="Dashboard" headerSubtitle="Welcome back, Teacher">
      {/* Hero / Welcome Section */}
      <div className="mb-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 to-primary text-primary-foreground shadow-lg">
        <div className="relative z-10 p-6 md:p-8">
          <h2 className="text-2xl font-bold font-heading mb-2">Ready to teach?</h2>
          <p className="text-primary-foreground/90 mb-6 max-w-md">
            You have 2 active quizzes and 5 lesson plans pending review.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/quiz-generator">
              <Button size="sm" variant="secondary" className="font-medium">
                <Plus className="mr-2 h-4 w-4" /> New Quiz
              </Button>
            </Link>
            <Link href="/lesson-planner">
              <Button size="sm" variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white font-medium">
                <BookOpen className="mr-2 h-4 w-4" /> Plan Lesson
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-20 w-32 h-32 md:w-48 md:h-48 transform translate-y-1/4 translate-x-1/4">
             <img src={generatedImage} alt="Education" className="w-full h-full object-contain filter grayscale invert" />
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="shadow-sm border-border/60 hover:border-primary/50 transition-colors">
          <CardContent className="p-4 flex flex-col items-center text-center">
            <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-2">
              <Users className="h-5 w-5" />
            </div>
            <span className="text-2xl font-bold text-foreground">124</span>
            <span className="text-xs text-muted-foreground">Students</span>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/60 hover:border-primary/50 transition-colors">
          <CardContent className="p-4 flex flex-col items-center text-center">
            <div className="h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-2">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <span className="text-2xl font-bold text-foreground">85%</span>
            <span className="text-xs text-muted-foreground">Avg. Score</span>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/60 hover:border-primary/50 transition-colors">
          <CardContent className="p-4 flex flex-col items-center text-center">
            <div className="h-10 w-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-2">
              <FileText className="h-5 w-5" />
            </div>
            <span className="text-2xl font-bold text-foreground">12</span>
            <span className="text-xs text-muted-foreground">Pending Marking</span>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/60 hover:border-primary/50 transition-colors">
          <CardContent className="p-4 flex flex-col items-center text-center">
            <div className="h-10 w-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-2">
              <PenTool className="h-5 w-5" />
            </div>
            <span className="text-2xl font-bold text-foreground">3</span>
            <span className="text-xs text-muted-foreground">Active Quizzes</span>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Split */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-semibold text-lg">Recent Activity</h3>
            <Button variant="link" size="sm" className="text-primary h-auto p-0">View all</Button>
          </div>
          
          <div className="space-y-3">
            {RECENT_ACTIVITY.map((activity) => (
              <div key={activity.id} className="flex gap-3 items-start p-3 bg-card rounded-lg border border-border shadow-sm">
                <div className={cn("h-2 w-2 rounded-full mt-2 flex-shrink-0", 
                  activity.type === 'submission' ? "bg-green-500" : 
                  activity.type === 'alert' ? "bg-red-500" : "bg-blue-500"
                )} />
                <div className="flex-1">
                  <p className="text-sm text-foreground font-medium">{activity.text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Quizzes */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-semibold text-lg">Your Quizzes</h3>
            <Link href="/quizzes">
              <Button variant="link" size="sm" className="text-primary h-auto p-0">Manage</Button>
            </Link>
          </div>

          <div className="space-y-3">
            {quizzes.slice(0, 3).map((quiz) => (
              <Link key={quiz.id} href={`/quiz/${quiz.id}`}>
                <div className="group flex flex-col p-4 bg-card rounded-lg border border-border shadow-sm hover:border-primary/50 hover:shadow-md transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{quiz.title}</h4>
                      <p className="text-xs text-muted-foreground">{quiz.subject} • {quiz.grade}</p>
                    </div>
                    <Badge variant={quiz.status === 'Active' ? 'default' : 'secondary'} className={cn(
                      quiz.status === 'Active' && "bg-green-100 text-green-700 hover:bg-green-200"
                    )}>
                      {quiz.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-dashed border-border">
                    <span className="text-xs text-muted-foreground">{quiz.date}</span>
                    <div className="flex items-center text-xs font-medium text-primary">
                      {quiz.status === 'Completed' ? 'View Results' : 'View Details'} 
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
