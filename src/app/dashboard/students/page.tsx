"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Mail,
  Phone,
  Eye,
  Edit,
  Trash2,
  Users,
  MapPin,
  Clock,
  AlertTriangle,
  Target,
  MessageSquare,
  Calendar,
  BookOpen,
  TrendingUp,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

// Enhanced mock student data with more details
const students = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    grade: "Junior",
    country: "USA",
    stage: "Applying",
    engagementScore: 85,
    lastActive: "2 hours ago",
    avatar: "AJ",
    needsAttention: false,
    lastContacted: "3 days ago",
    essayProgress: 75,
    aiQueries: 12,
    documentsUploaded: 3,
    priority: "medium",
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
    avatar: "MG",
    needsAttention: false,
    lastContacted: "1 day ago",
    essayProgress: 100,
    aiQueries: 8,
    documentsUploaded: 5,
    priority: "low",
  },
  {
    id: "3",
    name: "David Chen",
    email: "david.chen@email.com",
    grade: "Sophomore",
    country: "China",
    stage: "Exploring",
    engagementScore: 78,
    lastActive: "1 day ago",
    avatar: "DC",
    needsAttention: true,
    lastContacted: "8 days ago",
    essayProgress: 20,
    aiQueries: 3,
    documentsUploaded: 1,
    priority: "high",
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
    avatar: "SW",
    needsAttention: false,
    lastContacted: "2 days ago",
    essayProgress: 45,
    aiQueries: 6,
    documentsUploaded: 2,
    priority: "medium",
  },
  {
    id: "5",
    name: "Ahmed Hassan",
    email: "ahmed.hassan@email.com",
    grade: "Junior",
    country: "Egypt",
    stage: "Applying",
    engagementScore: 76,
    lastActive: "6 hours ago",
    avatar: "AH",
    needsAttention: true,
    lastContacted: "10 days ago",
    essayProgress: 60,
    aiQueries: 4,
    documentsUploaded: 2,
    priority: "urgent",
  },
  {
    id: "6",
    name: "Emma Thompson",
    email: "emma.thompson@email.com",
    grade: "Senior",
    country: "Canada",
    stage: "Exploring",
    engagementScore: 95,
    lastActive: "1 hour ago",
    avatar: "ET",
    needsAttention: false,
    lastContacted: "1 day ago",
    essayProgress: 30,
    aiQueries: 15,
    documentsUploaded: 4,
    priority: "low",
  },
  {
    id: "7",
    name: "James Rodriguez",
    email: "james.rodriguez@email.com",
    grade: "Junior",
    country: "Mexico",
    stage: "Shortlisting",
    engagementScore: 82,
    lastActive: "4 hours ago",
    avatar: "JR",
    needsAttention: false,
    lastContacted: "5 days ago",
    essayProgress: 55,
    aiQueries: 9,
    documentsUploaded: 3,
    priority: "medium",
  },
];

const RadialProgress = ({ progress, size = 40, strokeWidth = 4 }: { progress: number; size?: number; strokeWidth?: number }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const getProgressColor = () => {
    if (progress >= 90) return 'stroke-green-500';
    if (progress >= 70) return 'stroke-yellow-500';
    return 'stroke-red-500';
  };

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          stroke="#e5e7eb"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={`transition-all duration-300 ${getProgressColor()}`}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <span className="absolute text-xs font-medium text-foreground">{progress}</span>
    </div>
  );
};

const stageColors = {
  Exploring: "bg-blue-100 text-blue-800",
  Shortlisting: "bg-yellow-100 text-yellow-800",
  Applying: "bg-orange-100 text-orange-800",
  Submitted: "bg-green-100 text-green-800",
};

// Quick filter options
const quickFilters = [
  { id: "not-contacted-7", label: "Not contacted in 7+ days", icon: Clock, count: 2 },
  { id: "needs-attention", label: "Needs attention", icon: AlertTriangle, count: 2 },
  { id: "high-engagement", label: "High engagement (90%+)", icon: TrendingUp, count: 1 },
  { id: "essay-help", label: "Needs essay help", icon: BookOpen, count: 3 },
  { id: "urgent", label: "Urgent priority", icon: AlertTriangle, count: 1 },
  { id: "ai-active", label: "Active AI users", icon: Target, count: 4 },
  { id: "high-intent", label: "High intent", icon: Target, count: 2 },
];

