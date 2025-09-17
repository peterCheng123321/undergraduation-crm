"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ResponsiveContainer, LineChart as RLineChart, Line, XAxis, CartesianGrid, Tooltip as RTooltip } from "recharts";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { generateRealisticAIInsights, type StudentProfile, type AIInsight } from "@/lib/ai-insights";
import {
  Users,
  UserCheck,
  MessageSquare,
  TrendingUp,
  AlertTriangle,
  Plus,
  Eye,
  Clock,
  Target,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  Loader2,
  FileText,
  Calendar,
  Mail,
  Phone,
  CheckCircle,
  XCircle,
  Info,
  ChevronRight,
  Bell,
  Settings,
  BarChart3,
  UserPlus,
  Send,
  BookOpen,
  Brain,
  Zap,
  Star,
  TrendingDown,
  PieChart,
  BarChart,
  LineChart,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Pin,
  PinOff,
  Maximize2,
  Minimize2,
  RefreshCw,
  Sparkles,
  Lightbulb,
  Target as TargetIcon,
  Award,
  Clock3,
  AlertCircle as AlertCircleIcon,
  Search,
} from "lucide-react";

// Enhanced mock data with better structure
const stats = [
  {
    title: "Active Students",
    value: "51",
    change: "+12%",
    changeType: "positive" as const,
    icon: Users,
    description: "Students engaged this week",
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    title: "In Essay Stage",
    value: "45",
    change: "8 due",
    changeType: "neutral" as const,
    icon: FileText,
    description: "Students writing essays",
    color: "bg-orange-500",
    bgColor: "bg-orange-50",
    textColor: "text-orange-600",
  },
  {
    title: "Communications",
    value: "156",
    change: "+24%",
    changeType: "positive" as const,
    icon: MessageSquare,
    description: "Sent this week",
    color: "bg-green-500",
    bgColor: "bg-green-50",
    textColor: "text-green-600",
  },
  {
    title: "Needs Attention",
    value: "12",
    change: "Urgent",
    changeType: "negative" as const,
    icon: AlertTriangle,
    description: "Students need follow-up",
    color: "bg-red-500",
    bgColor: "bg-red-50",
    textColor: "text-red-600",
  },
];

const recentActivities = [
  {
    id: 1,
    student: "Alex Johnson",
    action: "Submitted essay draft",
    time: "2 hours ago",
    type: "essay",
    avatar: "AJ",
    status: "completed",
    priority: "high",
  },
  {
    id: 2,
    student: "Maria Garcia",
    action: "Application completed",
    time: "5 hours ago",
    type: "application",
    avatar: "MG",
    status: "completed",
    priority: "medium",
  },
  {
    id: 3,
    student: "Sarah Chen",
    action: "Profile updated",
    time: "1 day ago",
    type: "profile",
    avatar: "SC",
    status: "updated",
    priority: "low",
  },
  {
    id: 4,
    student: "David Kim",
    action: "Needs essay feedback",
    time: "3 hours ago",
    type: "urgent",
    avatar: "DK",
    status: "pending",
    priority: "urgent",
  },
  {
    id: 5,
    student: "Emma Wilson",
    action: "Scheduled call",
    time: "6 hours ago",
    type: "communication",
    avatar: "EW",
    status: "scheduled",
    priority: "medium",
  },
];

const quickActions = [
  {
    title: "Add Student",
    description: "Create new student profile",
    icon: UserPlus,
    href: "/dashboard/students/new",
    variant: "default" as const,
    color: "bg-blue-500 hover:bg-blue-600",
  },
  {
    title: "Send Message",
    description: "Compose bulk email",
    icon: Send,
    href: "/dashboard/communications",
    variant: "outline" as const,
    color: "bg-green-500 hover:bg-green-600",
  },
  {
    title: "View Reports",
    description: "Analytics dashboard",
    icon: BarChart3,
    href: "/dashboard/analytics",
    variant: "outline" as const,
    color: "bg-purple-500 hover:bg-purple-600",
  },
  {
    title: "Schedule Call",
    description: "Book student meeting",
    icon: Calendar,
    href: "/dashboard/communications",
    variant: "outline" as const,
    color: "bg-orange-500 hover:bg-orange-600",
  },
];

