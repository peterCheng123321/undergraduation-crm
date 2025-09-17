"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Mail,
  Phone,
  MessageSquare,
  Plus,
  Send,
  Calendar,
  Clock,
  Users,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  FileText,
} from "lucide-react";

// Mock data
const communications = [
  {
    id: 1,
    student: "Alex Johnson",
    type: "email",
    subject: "Essay Review Feedback",
    content: "Great progress on your personal statement! Here are some suggestions...",
    date: "2 hours ago",
    status: "sent",
    avatar: "AJ",
  },
  {
    id: 2,
    student: "Maria Garcia",
    type: "call",
    subject: "College Application Discussion",
    content: "Discussed deadlines and next steps for application process",
    date: "1 day ago",
    status: "completed",
    avatar: "MG",
  },
  {
    id: 3,
    student: "David Chen",
    type: "email",
    subject: "Welcome to UnderGraduation",
    content: "Welcome! We're excited to help you with your college applications.",
    date: "3 days ago",
    status: "sent",
    avatar: "DC",
  },
];

const emailTemplates = [
  {
    id: 1,
    name: "Essay Feedback Request",
    subject: "Time to Submit Your Essay Draft",
    content: "Hi {{student_name}}, it's time to submit your essay draft for review...",
  },
  {
    id: 2,
    name: "Application Deadline Reminder",
    subject: "Important: Application Deadline Approaching",
    content: "Hi {{student_name}}, just a reminder that your application deadline is approaching...",
  },
  {
    id: 3,
    name: "Welcome Message",
    subject: "Welcome to UnderGraduation!",
    content: "Hi {{student_name}}, welcome to our platform! We're here to help you...",
  },
];

export default function CommunicationsPage() {
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailContent, setEmailContent] = useState("");
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  const handleTemplateSelect = (templateId: string) => {
    const template = emailTemplates.find(t => t.id.toString() === templateId);
    if (template) {
      setEmailSubject(template.subject);
      setEmailContent(template.content);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Communications</h1>
          <p className="text-muted-foreground mt-2">
            Manage all student communications and follow-ups.
          </p>
        </div>
        <div className="flex gap-3">
          <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
            <DialogTrigger asChild>
              <Button pill elevated>
                <Plus className="mr-2 h-4 w-4" />
                Compose Message
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Compose Message</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Template</label>
                  <Select onValueChange={handleTemplateSelect}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a template" />
                    </SelectTrigger>
                    <SelectContent>
                      {emailTemplates.map((template) => (
                        <SelectItem key={template.id} value={template.id.toString()}>
                          {template.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium">Subject</label>
                  <Input
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    placeholder="Enter subject line"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Message</label>
                  <Textarea
                    value={emailContent}
                    onChange={(e) => setEmailContent(e.target.value)}
                    placeholder="Type your message here..."
                    rows={8}
                  />
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1" pill elevated>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                  <Button variant="outline" pill elevated onClick={() => setIsComposeOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Button variant="outline" pill elevated>
            <Phone className="mr-2 h-4 w-4" />
            Schedule Call
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">156</p>
                <p className="text-sm text-muted-foreground">Emails Sent</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <Phone className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">23</p>
                <p className="text-sm text-muted-foreground">Calls Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <MessageSquare className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">89</p>
                <p className="text-sm text-muted-foreground">Response Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-red-100 rounded-lg">
                <Clock className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">2.3h</p>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Communications</TabsTrigger>
          <TabsTrigger value="emails">Emails</TabsTrigger>
          <TabsTrigger value="calls">Calls</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search communications..." className="pl-9" />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="call">Call</SelectItem>
                    <SelectItem value="sms">SMS</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" pill elevated>
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Communications List */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Communications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {communications.map((comm) => (
                  <div key={comm.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>{comm.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{comm.student}</h4>
                        <Badge variant="outline" className="text-xs">
                          {comm.type}
                        </Badge>
                        <Badge
                          variant={comm.status === "sent" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {comm.status}
                        </Badge>
                      </div>
                      <h5 className="font-medium text-sm">{comm.subject}</h5>
                      <p className="text-sm text-muted-foreground mt-1">
                        {comm.content}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {comm.date}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {comm.type === "email" && (
                        <Button size="sm" variant="outline" pill elevated>
                          <Mail className="h-4 w-4" />
                        </Button>
                      )}
                      {comm.type === "call" && (
                        <Button size="sm" variant="outline" pill elevated>
                          <Phone className="h-4 w-4" />
                        </Button>
                      )}
                      <Button size="sm" variant="outline" pill elevated>
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="emails">
          <Card>
            <CardContent className="p-8 text-center">
              <Mail className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Email Communications</h3>
              <p className="text-muted-foreground">
                Email templates and sent messages will appear here.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calls">
          <Card>
            <CardContent className="p-8 text-center">
              <Phone className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Call Records</h3>
              <p className="text-muted-foreground">
                Call logs and scheduled calls will appear here.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks">
          <Card>
            <CardContent className="p-8 text-center">
              <CheckCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Task Management</h3>
              <p className="text-muted-foreground">
                Follow-up tasks and reminders will appear here.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