export default function StudentsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(searchParams?.get("q") || "");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [activeQuickFilter, setActiveQuickFilter] = useState<string | null>(null);
  // Placeholder for future row selection feature
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkType, setBulkType] = useState<"email" | "sms">("email");
  const [bulkSubject, setBulkSubject] = useState("");
  const [bulkContent, setBulkContent] = useState("");
  const [sendingBulk, setSendingBulk] = useState(false);

  const filteredStudents = students.filter((student) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q.length === 0 ||
      student.name.toLowerCase().includes(q) ||
      student.email.toLowerCase().includes(q) ||
      student.country.toLowerCase().includes(q);

    const matchesGrade = gradeFilter === "all" || student.grade === gradeFilter;
    const matchesStage = stageFilter === "all" || student.stage === stageFilter;
    const matchesCountry = countryFilter === "all" || student.country === countryFilter;

    // Quick filter logic
    let matchesQuickFilter = true;
    if (activeQuickFilter) {
      switch (activeQuickFilter) {
        case "not-contacted-7":
          matchesQuickFilter = student.lastContacted.includes("8 days ago") || 
                              student.lastContacted.includes("10 days ago");
          break;
        case "needs-attention":
          matchesQuickFilter = student.needsAttention;
          break;
        case "high-engagement":
          matchesQuickFilter = student.engagementScore >= 90;
          break;
        case "essay-help":
          matchesQuickFilter = student.essayProgress < 50;
          break;
        case "urgent":
          matchesQuickFilter = student.priority === "urgent";
          break;
        case "ai-active":
          matchesQuickFilter = student.aiQueries >= 5;
          break;
        case "high-intent":
          // Define high intent as in Applying or Submitted stage or high AI queries
          matchesQuickFilter = ["Applying", "Submitted"].includes(student.stage) || student.aiQueries >= 10;
          break;
      }
    }

    return matchesSearch && matchesGrade && matchesStage && matchesCountry && matchesQuickFilter;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setGradeFilter("all");
    setStageFilter("all");
    setCountryFilter("all");
    setActiveQuickFilter(null);
  };

  const toggleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedStudents(filteredStudents.map(s => s.id));
    } else {
      setSelectedStudents([]);
    }
  };

  const toggleOne = (id: string, checked: boolean) => {
    setSelectedStudents(prev => checked ? Array.from(new Set([...prev, id])) : prev.filter(x => x !== id));
  };

  const sendBulk = async () => {
    if (selectedStudents.length === 0 || !bulkContent.trim()) return;
    setSendingBulk(true);
    try {
      await Promise.all(selectedStudents.map(async (id) => {
        await fetch(`/api/students/${id}/communications`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: bulkType,
            direction: "outbound",
            subject: bulkType === "email" ? (bulkSubject || "Bulk Message") : (bulkSubject || "SMS"),
            content: bulkContent,
            status: bulkType === "email" || bulkType === "sms" ? "sent" : "completed",
          }),
        });
      }));
      setBulkOpen(false);
      setBulkContent("");
      setBulkSubject("");
      setSelectedStudents([]);
    } finally {
      setSendingBulk(false);
    }
  };

    const inEssayStageCount = students.filter(s => s.stage === "Applying").length;
  const activeStudentsCount = students.filter(s => s.engagementScore > 70).length;

  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;

  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * studentsPerPage;
    return filteredStudents.slice(startIndex, startIndex + studentsPerPage);
  }, [filteredStudents, currentPage]);

  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  const Pagination = () => (
    <div className="flex items-center justify-between py-3">
      <div className="text-sm text-muted-foreground">
        Page {currentPage} of {totalPages}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>
          <ChevronsLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium">{currentPage}</span>
        <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}>
          <ChevronsRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Student Directory</h1>
              <p className="text-muted-foreground mt-1">
                Manage and track all student profiles and progress.
              </p>
            </div>
            <Button asChild className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg hover:shadow-xl transition-shadow">
              <Link href="/dashboard/students/new">
                <Plus className="mr-2 h-4 w-4" />
                Add Student
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email, or country..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="flex gap-2">
                <Select value={gradeFilter} onValueChange={setGradeFilter}>
                  <SelectTrigger className="w-full md:w-40">
                    <SelectValue placeholder="Grade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Grades</SelectItem>
                    <SelectItem value="Freshman">Freshman</SelectItem>
                    <SelectItem value="Sophomore">Sophomore</SelectItem>
                    <SelectItem value="Junior">Junior</SelectItem>
                    <SelectItem value="Senior">Senior</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={stageFilter} onValueChange={setStageFilter}>
                  <SelectTrigger className="w-full md:w-40">
                    <SelectValue placeholder="Stage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Stages</SelectItem>
                    <SelectItem value="Exploring">Exploring</SelectItem>
                    <SelectItem value="Shortlisting">Shortlisting</SelectItem>
                    <SelectItem value="Applying">Applying</SelectItem>
                    <SelectItem value="Submitted">Submitted</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="border-b">
              <div className="flex gap-2 -mb-px overflow-x-auto no-scrollbar">
                {quickFilters.map((filter) => {
                  const Icon = filter.icon;
                  const isActive = activeQuickFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      onClick={() => setActiveQuickFilter(isActive ? null : filter.id)}
                      className={`flex items-center gap-2 px-3 py-2 text-sm font-medium border-b-2 ${isActive ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
                      <Icon className="h-4 w-4" />
                      {filter.label}
                      <Badge variant={isActive ? "default" : "secondary"} className="ml-1 h-5">{filter.count}</Badge>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sticky bulk toolbar when selection exists */}
      {selectedStudents.length > 0 && (
        <div className="sticky top-0 z-20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75 border rounded-md px-4 py-3 flex items-center justify-between">
          <div className="text-sm">
            <strong>{selectedStudents.length}</strong> selected
          </div>
          <div className="flex items-center gap-2">
            <Dialog open={bulkOpen} onOpenChange={setBulkOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" pill elevated>
                  <MessageSquare className="mr-2 h-4 w-4" /> Bulk Message
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>Send Bulk Message</DialogTitle>
                  <DialogDescription>Send an Email or SMS to the selected students (local mock).</DialogDescription>
                </DialogHeader>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Button variant={bulkType === "email" ? "info" : "outline"} onClick={() => setBulkType("email")} size="sm" pill>Email</Button>
                    <Button variant={bulkType === "sms" ? "info" : "outline"} onClick={() => setBulkType("sms")} size="sm" pill>SMS</Button>
                  </div>
                  {bulkType === "email" && (
                    <Input
                      placeholder="Subject"
                      value={bulkSubject}
                      onChange={(e) => setBulkSubject(e.target.value)}
                    />
                  )}
                  <Textarea
                    placeholder={bulkType === "email" ? "Email body" : "SMS content"}
                    value={bulkContent}
                    onChange={(e) => setBulkContent(e.target.value)}
                    className="min-h-[120px]"
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setBulkOpen(false)} pill>Cancel</Button>
                    <Button onClick={sendBulk} loading={sendingBulk} pill>
                      {bulkType === "email" ? "Send Email" : "Send SMS"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="ghost" size="sm" onClick={() => setSelectedStudents([])} pill>Clear Selection</Button>
          </div>
        </div>
      )}

      {/* Students Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Student Directory</CardTitle>
              <p className="text-sm text-muted-foreground">
                {filteredStudents.length} of {students.length} students
                {activeQuickFilter && (
                  <span className="ml-2 text-blue-600">
                    • Filtered by: {quickFilters.find(f => f.id === activeQuickFilter)?.label}
                  </span>
                )}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                pill
                elevated
                onClick={() => {
                  // Export filtered students data
                  const data = {
                    students: filteredStudents,
                    filters: {
                      searchQuery,
                      gradeFilter,
                      stageFilter,
                      countryFilter,
                      activeQuickFilter
                    },
                    exportedAt: new Date().toISOString()
                  };
                  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `students-export-${new Date().toISOString().split('T')[0]}.json`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
              >
                <Calendar className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                pill
                elevated
                onClick={() => {
                  if (selectedStudents.length === 0) {
                    alert("Please select students to send a bulk message.");
                    return;
                  }
                  setBulkOpen(true);
                }}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Bulk Message
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40px]">
                    <input
                      type="checkbox"
                      aria-label="Select all"
                      checked={selectedStudents.length > 0 && selectedStudents.length === filteredStudents.length}
                      onChange={(e) => toggleSelectAll(e.target.checked)}
                    />
                  </TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Application Status</TableHead>
                  <TableHead>Priority</TableHead>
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
                        onChange={(e) => toggleOne(student.id, e.target.checked)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {student.avatar}
                            </AvatarFallback>
                          </Avatar>
                          {student.needsAttention && (
                            <div className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-white" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <Link href={`/dashboard/students/${student.id}`} className="font-medium hover:underline">
                              {student.name}
                            </Link>
                            {student.priority === "urgent" && (
                              <Badge variant="destructive" className="text-xs">Urgent</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{student.email}</TableCell>
                    <TableCell>{student.country}</TableCell>
                    <TableCell>
                      <Badge className={stageColors[student.stage as keyof typeof stageColors]}>
                        {student.stage}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          student.priority === "urgent" ? "destructive" :
                          student.priority === "high" ? "secondary" :
                          "outline"
                        }
                        className={
                          student.priority === "urgent" ? "bg-red-100 text-red-800" :
                          student.priority === "high" ? "bg-orange-100 text-orange-800" :
                          "bg-blue-100 text-blue-800"
                        }
                      >
                        {student.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          {student.engagementScore}%
                        </span>
                        <div className="w-16 h-2 bg-muted rounded-full">
                          <div
                            className={`h-full rounded-full ${
                              student.engagementScore >= 90
                                ? "bg-green-500"
                                : student.engagementScore >= 70
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                            style={{ width: `${student.engagementScore}%` }}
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
                              <Eye className="mr-2 h-4 w-4" />
                              View Profile
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/students/${student.id}/edit`}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/communications?student=${student.id}`}>
                              <Mail className="mr-2 h-4 w-4" />
                              Send Message
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Phone className="mr-2 h-4 w-4" />
                            Log Call
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Calendar className="mr-2 h-4 w-4" />
                            Schedule Meeting
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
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
  );
}

