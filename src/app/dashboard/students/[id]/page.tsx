"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  MessageSquare,
  Edit,
  Save,
  X,
  Plus,
  Target,
  BookOpen,
  Brain,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  FileText,
  User,
  MapPin,
  Globe,
  GraduationCap,
  Award,
  Activity,
  Send,
  Bell,
  Star,
  RefreshCw,
} from "lucide-react";
import { generateRealisticAIInsights, type StudentProfile } from "@/lib/ai-insights";

// Mock detailed student data
const getStudentData = (id: string) => {
  const students = {
    "1": {
      id: "1",
      name: "Alex Johnson",
      email: "alex.johnson@email.com",
      phone: "+1 (555) 123-4567",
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
      gpa: "3.7",
      satScore: "1450",
      targetSchools: ["Stanford", "MIT", "UC Berkeley"],
      interests: ["Computer Science", "AI/ML", "Robotics"],
      timeline: [
        {
          id: 1,
          type: "login",
          title: "Logged into platform",
          description: "Spent 45 minutes exploring university options",
          time: "2 hours ago",
          icon: Activity,
        },
        {
          id: 2,
          type: "ai_query",
          title: "AI Query: Essay help",
          description: "Asked for help with personal statement structure",
          time: "1 day ago",
          icon: Brain,
        },
        {
          id: 3,
          type: "document",
          title: "Document uploaded",
          description: "Uploaded transcript and recommendation letter",
          time: "2 days ago",
          icon: FileText,
        },
        {
          id: 4,
          type: "communication",
          title: "Email sent",
          description: "Follow-up on essay feedback request",
          time: "3 days ago",
          icon: Mail,
        },
        {
          id: 5,
          type: "milestone",
          title: "Application milestone",
          description: "Completed 75% of Stanford application",
          time: "1 week ago",
          icon: CheckCircle,
        },
      ],
      communications: [
        {
          id: 1,
          type: "email",
          direction: "outbound",
          subject: "Essay feedback request",
          content: "Hi Alex, I've reviewed your personal statement draft. Here are my suggestions...",
          time: "3 days ago",
          status: "sent",
        },
        {
          id: 2,
          type: "call",
          direction: "inbound",
          subject: "Phone consultation",
          content: "Discussed university selection and application strategy",
          time: "1 week ago",
          status: "completed",
        },
        {
          id: 3,
          type: "meeting",
          direction: "scheduled",
          subject: "Essay review session",
          content: "Scheduled for next Tuesday at 2 PM",
          time: "2 weeks ago",
          status: "scheduled",
        },
      ],
      notes: [
        {
          id: 1,
          content: "Very engaged student with clear goals. Strong in STEM subjects.",
          author: "Sarah Chen",
          time: "2 days ago",
        },
        {
          id: 2,
          content: "Needs help with essay writing. Consider connecting with writing tutor.",
          author: "Mike Johnson",
          time: "1 week ago",
        },
      ],
    },
  };
  return students[id as keyof typeof students] || students["1"];
};

