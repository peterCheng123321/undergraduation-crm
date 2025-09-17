"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Search, Download, Eye, Mail, Plus, MessageSquare, Calendar, Notebook, Loader2, MoreHorizontal, Edit, Trash2, Phone } from "lucide-react";

// Enhanced mock student data for analytics
const mockStudents = [
  { id: "1", name: "Alex Johnson", email: "alex.johnson@email.com", grade: "Junior", country: "USA", stage: "Applying", engagement: 85, lastActive: "2 hours ago", risk: "low", essayProgress: 75, aiQueries: 12, documentsUploaded: 3, priority: "medium", needsAttention: false, lastContacted: "3 days ago" },
  { id: "2", name: "Maria Garcia", email: "maria.garcia@email.com", grade: "Senior", country: "Spain", stage: "Submitted", engagement: 92, lastActive: "5 hours ago", risk: "low", essayProgress: 100, aiQueries: 8, documentsUploaded: 5, priority: "low", needsAttention: false, lastContacted: "1 day ago" },
  { id: "3", name: "David Chen", email: "david.chen@email.com", grade: "Sophomore", country: "China", stage: "Exploring", engagement: 45, lastActive: "1 day ago", risk: "high", essayProgress: 20, aiQueries: 3, documentsUploaded: 1, priority: "urgent", needsAttention: true, lastContacted: "8 days ago" },
  { id: "4", name: "Sarah Wilson", email: "sarah.wilson@email.com", grade: "Freshman", country: "UK", stage: "Shortlisting", engagement: 88, lastActive: "3 hours ago", risk: "low", essayProgress: 45, aiQueries: 6, documentsUploaded: 2, priority: "medium", needsAttention: false, lastContacted: "2 days ago" },
  { id: "5", name: "Ahmed Hassan", email: "ahmed.hassan@email.com", grade: "Junior", country: "Egypt", stage: "Applying", engagement: 35, lastActive: "6 hours ago", risk: "high", essayProgress: 15, aiQueries: 2, documentsUploaded: 1, priority: "urgent", needsAttention: true, lastContacted: "10 days ago" },
  { id: "6", name: "Emma Thompson", email: "emma.thompson@email.com", grade: "Senior", country: "Canada", stage: "Exploring", engagement: 95, lastActive: "1 hour ago", risk: "low", essayProgress: 30, aiQueries: 15, documentsUploaded: 4, priority: "low", needsAttention: false, lastContacted: "1 day ago" },
  { id: "7", name: "James Rodriguez", email: "james.rodriguez@email.com", grade: "Junior", country: "Mexico", stage: "Shortlisting", engagement: 82, lastActive: "4 hours ago", risk: "low", essayProgress: 55, aiQueries: 9, documentsUploaded: 3, priority: "medium", needsAttention: false, lastContacted: "5 days ago" },
];

// Generate engagement data based on student data
const generateEngagementData = (students: Array<{engagement: number}>) => {
  const avgEngagement = Math.round(students.reduce((acc, s) => acc + s.engagement, 0) / students.length);
  return [
    { name: "Mon", value: Math.max(40, avgEngagement - 15) },
    { name: "Tue", value: Math.max(40, avgEngagement - 8) },
    { name: "Wed", value: Math.max(40, avgEngagement - 12) },
    { name: "Thu", value: Math.max(40, avgEngagement - 5) },
    { name: "Fri", value: avgEngagement },
    { name: "Sat", value: Math.max(40, avgEngagement - 3) },
    { name: "Sun", value: Math.max(40, avgEngagement - 7) },
  ];
};

// Calculate summary stats from student data
const calculateSummaryStats = (students: Array<{engagement: number; needsAttention: boolean}>) => {
  const avgEngagement = Math.round(students.reduce((acc, s) => acc + s.engagement, 0) / students.length);
  const activeStudents = students.filter(s => s.engagement > 70).length;
  const atRisk = students.filter(s => s.needsAttention || s.engagement < 50).length;
  
  return {
    avgEngagement,
    activeStudents,
    atRisk
  };
};

