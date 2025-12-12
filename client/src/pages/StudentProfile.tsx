import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { TrendingUp, AlertTriangle, Medal, BookOpen, Clock } from "lucide-react";
import { STUDENTS } from "@/lib/mockData";
import { useLocation } from "wouter";

const PERFORMANCE_DATA = [
  { subject: 'Math', score: 85, classAvg: 70 },
  { subject: 'Eng', score: 92, classAvg: 75 },
  { subject: 'Sci', score: 78, classAvg: 65 },
  { subject: 'Soc', score: 88, classAvg: 72 },
  { subject: 'ICT', score: 95, classAvg: 80 },
];

const HISTORY_DATA = [
  { date: 'Sep', score: 75 },
  { date: 'Oct', score: 82 },
  { date: 'Nov', score: 78 },
  { date: 'Dec', score: 88 },
];

export default function StudentProfile({ params }: { params: { id: string } }) {
  const studentId = parseInt(params.id);
  const student = STUDENTS.find(s => s.id === studentId) || STUDENTS[0];

  return (
    <Layout headerTitle="Student Profile" headerSubtitle="Detailed Analysis">
      <div className="space-y-6 pb-20">
        
        {/* Profile Header */}
        <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border shadow-sm">
          <Avatar className="h-20 w-20 border-4 border-background shadow-md">
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
              {student.avatar}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 pt-1">
            <h2 className="text-xl font-bold">{student.name}</h2>
            <p className="text-sm text-muted-foreground">Grade 9 • Roll No. {100 + student.id}</p>
            <div className="flex gap-2 mt-3">
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                Attendance: {student.attendance}
              </Badge>
              <Badge variant="outline">GPA: 3.8</Badge>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <Card className="bg-gradient-to-r from-primary/5 to-transparent border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-primary flex items-center gap-2">
              <SparklesIcon className="h-4 w-4" /> AI Performance Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground/80 leading-relaxed">
              {student.name.split(' ')[0]} is showing strong improvement in <span className="font-semibold text-primary">Mathematics</span> and <span className="font-semibold text-primary">ICT</span>. 
              However, recent essays in English suggest a need for focus on <span className="font-semibold text-orange-600">grammar structure</span>. 
              Recommended: Assign extra reading comprehension exercises.
            </p>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <Medal className="h-6 w-6 text-yellow-500 mb-2" />
              <span className="text-2xl font-bold">4th</span>
              <span className="text-xs text-muted-foreground">Class Rank</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <BookOpen className="h-6 w-6 text-blue-500 mb-2" />
              <span className="text-2xl font-bold">12</span>
              <span className="text-xs text-muted-foreground">Quizzes Taken</span>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="overview">Progress Trend</TabsTrigger>
            <TabsTrigger value="subjects">Subject Breakdown</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Academic Trajectory</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={HISTORY_DATA}>
                      <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                      <YAxis domain={[50, 100]} tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorScore)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="subjects" className="mt-4">
            <Card>
              <CardContent className="pt-6 space-y-4">
                {PERFORMANCE_DATA.map((item) => (
                  <div key={item.subject} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.subject}</span>
                      <span className="text-muted-foreground">{item.score}%</span>
                    </div>
                    <Progress value={item.score} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Recent Submissions */}
        <div>
          <h3 className="font-heading font-semibold text-lg mb-3">Recent Activity</h3>
          <div className="space-y-3">
             <div className="flex items-center justify-between p-3 bg-card border rounded-lg">
                <div className="flex items-center gap-3">
                   <div className="h-10 w-10 bg-green-100 text-green-700 rounded-lg flex items-center justify-center font-bold">A</div>
                   <div>
                     <p className="text-sm font-medium">Basic Algebra Quiz</p>
                     <p className="text-xs text-muted-foreground">2 days ago</p>
                   </div>
                </div>
                <div className="text-right">
                   <span className="block font-bold text-green-600">92%</span>
                </div>
             </div>
             <div className="flex items-center justify-between p-3 bg-card border rounded-lg">
                <div className="flex items-center gap-3">
                   <div className="h-10 w-10 bg-orange-100 text-orange-700 rounded-lg flex items-center justify-center font-bold">C+</div>
                   <div>
                     <p className="text-sm font-medium">English Composition</p>
                     <p className="text-xs text-muted-foreground">5 days ago</p>
                   </div>
                </div>
                <div className="text-right">
                   <span className="block font-bold text-orange-600">78%</span>
                </div>
             </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}

function SparklesIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  )
}