// AI Summary component
const AISummary = ({ student }: { student: StudentProfile }) => {
  const [summary, setSummary] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const generateSummary = async () => {
      setIsGenerating(true);
      // Simulate AI processing time
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const aiEngine = generateRealisticAIInsights([student]);
      const generatedSummary = aiEngine.generateStudentSummary(student);
      setSummary(generatedSummary);
      setIsGenerating(false);
    };

    generateSummary();
  }, [student]);

  const regenerateSummary = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const aiEngine = generateRealisticAIInsights([student]);
    const newSummary = aiEngine.generateStudentSummary(student);
    setSummary(newSummary);
    setIsGenerating(false);
  };

  return (
    <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-purple-800">
          <Brain className="h-5 w-5" />
          AI Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isGenerating ? (
          <div className="flex items-center gap-2 text-purple-600">
            <RefreshCw className="h-4 w-4 animate-spin" />
            <span className="text-sm">Generating AI insights...</span>
          </div>
        ) : (
          <p className="text-sm text-purple-700 leading-relaxed">{summary}</p>
        )}
        <div className="mt-4 flex gap-2">
          <Button 
            size="sm" 
            variant="outline" 
            className="text-purple-700 border-purple-300"
            onClick={regenerateSummary}
            disabled={isGenerating}
          >
            <RefreshCw className={`mr-2 h-3 w-3 ${isGenerating ? 'animate-spin' : ''}`} />
            Regenerate
          </Button>
          <Button size="sm" variant="outline" className="text-purple-700 border-purple-300">
            <Star className="mr-2 h-3 w-3" />
            Save Summary
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default function StudentProfilePage() {
  const params = useParams();
  const studentId = params.id as string;
  const student = getStudentData(studentId);
  
  const [newNote, setNewNote] = useState("");
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [notes, setNotes] = useState(student.notes);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [editingNoteContent, setEditingNoteContent] = useState("");
  const [comms, setComms] = useState(student.communications);
  const [logType, setLogType] = useState("note");
  const [logText, setLogText] = useState("");

  // Load local stored notes and communications from API (JSON-based)
  useEffect(() => {
    const load = async () => {
      try {
        const [nRes, cRes] = await Promise.all([
          fetch(`/api/students/${studentId}/notes`, { cache: "no-store" }),
          fetch(`/api/students/${studentId}/communications`, { cache: "no-store" }),
        ]);
        if (nRes.ok) {
          const n = await nRes.json();
          if (Array.isArray(n.notes) && n.notes.length) setNotes(n.notes);
        }
        if (cRes.ok) {
          const c = await cRes.json();
          if (Array.isArray(c.communications) && c.communications.length) setComms(c.communications);
        }
      } catch (e) {
        console.warn("Failed to load local student data", e);
      }
    };
    load();
  }, [studentId]);

  const addNote = async () => {
    if (!newNote.trim()) return;
    try {
      const res = await fetch(`/api/students/${student.id}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newNote, author: "Current User" }),
      });
      if (res.ok) {
        const { note } = await res.json();
        setNotes((prev) => [note, ...prev]);
        setNewNote("");
        setIsAddingNote(false);
      }
    } catch (e) {
      console.error("Failed to save note", e);
    }
  };

  const startEditNote = (id: number, content: string) => {
    setEditingNoteId(id);
    setEditingNoteContent(content);
  };

  const saveEditNote = () => {
    if (editingNoteId !== null) {
      setNotes((prev) => prev.map(n => n.id === editingNoteId ? { ...n, content: editingNoteContent, time: "Just now (edited)" } : n));
      setEditingNoteId(null);
      setEditingNoteContent("");
    }
  };

  const deleteNote = (id: number) => {
    setNotes((prev) => prev.filter(n => n.id !== id));
  };

  const stageProgress = (stage: string) => {
    switch (stage) {
      case "Exploring": return 15;
      case "Shortlisting": return 40;
      case "Applying": return 70;
      case "Submitted": return 100;
      default: return 0;
    }
  };

  const logCommunication = async () => {
    if (!logText.trim()) return;
    const t = logType === "sms" ? "sms" : logType === "call" ? "call" : logType === "email" ? "email" : "meeting";
    const payload = {
      type: t,
      direction: t === "email" || t === "sms" ? "outbound" : t === "meeting" ? "scheduled" : "completed",
      subject: t === "email" ? "Follow-up" : t === "call" ? "Phone call log" : t === "sms" ? "SMS log" : "Internal meeting",
      content: logText,
      status: t === "email" || t === "sms" ? "sent" : t === "meeting" ? "scheduled" : "completed",
    };
    try {
      const res = await fetch(`/api/students/${student.id}/communications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const { communication } = await res.json();
        setComms((prev) => [communication, ...prev]);
        setLogText("");
      }
    } catch (e) {
      console.error("Failed to log communication", e);
    }
  };

  const triggerFollowUpEmail = async () => {
    try {
      const res = await fetch(`/api/students/${student.id}/communications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "email",
          direction: "outbound",
          subject: "Automated follow-up",
          content: `Hi ${student.name}, just checking in about your applications...`,
          status: "sent",
        }),
      });
      if (res.ok) {
        const { communication } = await res.json();
        setComms((prev) => [communication, ...prev]);
        alert("Mock: Follow-up email queued.");
      }
    } catch (e) {
      console.error("Failed to send follow-up email", e);
    }
  };

  const scheduleReminder = () => {
    alert("Mock: Reminder scheduled for the internal team.");
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case "login": return Activity;
      case "ai_query": return Brain;
      case "document": return FileText;
      case "communication": return Mail;
      case "milestone": return CheckCircle;
      default: return Activity;
    }
  };

  const getCommunicationIcon = (type: string) => {
    switch (type) {
      case "email": return Mail;
      case "call": return Phone;
      case "meeting": return Calendar;
      case "sms": return MessageSquare;
      default: return MessageSquare;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/students">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Students
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{student.name}</h1>
          <p className="text-muted-foreground">Student Profile & Timeline</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href={`/dashboard/students/${student.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/dashboard/communications?student=${student.id}`}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Send Message
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Student Info & AI Summary */}
        <div className="space-y-6">
          {/* Student Basic Info */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg">{student.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold">{student.name}</h2>
                  <p className="text-muted-foreground">{student.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline">{student.grade}</Badge>
                    <Badge className="bg-blue-100 text-blue-800">{student.stage}</Badge>
                    {student.needsAttention && (
                      <Badge variant="destructive">Needs Attention</Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{student.country}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{student.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                  <span>GPA: {student.gpa}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-muted-foreground" />
                  <span>SAT: {student.satScore}</span>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h4 className="font-medium mb-2">Target Schools</h4>
                <div className="flex flex-wrap gap-1">
                  {student.targetSchools.map((school, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {school}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Interests</h4>
                <div className="flex flex-wrap gap-1">
                  {student.interests.map((interest, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Summary */}
          <AISummary student={student} />

          {/* Progress Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Progress Tracking
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Essay Progress</span>
                  <span>{student.essayProgress}%</span>
                </div>
                <Progress value={student.essayProgress} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Engagement Score</span>
                  <span>{student.engagementScore}%</span>
                </div>
                <Progress value={student.engagementScore} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Application Progress</span>
                  <span>{stageProgress(student.stage)}%</span>
                </div>
                <Progress value={stageProgress(student.stage)} className="h-2" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{student.aiQueries}</div>
                  <div className="text-xs text-blue-700">AI Queries</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{student.documentsUploaded}</div>
                  <div className="text-xs text-green-700">Documents</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Timeline & Communications */}
        <div className="lg:col-span-2 space-y-6">
          {/* Activity Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Activity Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {student.timeline.map((event, index) => {
                  const Icon = getTimelineIcon(event.type);
                  return (
                    <div key={event.id} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Icon className="h-4 w-4 text-blue-600" />
                        </div>
                      </div>
                      <div className="flex-1 space-y-1">
                        <h4 className="font-medium text-sm">{event.title}</h4>
                        <p className="text-sm text-muted-foreground">{event.description}</p>
                        <p className="text-xs text-muted-foreground">{event.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Communication Tools */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Communication Tools
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid sm:grid-cols-4 gap-2">
                <select
                  value={logType}
                  onChange={(e) => setLogType(e.target.value)}
                  className="border rounded-md px-3 py-2 text-sm"
                  aria-label="Log type"
                >
                  <option value="note">Note</option>
                  <option value="email">Email</option>
                  <option value="call">Call</option>
                  <option value="meeting">Meeting</option>
                </select>
                <Input
                  placeholder="Log communication (e.g., Called student to discuss essays)"
                  value={logText}
                  onChange={(e) => setLogText(e.target.value)}
                  className="sm:col-span-2"
                />
                <Button onClick={logCommunication} disabled={!logText.trim()}>
                  <Save className="mr-2 h-4 w-4" /> Log
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="info" onClick={triggerFollowUpEmail} pill elevated>
                  <Mail className="mr-2 h-4 w-4" /> Follow-up Email
                </Button>
                <Button variant="warning" onClick={scheduleReminder} pill elevated>
                  <Calendar className="mr-2 h-4 w-4" /> Schedule Reminder
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Communication Log */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Communication Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {comms.map((comm) => {
                  const Icon = getCommunicationIcon(comm.type);
                  return (
                    <div key={comm.id} className="flex gap-4 p-3 bg-muted/50 rounded-lg">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <Icon className="h-4 w-4 text-green-600" />
                        </div>
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-sm">{comm.subject}</h4>
                          <Badge variant="outline" className="text-xs">
                            {comm.direction}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{comm.content}</p>
                        <p className="text-xs text-muted-foreground">{comm.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Internal Notes */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Internal Notes
                </CardTitle>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setIsAddingNote(!isAddingNote)}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Note
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {isAddingNote && (
                <div className="mb-4 p-4 border rounded-lg bg-muted/50">
                  <Textarea
                    placeholder="Add a note about this student..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    className="mb-2"
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={addNote}>
                      <Save className="mr-2 h-4 w-4" />
                      Save
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setIsAddingNote(false)}>
                      <X className="mr-2 h-4 w-4" />
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
              
              <div className="space-y-4">
                {notes.map((note) => (
                  <div key={note.id} className="p-3 border rounded-lg">
                    {editingNoteId === note.id ? (
                      <>
                        <Textarea
                          value={editingNoteContent}
                          onChange={(e) => setEditingNoteContent(e.target.value)}
                          className="mb-2"
                        />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={saveEditNote}>
                            <Save className="mr-2 h-4 w-4" /> Save
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setEditingNoteId(null)}>
                            <X className="mr-2 h-4 w-4" /> Cancel
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-sm">{note.content}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>By {note.author}</span>
                            <span>•</span>
                            <span>{note.time}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => startEditNote(note.id, note.content)}>
                              Edit
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => deleteNote(note.id)}>
                              Delete
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}