export default function AnalyticsDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeType, setComposeType] = useState<"email"|"sms">("email");
  const [composeSubject, setComposeSubject] = useState("");
  const [composeContent, setComposeContent] = useState("");
  const [sending, setSending] = useState(false);
  
  // Dynamic data states
  const [students, setStudents] = useState(mockStudents);
  const [engagementData, setEngagementData] = useState(generateEngagementData(mockStudents));
  const [summaryStats, setSummaryStats] = useState(calculateSummaryStats(mockStudents));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Simulate data refresh
  const refreshData = () => {
    setLoading(true);
    setTimeout(() => {
      const newStats = calculateSummaryStats(mockStudents);
      const newEngagement = generateEngagementData(mockStudents);
      setSummaryStats(newStats);
      setEngagementData(newEngagement);
      setLoading(false);
    }, 1000);
  };

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (selectedFilter === "all" || student.risk === selectedFilter)
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4">
      {/* Header */}
      <div className="flex flex-col items-center gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-center">Analytics</h1>
        <p className="text-sm sm:text-base text-muted-foreground text-center">
          Insights based on {students.length} students • Last updated: {new Date().toLocaleTimeString()}
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" pill elevated loading={loading} onClick={refreshData}>
            <Download className="mr-2 h-4 w-4" />
            {loading ? "Refreshing..." : "Refresh Data"}
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            pill
            elevated
            onClick={() => {
              const data = {
                students: students,
                summaryStats: summaryStats,
                engagementData: engagementData,
                exportedAt: new Date().toISOString()
              };
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `analytics-export-${new Date().toISOString().split('T')[0]}.json`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
            }}
          >
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="flex w-full justify-center sticky top-16 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75 border rounded-md px-2 py-2">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="students">Student Directory</TabsTrigger>
          <TabsTrigger value="engagement">Engagement Trend</TabsTrigger>
          <TabsTrigger value="communications">Communications</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="space-y-4 max-w-5xl mx-auto">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {[{
                title: 'Avg Engagement', value: `${summaryStats.avgEngagement}%`, sub: '+5% from last week', color: 'from-blue-500 to-indigo-600'
              },{
                title: 'Active Students', value: `${summaryStats.activeStudents}`, sub: `of ${students.length} total`, color: 'from-green-500 to-emerald-600'
              },{
                title: 'At Risk', value: `${summaryStats.atRisk}`, sub: 'Need immediate attention', color: 'from-red-500 to-rose-600'
              },{
                title: 'AI Queries', value: `${students.reduce((acc, s) => acc + s.aiQueries, 0)}`, sub: 'This month', color: 'from-purple-500 to-fuchsia-600'
              }].map((m, i) => (
                <Card key={i} className="overflow-hidden border-0 shadow-lg">
                  <div className={`h-2 bg-gradient-to-r ${m.color}`} />
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">{m.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{m.value}</div>
                    <p className="text-xs text-muted-foreground">{m.sub}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Engagement Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Engagement Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={engagementData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 12 }} />
                      <YAxis tick={{ fill: '#475569', fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#6366f1" radius={[4,4,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Student Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Students by Stage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {Object.entries(students.reduce((acc: Record<string, number>, s) => {
                      acc[s.stage] = (acc[s.stage] || 0) + 1;
                      return acc;
                    }, {})).map(([stage, count]) => (
                      <div key={stage} className="flex justify-between items-center">
                        <span className="text-sm">{stage}</span>
                        <Badge variant="outline">{count as number}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Students by Grade</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {Object.entries(students.reduce((acc: Record<string, number>, s) => {
                      acc[s.grade] = (acc[s.grade] || 0) + 1;
                      return acc;
                    }, {})).map(([grade, count]) => (
                      <div key={grade} className="flex justify-between items-center">
                        <span className="text-sm">{grade}</span>
                        <Badge variant="outline">{count as number}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* AI Insights */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>AI Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-yellow-50 rounded-lg">
                <p>Essay writing stage is taking 1 week longer than average. Automated reminders recommended.</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p>Weekend activity spike detected. Schedule check-ins for Fridays.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Student Directory Tab */}
        <TabsContent value="students">
          <div className="max-w-5xl mx-auto space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Student Directory</CardTitle>
                  <Button variant="outline" pill elevated onClick={() => {
                    const data = { students: filteredStudents, exportedAt: new Date().toISOString() };
                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `students-export-${new Date().toISOString().split('T')[0]}.json`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                  }}>
                    <Download className="mr-2 h-4 w-4" /> Export
                  </Button>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <Input placeholder="Search students..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Filter by risk" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="low">Low Risk</SelectItem>
                      <SelectItem value="medium">Medium Risk</SelectItem>
                      <SelectItem value="high">High Risk</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[40px]" />
                        <TableHead>Student</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Stage</TableHead>
                        <TableHead>Engagement</TableHead>
                        <TableHead>Essay Progress</TableHead>
                        <TableHead>Last Active</TableHead>
                        <TableHead>AI Queries</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.map((student) => (
                        <TableRow key={student.id} className="hover:bg-muted/50">
                          <TableCell>
                            <input
                              type="checkbox"
                              aria-label={`Select ${student.name}`}
                              checked={selectedStudents.includes(student.id)}
                              onChange={(e) => {
                                if (e.target.checked) setSelectedStudents(Array.from(new Set([...selectedStudents, student.id])));
                                else setSelectedStudents(selectedStudents.filter(id => id !== student.id));
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="text-xs">
                                  {student.name.split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <Link href={`/dashboard/students/${student.id}`} className="font-medium hover:underline">
                                  {student.name}
                                </Link>
                                <div className="text-xs text-muted-foreground">{student.email}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{student.grade}</TableCell>
                          <TableCell>{student.country}</TableCell>
                          <TableCell><Badge>{student.stage}</Badge></TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">{student.engagement}%</span>
                              <div className="w-16 h-2 bg-muted rounded-full">
                                <div
                                  className={`h-full rounded-full ${student.engagement >= 90 ? 'bg-green-500' : student.engagement >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                  style={{ width: `${student.engagement}%` }}
                                />
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <RadialProgress progress={student.essayProgress} size={32} />
                          </TableCell>
                          <TableCell>{student.lastActive}</TableCell>
                          <TableCell>{student.aiQueries}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem asChild>
                                  <Link href={`/dashboard/students/${student.id}`}>
                                    <Eye className="mr-2 h-4 w-4" /> View Profile
                                  </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                  <Link href={`/dashboard/students/${student.id}/edit`}>
                                    <Edit className="mr-2 h-4 w-4" /> Edit
                                  </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Mail className="mr-2 h-4 w-4" /> Send Message
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Phone className="mr-2 h-4 w-4" /> Log Call
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">
                                  <Trash2 className="mr-2 h-4 w-4" /> Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Engagement Trend Tab */}
        <TabsContent value="engagement">
          <div className="max-w-5xl mx-auto space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Engagement Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={engagementData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#475569', fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#6366f1" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Communications Tab */}
        <TabsContent value="communications">
          <div className="max-w-5xl mx-auto space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Communications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
                    <DialogTrigger asChild>
                      <Button pill>
                        <MessageSquare className="mr-2 h-4 w-4" /> Compose
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Compose Message</DialogTitle>
                        <DialogDescription>Send an Email or SMS to selected students (mock).</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3">
                        <div className="flex gap-2">
                          <Button variant={composeType==='email'? 'info':'outline'} size="sm" pill onClick={()=>setComposeType('email')}>Email</Button>
                          <Button variant={composeType==='sms'? 'info':'outline'} size="sm" pill onClick={()=>setComposeType('sms')}>SMS</Button>
                        </div>
                        {composeType==='email' && (
                          <Input placeholder="Subject" value={composeSubject} onChange={(e)=>setComposeSubject(e.target.value)} />
                        )}
                        <Textarea placeholder={composeType==='email'? 'Email body' : 'SMS content'} value={composeContent} onChange={(e)=>setComposeContent(e.target.value)} className="min-h-[140px]" />
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" pill onClick={()=>setComposeOpen(false)}>Cancel</Button>
                          <Button pill loading={sending} onClick={async()=>{
                            if (!composeContent.trim()) return;
                            setSending(true);
                            try { await new Promise(r=>setTimeout(r,600)); } finally { setSending(false); setComposeOpen(false); setComposeSubject(''); setComposeContent(''); }
                          }}>{composeType==='email'? 'Send Email':'Send SMS'}</Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" pill><Calendar className="mr-2 h-4 w-4" /> Schedule Call</Button>
                  <Button variant="outline" pill><Notebook className="mr-2 h-4 w-4" /> Add Note</Button>
                </div>
                {/* Placeholder for a communication log */}
                <div className="text-sm text-muted-foreground">No communications yet.</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Local radial progress used in Student Directory tab
const RadialProgress = ({ progress, size = 32, strokeWidth = 4 }: { progress: number; size?: number; strokeWidth?: number }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;
  const color = progress >= 90 ? '#22c55e' : progress >= 70 ? '#eab308' : '#ef4444';
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle stroke="#e5e7eb" fill="transparent" strokeWidth={strokeWidth} r={radius} cx={size / 2} cy={size / 2} />
      <circle
        stroke={color}
        fill="transparent"
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        r={radius}
        cx={size / 2}
        cy={size / 2}
      />
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="10" className="rotate-90 fill-slate-700">
        {progress}
      </text>
    </svg>
  );
};
