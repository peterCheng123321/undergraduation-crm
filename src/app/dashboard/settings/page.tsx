"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Bell, Shield, Palette, Mail, Save, CreditCard } from "lucide-react";

const settingsNav = [
  { id: "profile", title: "Profile", icon: User },
  { id: "notifications", title: "Notifications", icon: Bell },
  { id: "security", title: "Security", icon: Shield },
  { id: "integrations", title: "Integrations", icon: Mail },
  { id: "appearance", title: "Appearance", icon: Palette },
  { id: "billing", title: "Billing", icon: CreditCard },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-2">
            Configure your CRM preferences and system settings.
          </p>
        </div>
        <Button>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="profile" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Vertical Nav */}
        <TabsList className="lg:col-span-2 flex flex-col items-start justify-start h-full space-y-1 bg-transparent p-0">
          {settingsNav.map((item) => {
            const Icon = item.icon;
            return (
              <TabsTrigger
                key={item.id}
                value={item.id}
                className="w-full flex items-center justify-start gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
              >
                <Icon className="h-4 w-4" />
                {item.title}
              </TabsTrigger>
            );
          })}
        </TabsList>

        {/* Main Content */}
        <main className="lg:col-span-10">
          <TabsContent value="profile" className="space-y-8">
            <SettingsSection title="Profile" description="Manage your personal and organization details.">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" defaultValue="Admin" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" defaultValue="User" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="admin@undergraduation.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea id="bio" placeholder="Tell us about yourself..." defaultValue="CRM Administrator" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Organization Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="orgName">Organization Name</Label>
                    <Input id="orgName" defaultValue="UnderGraduation" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select defaultValue="utc">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="est">Eastern Time</SelectItem>
                        <SelectItem value="pst">Pacific Time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </SettingsSection>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-8">
            <SettingsSection title="Notifications" description="Configure how you receive notifications.">
              <Card>
                <CardHeader>
                  <CardTitle>Email Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <NotificationSwitch id="notif-new-student" label="New Student Registrations" description="Get notified when new students join." defaultChecked />
                  <NotificationSwitch id="notif-essay" label="Essay Submissions" description="Notify when students submit essays." defaultChecked />
                  <NotificationSwitch id="notif-deadlines" label="Application Deadlines" description="Reminders for upcoming deadlines." defaultChecked />
                  <NotificationSwitch id="notif-reports" label="Weekly Reports" description="Receive weekly analytics reports." />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Push Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <NotificationSwitch id="notif-browser" label="Browser Notifications" description="Show notifications in your browser." defaultChecked />
                  <NotificationSwitch id="notif-sound" label="Sound Alerts" description="Play sound for important notifications." />
                </CardContent>
              </Card>
            </SettingsSection>
          </TabsContent>

          <TabsContent value="security" className="space-y-8">
            <SettingsSection title="Security" description="Manage your password and account security.">
              <Card>
                <CardHeader>
                  <CardTitle>Password & Security</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input id="currentPassword" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input id="newPassword" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input id="confirmPassword" type="password" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Update Password</Button>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Two-Factor Authentication</CardTitle>
                </CardHeader>
                <CardContent>
                  <NotificationSwitch id="security-2fa" label="Enable 2FA" description="Add an extra layer of security to your account." />
                </CardContent>
              </Card>
            </SettingsSection>
          </TabsContent>

          <TabsContent value="integrations" className="space-y-8">
            <SettingsSection title="Integrations" description="Connect with third-party services.">
              <Card>
                <CardHeader>
                  <CardTitle>Email Integration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>SMTP Server</Label>
                    <Input placeholder="smtp.gmail.com" />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>SMTP Port</Label>
                      <Input placeholder="587" />
                    </div>
                    <div className="space-y-2">
                      <Label>Encryption</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Select encryption" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tls">TLS</SelectItem>
                          <SelectItem value="ssl">SSL</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Username</Label>
                      <Input placeholder="your-email@gmail.com" />
                    </div>
                    <div className="space-y-2">
                      <Label>Password</Label>
                      <Input type="password" placeholder="App password" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Test Connection</Button>
                </CardFooter>
              </Card>
            </SettingsSection>
          </TabsContent>

          <TabsContent value="appearance" className="space-y-8">
            <SettingsSection title="Appearance" description="Customize the look and feel of the CRM.">
              <Card>
                <CardHeader>
                  <CardTitle>Theme Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Color Theme</Label>
                    <Select defaultValue="system">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Sidebar Position</Label>
                    <Select defaultValue="left">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="left">Left</SelectItem>
                        <SelectItem value="right">Right</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </SettingsSection>
          </TabsContent>

          <TabsContent value="billing" className="space-y-8">
            <SettingsSection title="Billing" description="Manage your subscription and payment details.">
              <Card>
                <CardHeader>
                  <CardTitle>Current Plan</CardTitle>
                  <CardDescription>You are on the <strong>Pro Plan</strong>.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Your plan renews on <strong>January 1, 2024</strong>.</p>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button>Upgrade Plan</Button>
                  <Button variant="outline">Cancel Subscription</Button>
                </CardFooter>
              </Card>
            </SettingsSection>
          </TabsContent>
        </main>
      </Tabs>
    </div>
  );
}

const SettingsSection = ({ title, description, children }: { title: string; description: string; children: React.ReactNode }) => (
  <section className="space-y-4">
    <div>
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <p className="text-muted-foreground mt-1">{description}</p>
    </div>
    <div className="space-y-6">
      {children}
    </div>
  </section>
);

const NotificationSwitch = ({ id, label, description, defaultChecked = false }: { id: string; label: string; description: string; defaultChecked?: boolean }) => (
  <div className="flex items-center justify-between">
    <div className="space-y-0.5">
      <Label htmlFor={id}>{label}</Label>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
    <Switch id={id} defaultChecked={defaultChecked} />
  </div>
);