// Pipeline stages with enhanced data
const pipelineStages = [
  { 
    stage: "Exploring", 
    count: 13, 
    percentage: 25, 
    color: "bg-blue-500",
    icon: BookOpen,
    description: "Researching universities"
  },
  { 
    stage: "Shortlisting", 
    count: 11, 
    percentage: 22, 
    color: "bg-yellow-500",
    icon: Target,
    description: "Narrowing down choices"
  },
  { 
    stage: "Applying", 
    count: 11, 
    percentage: 22, 
    color: "bg-orange-500",
    icon: FileText,
    description: "Working on applications"
  },
  { 
    stage: "Submitted", 
    count: 16, 
    percentage: 31, 
    color: "bg-green-500",
    icon: CheckCircle,
    description: "Applications submitted"
  },
];

// Upcoming reminders
const upcomingReminders = [
  {
    id: 1,
    title: "Essay deadline - Alex Johnson",
    time: "Tomorrow 2:00 PM",
    type: "deadline",
    priority: "high",
  },
  {
    id: 2,
    title: "Follow up call - Maria Garcia",
    time: "Today 4:30 PM",
    type: "call",
    priority: "medium",
  },
  {
    id: 3,
    title: "Application review - Sarah Chen",
    time: "Friday 10:00 AM",
    type: "review",
    priority: "low",
  },
];

// Mock student data for AI analysis
const mockStudents: StudentProfile[] = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    grade: "Junior",
    country: "USA",
    stage: "Applying",
    engagementScore: 85,
    lastActive: "2 hours ago",
    lastContacted: "3 days ago",
    essayProgress: 75,
    aiQueries: 12,
    documentsUploaded: 3,
    priority: "medium",
    needsAttention: false,
    gpa: "3.7",
    satScore: "1450",
    targetSchools: ["Stanford", "MIT", "UC Berkeley"],
    interests: ["Computer Science", "AI/ML", "Robotics"],
  },
  {
    id: "2",
    name: "Maria Garcia",
    email: "maria.garcia@email.com",
    grade: "Senior",
    country: "Spain",
    stage: "Submitted",
    engagementScore: 92,
    lastActive: "5 hours ago",
    lastContacted: "1 day ago",
    essayProgress: 100,
    aiQueries: 8,
    documentsUploaded: 5,
    priority: "low",
    needsAttention: false,
    gpa: "3.9",
    satScore: "1520",
    targetSchools: ["Oxford", "Cambridge", "Imperial College"],
    interests: ["Medicine", "Biology", "Research"],
  },
  {
    id: "3",
    name: "David Chen",
    email: "david.chen@email.com",
    grade: "Sophomore",
    country: "China",
    stage: "Exploring",
    engagementScore: 45,
    lastActive: "1 day ago",
    lastContacted: "8 days ago",
    essayProgress: 20,
    aiQueries: 3,
    documentsUploaded: 1,
    priority: "urgent",
    needsAttention: true,
    gpa: "3.2",
    satScore: "1280",
    targetSchools: ["UC Berkeley", "UCLA", "USC"],
    interests: ["Engineering", "Mathematics"],
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah.wilson@email.com",
    grade: "Freshman",
    country: "UK",
    stage: "Shortlisting",
    engagementScore: 88,
    lastActive: "3 hours ago",
    lastContacted: "2 days ago",
    essayProgress: 45,
    aiQueries: 6,
    documentsUploaded: 2,
    priority: "medium",
    needsAttention: false,
    gpa: "3.6",
    satScore: "1420",
    targetSchools: ["Harvard", "Yale", "Princeton"],
    interests: ["Liberal Arts", "Literature", "History"],
  },
  {
    id: "5",
    name: "Ahmed Hassan",
    email: "ahmed.hassan@email.com",
    grade: "Junior",
    country: "Egypt",
    stage: "Applying",
    engagementScore: 35,
    lastActive: "6 hours ago",
    lastContacted: "10 days ago",
    essayProgress: 15,
    aiQueries: 2,
    documentsUploaded: 1,
    priority: "urgent",
    needsAttention: true,
    gpa: "3.4",
    satScore: "1350",
    targetSchools: ["MIT", "Stanford", "Caltech"],
    interests: ["Physics", "Engineering", "Research"],
  },
];

