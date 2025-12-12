import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { STUDENTS } from "@/lib/mockData";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from "recharts";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TrendingUp, TrendingDown, AlertCircle, ChevronRight } from "lucide-react";
import { Link } from "wouter";

const DATA = [
  { name: 'Wk 1', score: 65 },
  { name: 'Wk 2', score: 72 },
  { name: 'Wk 3', score: 68 },
  { name: 'Wk 4', score: 85 },
  { name: 'Wk 5', score: 82 },
];

export default function Analytics() {
  return (
    <Layout headerTitle="Analytics" headerSubtitle="Class Performance">
      <div className="space-y-6">
        
        {/* Main Trend Chart */}
        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Class Average Trend</CardTitle>
            <CardDescription>Mathematics - Grade 9</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    tick={{fontSize: 12, fill: 'hsl(var(--muted-foreground))'}} 
                    axisLine={false}
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis 
                    tick={{fontSize: 12, fill: 'hsl(var(--muted-foreground))'}} 
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: "hsl(var(--primary))", strokeWidth: 2, stroke: "#fff" }} 
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-2 mt-4 text-sm text-green-600 font-medium">
              <TrendingUp className="h-4 w-4" />
              <span>+12% improvement since Week 1</span>
            </div>
          </CardContent>
        </Card>

        {/* Needs Attention Section */}
        <Card className="border-l-4 border-l-orange-500 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-500" />
              <CardTitle className="text-base">Needs Attention</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              These students have scored below 60% in the last 2 quizzes.
            </p>
            <div className="flex -space-x-2 overflow-hidden">
               {STUDENTS.slice(3, 5).map(s => (
                 <Link key={s.id} href={`/student/${s.id}`}>
                   <span className="cursor-pointer hover:scale-110 transition-transform block">
                     <Avatar className="border-2 border-background ring-2 ring-orange-100">
                       <AvatarFallback className="bg-orange-100 text-orange-700 font-bold text-xs">{s.avatar}</AvatarFallback>
                     </Avatar>
                   </span>
                 </Link>
               ))}
            </div>
          </CardContent>
        </Card>

        {/* Student List */}
        <Card className="shadow-sm border-border/60">
          <CardHeader>
            <CardTitle>Student Performance</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[300px]">
              <div className="divide-y divide-border">
                {STUDENTS.map((student) => (
                  <Link key={student.id} href={`/student/${student.id}`}>
                    <div className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                            {student.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">{student.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">Attendance: {student.attendance}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="block font-bold text-foreground">{student.grade}</span>
                          <span className="text-[10px] text-muted-foreground">Overall</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
