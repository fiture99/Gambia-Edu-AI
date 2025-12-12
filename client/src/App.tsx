import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import QuizGenerator from "@/pages/QuizGenerator";
import Marking from "@/pages/Marking";
import LessonPlanner from "@/pages/LessonPlanner";
import Analytics from "@/pages/Analytics";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/quiz-generator" component={QuizGenerator} />
      <Route path="/quizzes" component={Home} /> {/* Reuse Home for now, or create separate list page */}
      <Route path="/marking/:id" component={Marking} />
      <Route path="/lessons" component={LessonPlanner} />
      <Route path="/lesson-planner" component={LessonPlanner} />
      <Route path="/analytics" component={Analytics} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