// Smart notifications
const smartNotifications = [
  {
    id: 1,
    title: "David Kim's application deadline approaching",
    message: "Application due in 2 days. Last activity: 3 days ago.",
    type: "deadline",
    student: "David Kim",
    time: "2 days",
    action: "Send reminder",
    priority: "high",
  },
  {
    id: 2,
    title: "New lead from website",
    message: "Emma Wilson submitted inquiry about Computer Science programs.",
    type: "lead",
    student: "Emma Wilson",
    time: "1 hour ago",
    action: "Contact now",
    priority: "medium",
  },
  {
    id: 3,
    title: "Essay feedback completed",
    message: "Sarah Chen's essay has been reviewed and is ready for submission.",
    type: "completion",
    student: "Sarah Chen",
    time: "30 minutes ago",
    action: "Notify student",
    priority: "low",
  },
];

// Customizable widgets data
const availableWidgets = [
  { id: "pipeline", name: "Student Pipeline", icon: Target, pinned: true },
  { id: "activity", name: "Recent Activity", icon: Activity, pinned: true },
  { id: "insights", name: "AI Insights", icon: Brain, pinned: true },
  { id: "reminders", name: "Upcoming Reminders", icon: Bell, pinned: true },
  { id: "analytics", name: "Quick Analytics", icon: BarChart, pinned: false },
  { id: "communications", name: "Recent Communications", icon: MessageSquare, pinned: false },
  { id: "goals", name: "Goal Tracking", icon: TargetIcon, pinned: false },
  { id: "performance", name: "Performance Metrics", icon: Award, pinned: false },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedWidgets, setExpandedWidgets] = useState<Set<string>>(new Set());
  const [pinnedWidgets, setPinnedWidgets] = useState<Set<string>>(new Set(["pipeline", "activity", "insights", "reminders"]));
  const [showCustomize, setShowCustomize] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [aiInsightsExpanded, setAiInsightsExpanded] = useState(false);
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
  const [aiRecommendations, setAiRecommendations] = useState<any[]>([]);
  const [segmentOpen, setSegmentOpen] = useState(false);
  const [segmentInsightId, setSegmentInsightId] = useState<string | null>(null);
  const [segmentStudents, setSegmentStudents] = useState<StudentProfile[]>([]);
  const [segmentType, setSegmentType] = useState<'email'|'sms'>("email");
  const [segmentSubject, setSegmentSubject] = useState("");
  const [segmentContent, setSegmentContent] = useState("");
  const [segmentSending, setSegmentSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const groupedInsights = aiInsights.reduce((acc, insight) => {
    const category = insight.category || 'general';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(insight);
    return acc;
  }, {} as Record<string, AIInsight[]>);

  const [activeInsightCategory, setActiveInsightCategory] = useState(Object.keys(groupedInsights)[0] || 'all');

  useEffect(() => {
    if (Object.keys(groupedInsights).length > 0) {
      setActiveInsightCategory(Object.keys(groupedInsights)[0]);
    }
  }, [aiInsights]);

  // Widget management functions
  const toggleWidgetExpansion = (widgetId: string) => {
    setExpandedWidgets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(widgetId)) {
        newSet.delete(widgetId);
      } else {
        newSet.add(widgetId);
      }
      return newSet;
    });
  };

  // Generate compact weekly engagement data for dashboard graph
  const computeWeeklyEngagement = () => {
    const avg = Math.round(mockStudents.reduce((acc, s) => acc + s.engagementScore, 0) / mockStudents.length);
    return [
      { name: 'Mon', value: Math.max(40, avg - 15) },
      { name: 'Tue', value: Math.max(40, avg - 8) },
      { name: 'Wed', value: Math.max(40, avg - 12) },
      { name: 'Thu', value: Math.max(40, avg - 5) },
      { name: 'Fri', value: avg },
      { name: 'Sat', value: Math.max(40, avg - 3) },
      { name: 'Sun', value: Math.max(40, avg - 7) },
    ];
  };
  const weeklyEngagement = computeWeeklyEngagement();

  // Compute cohort for an insight (approximate based on rules used by the engine)
  const computeInsightCohort = (insight: AIInsight): StudentProfile[] => {
    const title = insight.title.toLowerCase();
    if (title.includes('engagement drop')) {
      return mockStudents.filter(s => s.engagementScore < 70);
    }
    if (title.includes('at-risk')) {
      return mockStudents.filter(s => s.needsAttention || s.lastContacted.includes('8 days') || s.lastContacted.includes('10 days') || s.essayProgress < 30);
    }
    if (title.includes('bottleneck')) {
      return mockStudents.filter(s => s.essayProgress > 20 && s.essayProgress < 60);
    }
    if (title.includes('completion momentum')) {
      return mockStudents.filter(s => s.essayProgress >= 80);
    }
    if (title.includes('communication')) {
      return mockStudents.filter(s => s.lastContacted.includes('5 days') || s.lastContacted.includes('6 days') || s.lastContacted.includes('7 days'));
    }
    if (title.includes('high performer')) {
      return mockStudents.filter(s => s.engagementScore >= 90);
    }
    if (title.includes('high-achiever')) {
      return mockStudents.filter(s => (s.gpa && parseFloat(s.gpa) >= 3.5) && (s.satScore && parseInt(s.satScore) >= 1400));
    }
    // Fallback: by category
    switch (insight.category) {
      case 'engagement':
        return mockStudents.filter(s => s.engagementScore < 70 || s.engagementScore >= 90);
      case 'application':
        return mockStudents.filter(s => s.essayProgress < 60 || s.essayProgress >= 80);
      case 'communication':
        return mockStudents.filter(s => s.lastContacted.includes('5 days') || s.lastContacted.includes('6 days') || s.lastContacted.includes('7 days'));
      case 'academic':
        return mockStudents.filter(s => (s.gpa && parseFloat(s.gpa) >= 3.5));
      default:
        return mockStudents;
    }
  };

  const openSegment = (insight: AIInsight) => {
    const cohort = computeInsightCohort(insight);
    setSegmentInsightId(insight.id);
    setSegmentStudents(cohort);
    setSegmentType('email');
    setSegmentSubject('');
    setSegmentContent('');
    setSegmentOpen(true);
  };

  const sendSegment = async () => {
    if (segmentStudents.length === 0 || !segmentContent.trim()) return;
    setSegmentSending(true);
    try {
      await Promise.all(
        segmentStudents.map(async (s) => {
          await fetch(`/api/students/${s.id}/communications`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: segmentType,
              direction: 'outbound',
              subject: segmentType === 'email' ? (segmentSubject || 'AI Insight Outreach') : (segmentSubject || 'AI SMS'),
              content: segmentContent,
              status: segmentType === 'email' || segmentType === 'sms' ? 'sent' : 'completed',
            }),
          });
        })
      );
      setSegmentOpen(false);
    } finally {
      setSegmentSending(false);
    }
  };

  const getBadgeVariant = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "destructive" as const;
      case "high":
        return "warning" as const;
      case "medium":
        return "info" as const;
      case "low":
        return "secondary" as const;
      default:
        return "neutral" as const;
    }
  };

  const toggleWidgetPin = (widgetId: string) => {
    setPinnedWidgets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(widgetId)) {
        newSet.delete(widgetId);
      } else {
        newSet.add(widgetId);
      }
      return newSet;
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "text-red-600 bg-red-50 border-red-200";
      case "high": return "text-orange-600 bg-orange-50 border-orange-200";
      case "medium": return "text-blue-600 bg-blue-50 border-blue-200";
      case "low": return "text-green-600 bg-green-50 border-green-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "urgent": return AlertCircleIcon;
      case "high": return AlertTriangle;
      case "medium": return Clock3;
      case "low": return CheckCircle;
      default: return Info;
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'alert': return AlertCircleIcon;
      case 'trend': return TrendingUp;
      case 'recommendation': return Lightbulb;
      case 'prediction': return Target;
      case 'optimization': return Zap;
      default: return Brain;
    }
  };

  const getInsightGradient = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'from-red-500 to-red-600';
      case 'high': return 'from-orange-500 to-orange-600';
      case 'medium': return 'from-blue-500 to-blue-600';
      case 'low': return 'from-green-500 to-green-600';
      default: return 'from-slate-500 to-slate-600';
    }
  };

  useEffect(() => {
    // Simulate API call and generate AI insights
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Generate realistic AI insights
        const aiEngine = generateRealisticAIInsights(mockStudents);
        setAiInsights(aiEngine.insights);
        setAiRecommendations(aiEngine.recommendations);
        
        setLoading(false);
      } catch (err) {
        setError("Failed to load dashboard data. Please try again.");
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) {
  return (
      <div className="space-y-8" role="main" aria-label="Dashboard">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-8" role="main" aria-label="Dashboard">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center space-y-4">
            <AlertCircle className="h-8 w-8 mx-auto text-destructive" />
            <h2 className="text-lg font-semibold">Error Loading Dashboard</h2>
            <p className="text-muted-foreground">{error}</p>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
              </div>
              </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100" role="main" aria-label="Dashboard">
      {/* Simplified Header */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Welcome back!
              </h1>
              <p className="text-sm sm:text-base text-slate-500 mt-1">
                Here's your snapshot. You have <span className="font-semibold text-purple-600">{aiInsights.length} new insights</span> to explore.
              </p>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative w-full md:w-64">
                <Input
                  type="search"
                  placeholder="Search students..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
              </div>
              <Button asChild className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg hover:shadow-xl transition-shadow">
                <Link href="/dashboard/students/new">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add Student
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
        {/* Simplified Quick Actions */}
        <section aria-labelledby="quick-actions-heading">
          <h2 id="quick-actions-heading" className="text-lg sm:text-xl font-semibold text-slate-900 mb-3 sm:mb-4">
            Quick Actions
          </h2>
          <div className="mb-2">
            <Button size="sm" variant="outline" pill onClick={()=>setShowQuickActions(!showQuickActions)}>
              {showQuickActions ? 'Hide Actions' : 'Show Actions'}
            </Button>
          </div>
          {showQuickActions && (
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              const localVariant = (() => {
                switch (action.title) {
                  case "Add Student":
                    return "info" as const;
                  case "Send Message":
                    return "success" as const;
                  case "View Reports":
                    return "info" as const;
                  case "Schedule Call":
                    return "warning" as const;
                  default:
                    return action.variant;
                }
              })();
              return (
                <Button
                  key={index}
                  variant={localVariant}
                  pill
                  elevated
                  size="lg"
                  className={`h-12 sm:h-16 flex-col gap-1 sm:gap-2 hover:scale-105 transition-transform text-xs sm:text-sm`}
                  asChild
                >
                  <Link href={action.href} aria-label={`${action.title}: ${action.description}`}>
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    <span className="font-medium truncate">{action.title}</span>
                  </Link>
                </Button>
              );
            })}
          </div>
          )}
        </section>

        {/* AI Insights - Redesigned */}
        <section aria-labelledby="ai-insights-heading">
          <div className="flex items-center justify-between mb-4">
            <h2 id="ai-insights-heading" className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-purple-600" />
              AI-Powered Insights
            </h2>
          </div>
          <div>
            <div className="border-b border-slate-200 mb-4">
              <div className="flex gap-2 -mb-px">
                {Object.keys(groupedInsights).map(category => (
                  <button
                    key={category}
                    onClick={() => setActiveInsightCategory(category)}
                    className={`px-4 py-2 text-sm font-medium capitalize border-b-2 transition-all duration-200 ${activeInsightCategory === category ? 'border-purple-600 text-purple-600' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'}`}>
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-4 -mb-4 no-scrollbar">
              {(groupedInsights[activeInsightCategory] || []).map((insight, index) => {
                const Icon = getInsightIcon(insight.type);
                return (
                  <Tooltip key={insight.id}>
                    <TooltipTrigger asChild>
                      <div
                        className="w-80 flex-shrink-0 animate-slide-in-from-left"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className={`h-full flex flex-col relative rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 text-white overflow-hidden bg-gradient-to-br ${getInsightGradient(insight.priority)}`}>
                          <div className="p-5 flex-grow flex flex-col">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className="bg-white/20 p-2 rounded-lg">
                                  <Icon className="h-5 w-5" />
                                </div>
                                <h3 className="font-bold text-base tracking-tight line-clamp-2">{insight.title}</h3>
                              </div>
                              <Badge variant="secondary" className="bg-white/20 text-white text-xs capitalize border-0">
                                {insight.priority}
                              </Badge>
                            </div>
                            <div className="flex-grow"></div>
                            <div className="pt-4 border-t border-white/20">
                              <Button
                                variant="secondary"
                                size="sm"
                                pill
                                className="w-full bg-white/90 text-slate-800 hover:bg-white shadow-md h-10 flex items-center justify-center"
                                onClick={() => openSegment(insight)}
                              >
                                <Zap className="mr-2 h-4 w-4" />
                                <span className="truncate">{insight.action}</span>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-sm p-4 bg-slate-800 text-white border-slate-700">
                      <h4 className="font-bold mb-2">Full Details</h4>
                      <p className="text-sm mb-3">{insight.description}</p>
                      <h5 className="font-semibold text-xs mb-1">Key Data Points:</h5>
                      <ul className="list-disc list-inside text-xs space-y-1 mb-3">
                        {insight.dataPoints?.map((point, index) => <li key={index}>{point}</li>)}
                      </ul>
                      <h5 className="font-semibold text-xs mb-1">Affected Students:</h5>
                      <div className="flex flex-wrap gap-2">
                        {computeInsightCohort(insight).slice(0, 5).map(student => (
                          <Badge key={student.id} variant="outline" className="text-xs bg-slate-700 border-slate-600 text-slate-300">
                            {student.name}
                          </Badge>
                        ))}
                        {computeInsightCohort(insight).length > 5 && (
                          <Badge variant="outline" className="text-xs bg-slate-700 border-slate-600 text-slate-300">
                            + {computeInsightCohort(insight).length - 5} more
                          </Badge>
                        )}
                      </div>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </div>
        </section>

        {/* Segment Dialog */}
        <Dialog open={segmentOpen} onOpenChange={setSegmentOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Insight Segment</DialogTitle>
              <DialogDescription>
                {segmentStudents.length} students match this insight. Send a quick Email or SMS (local mock).
              </DialogDescription>
            </DialogHeader>
            <div className="grid lg:grid-cols-2 gap-4">
              <div className="space-y-2 max-h-[260px] overflow-auto border rounded-md p-2">
                {segmentStudents.map(s => (
                  <div key={s.id} className="flex items-center justify-between text-sm py-1">
                    <div>
                      <div className="font-medium">{s.name}</div>
                      <div className="text-muted-foreground text-xs">{s.email}</div>
                    </div>
                    <Badge variant="outline" className="text-xs">{s.stage}</Badge>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Button variant={segmentType==='email'? 'info':'outline'} size="sm" pill onClick={()=>setSegmentType('email')}>Email</Button>
                  <Button variant={segmentType==='sms'? 'info':'outline'} size="sm" pill onClick={()=>setSegmentType('sms')}>SMS</Button>
                </div>
                {segmentType==='email' && (
                  <Input placeholder="Subject" value={segmentSubject} onChange={(e)=>setSegmentSubject(e.target.value)} />
                )}
                <Textarea placeholder={segmentType==='email'? 'Email body':'SMS content'} value={segmentContent} onChange={(e)=>setSegmentContent(e.target.value)} className="min-h-[140px]" />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" pill onClick={()=>setSegmentOpen(false)}>Cancel</Button>
                  <Button pill loading={segmentSending} onClick={sendSegment}>{segmentType==='email'? 'Send Email':'Send SMS'}</Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>


        {/* Enhanced Stats Cards with Visual Hierarchy */}
        <section aria-labelledby="stats-heading">
          <div className="flex items-center justify-between mb-6">
            <h2 id="stats-heading" className="text-2xl font-bold text-slate-900">
              Key Statistics
            </h2>
            <Badge variant="outline" className="text-sm">
              <TrendingUp className="mr-1 h-3 w-3" />
              Live Data
            </Badge>
                        </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-105">
                  <CardHeader className={`${stat.bgColor} rounded-t-lg`}>
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-full ${stat.color}`}>
                        <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-slate-900" aria-label={`${stat.title}: ${stat.value}`}>
                          {stat.value}
                        </div>
                        <div className="flex items-center gap-1" aria-label={`Change: ${stat.change}`}>
                          {stat.changeType === "positive" ? (
                            <ArrowUpRight className="h-4 w-4 text-green-500" aria-hidden="true" />
                          ) : stat.changeType === "negative" ? (
                            <ArrowDownRight className="h-4 w-4 text-red-500" aria-hidden="true" />
                          ) : (
                            <Clock className="h-4 w-4 text-blue-500" aria-hidden="true" />
                          )}
                          <span
                            className={`text-sm font-medium ${
                              stat.changeType === "positive"
                                ? "text-green-600"
                                : stat.changeType === "negative"
                                ? "text-red-600"
                                : "text-blue-600"
                            }`}
                          >
                            {stat.change}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-slate-900 mb-2">{stat.title}</h3>
                    <p className="text-sm text-slate-600">{stat.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Customizable Widgets Section */}
        {showCustomize && (
          <section className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Customize Dashboard</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {availableWidgets.map((widget) => {
                const Icon = widget.icon;
                const isPinned = pinnedWidgets.has(widget.id);
                return (
                  <div
                    key={widget.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                      isPinned 
                        ? "border-blue-200 bg-blue-50" 
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                    onClick={() => toggleWidgetPin(widget.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${isPinned ? "text-blue-600" : "text-slate-500"}`} />
                      <span className={`text-sm font-medium ${isPinned ? "text-blue-900" : "text-slate-700"}`}>
                        {widget.name}
                      </span>
                      {isPinned ? (
                        <Pin className="h-4 w-4 text-blue-600 ml-auto" />
                      ) : (
                        <PinOff className="h-4 w-4 text-slate-400 ml-auto" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Main Content Grid with Better Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
          {/* LEFT: Analytics Graph (top) + Recent Activity (bottom) */}
          <div className="lg:col-span-1 space-y-6">
            {/* Analytics Graph */}
            <Card className="shadow-lg border-0">
              <CardHeader className="rounded-t-lg p-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <LineChart className="h-5 w-5 text-blue-600" />
                  Weekly Engagement Trend
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RLineChart data={weeklyEngagement}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <RTooltip />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    </RLineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg p-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <Activity className="h-6 w-6 text-green-600" aria-hidden="true" />
                    Recent Activity
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="iconSm"
                          pill
                          elevated
                          aria-label={expandedWidgets.has("activity") ? "Collapse Recent Activity" : "Expand Recent Activity"}
                          onClick={() => toggleWidgetExpansion("activity")}
                        >
                          {expandedWidgets.has("activity") ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{expandedWidgets.has("activity") ? "Collapse" : "Expand"}</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="iconSm" pill elevated aria-label="Filter Activity">
                          <Filter className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Filter</TooltipContent>
                    </Tooltip>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-3 max-h-[420px] lg:max-h-[440px] overflow-y-auto">
                <div role="log" aria-label="Recent student activities" aria-live="polite">
                  {recentActivities.map((activity) => (
                    <article key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback 
                          className={`${
                            activity.priority === "urgent" ? "bg-red-100 text-red-600" :
                            activity.priority === "high" ? "bg-orange-100 text-orange-600" :
                            activity.priority === "medium" ? "bg-blue-100 text-blue-600" :
                            "bg-slate-100 text-slate-600"
                          }`}
                          aria-label={`${activity.student} avatar`}
                        >
                          {activity.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-slate-900">{activity.student}</p>
                          {activity.priority === "urgent" && (
                            <Badge variant="destructive" className="text-xs">
                              Urgent
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-600">{activity.action}</p>
                        <p className="text-xs text-slate-500">{activity.time}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT: Pipeline (top) + Upcoming Reminders (bottom) */}
          <div className="space-y-6">
            {/* Student Pipeline */}
            <Card className="shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <Target className="h-6 w-6 text-blue-600" aria-hidden="true" />
                      Student Pipeline
                    </CardTitle>
                    <p className="text-slate-600">
                      Track student progress through application stages
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="iconSm"
                          pill
                          elevated
                          aria-label={expandedWidgets.has("pipeline") ? "Collapse Pipeline" : "Expand Pipeline"}
                          onClick={() => toggleWidgetExpansion("pipeline")}
                        >
                          {expandedWidgets.has("pipeline") ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{expandedWidgets.has("pipeline") ? "Collapse" : "Expand"}</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="iconSm" pill elevated aria-label="Refresh Pipeline">
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Refresh</TooltipContent>
                    </Tooltip>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-4 max-h-[420px] lg:max-h-[440px] overflow-y-auto">
                {pipelineStages.map((stage, index) => {
                  const StageIcon = stage.icon;
                  const isExpanded = expandedWidgets.has("pipeline");
                  return (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${stage.color}`}>
                            <StageIcon className="h-5 w-5 text-white" aria-hidden="true" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-slate-900">{stage.stage}</h4>
                            <p className="text-sm text-slate-600">{stage.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-slate-900">{stage.count}</div>
                          <div className="text-sm text-slate-600">students</div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Progress</span>
                          <span className="font-medium">{stage.percentage}%</span>
                        </div>
                        <Progress value={stage.percentage} className="h-3" />
                        {isExpanded && (
                          <div className="mt-3 p-3 bg-slate-50 rounded-lg">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-slate-600">Avg. Time in Stage:</span>
                                <span className="font-medium ml-2">12 days</span>
                              </div>
                              <div>
                                <span className="text-slate-600">Conversion Rate:</span>
                                <span className="font-medium ml-2">78%</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Upcoming Reminders */}
            <Card className="shadow-lg border-0">
              <CardHeader className="rounded-t-lg p-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <Bell className="h-5 w-5 text-orange-600" aria-hidden="true" />
                  Upcoming Reminders
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3 max-h-[280px] overflow-y-auto">
                {upcomingReminders.map((reminder) => (
                  <div key={reminder.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className={`p-2 rounded-full ${
                      reminder.priority === "high" ? "bg-red-100" :
                      reminder.priority === "medium" ? "bg-orange-100" :
                      "bg-blue-100"
                    }`}>
                      <Calendar className={`h-4 w-4 ${
                        reminder.priority === "high" ? "text-red-600" :
                        reminder.priority === "medium" ? "text-orange-600" :
                        "text-blue-600"
                      }`} aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{reminder.title}</p>
                      <p className="text-sm text-slate-600">{reminder.time}</p>
                    </div>
                    <Badge
                      variant={
                        reminder.priority === "high" ? "destructive" :
                        reminder.priority === "medium" ? "secondary" :
                        "outline"
                      }
                      className="text-xs"
                    >
                      {reminder.priority}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}