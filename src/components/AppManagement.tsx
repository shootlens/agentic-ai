import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Plus,
  Search,
  Rocket,
  Edit,
  Trash2,
  Settings,
  MoreVertical,
  ArrowLeft,
  CheckCircle,
  Globe,
  Database,
  Wrench,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AppManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showDeployDialog, setShowDeployDialog] = useState(false);
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [deployStep, setDeployStep] = useState(1);
  const [createStep, setCreateStep] = useState(1);
  const [newApp, setNewApp] = useState({
    name: "",
    description: "",
    type: "workflow" as "workflow" | "agent",
    workflows: [] as string[],
    channels: [] as string[],
    triggers: [] as string[],
    userGroups: [] as string[],
  });

  const apps = [
    {
      id: 1,
      name: "Customer Support Hub",
      description:
        "Complete customer support automation with ticket management and resolution",
      workflows: ["Ticket Routing", "Auto-Response", "Escalation Flow"],
      agents: ["Support Agent", "Escalation Agent", "Resolution Agent"],
      knowledge: ["Product Documentation", "Support Articles", "FAQ Database"],
      tools: ["Webhook", "Confluence", "MS Teams"],
      status: "Deployed",
      deployedAt: "2 days ago",
      url: "https://support.company.com",
      environment: "Production",
      version: "v1.2.3",
      uptime: "99.9%",
      requests: "12.4K",
    },
    {
      id: 2,
      name: "Sales Assistant",
      description: "AI-powered sales lead qualification and follow-up system",
      workflows: ["Lead Qualification", "Follow-up Automation"],
      agents: ["Sales Agent", "Lead Scoring Agent"],
      knowledge: ["Product Catalog", "Pricing Information", "Sales Playbook"],
      tools: ["Salesforce CRM", "Webhook", "Slack"],
      status: "Deployed",
      deployedAt: "1 week ago",
      url: "https://sales.company.com",
      environment: "Production",
      version: "v2.0.1",
      uptime: "99.7%",
      requests: "8.9K",
    },
    {
      id: 3,
      name: "HR Onboarding Portal",
      description: "Automated employee onboarding and documentation workflow",
      workflows: ["Employee Onboarding", "Document Processing"],
      agents: ["HR Agent", "Document Processor"],
      knowledge: ["Company Policies", "HR Guidelines", "Training Materials"],
      tools: ["SharePoint", "PostgreSQL"],
      status: "Draft",
      deployedAt: "Not deployed",
      url: null,
      environment: "Development",
      version: "v0.1.0",
      uptime: "N/A",
      requests: "0",
    },
  ];

  const availableWorkflows = [
    "Customer Onboarding Flow",
    "Incident Response Workflow",
    "Lead Qualification Pipeline",
    "Ticket Routing",
    "Auto-Response",
    "Escalation Flow",
  ];

  const availableChannels = [
    "Web Chat",
    "Slack",
    "MS Teams",
    "Email",
    "WhatsApp",
    "SMS",
  ];

  const availableTriggers = [
    "Webhook",
    "Schedule",
    "Email Received",
    "Form Submission",
    "API Call",
    "Database Event",
  ];

  const availableUserGroups = [
    "All Users",
    "Support Team",
    "Sales Team",
    "Engineering",
    "Management",
    "External Users",
  ];

  const handleCreateApp = () => {
    console.log("Creating app:", newApp);
    setShowCreateDialog(false);
    setCreateStep(1);
    setNewApp({ 
      name: "", 
      description: "", 
      type: "workflow",
      workflows: [],
      channels: [],
      triggers: [],
      userGroups: [],
    });
  };

  const nextCreateStep = () => {
    if (createStep < 2) {
      setCreateStep(createStep + 1);
    } else {
      handleCreateApp();
    }
  };

  const prevCreateStep = () => {
    if (createStep > 1) {
      setCreateStep(createStep - 1);
    }
  };

  const handleDeploy = (app: any) => {
    setSelectedApp(app);
    setDeployStep(1);
    setShowDeployDialog(true);
  };

  const handleViewDetails = (app: any) => {
    setSelectedApp(app);
    setShowDeployDialog(false);
  };

  const handleBackToList = () => {
    setSelectedApp(null);
    setShowDeployDialog(false);
  };

  const nextDeployStep = () => {
    if (deployStep < 4) {
      setDeployStep(deployStep + 1);
    } else {
      setShowDeployDialog(false);
      setDeployStep(1);
      setSelectedApp(null);
    }
  };

  const prevDeployStep = () => {
    if (deployStep > 1) {
      setDeployStep(deployStep - 1);
    }
  };

  // If an app is selected, show details view
  if (selectedApp) {
    return (
      <div className="p-6 space-y-6 bg-background">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={handleBackToList}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">{selectedApp.name}</h1>
              <p className="text-muted-foreground">{selectedApp.description}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge
              variant={
                selectedApp.status === "Deployed" ? "default" : "secondary"
              }
              className={
                selectedApp.status === "Deployed"
                  ? "bg-green-100 text-green-800"
                  : ""
              }
            >
              {selectedApp.status}
            </Badge>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            {selectedApp.status === "Draft" && (
              <div>
                <Button onClick={() => handleDeploy(selectedApp)}>
                  <Rocket className="h-4 w-4 mr-2" />
                  Deploy
                </Button>

                {/* Deployment Dialog */}
                <Dialog
                  open={showDeployDialog}
                  onOpenChange={setShowDeployDialog}
                >
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Deploy Application</DialogTitle>
                      <DialogDescription>
                        Step {deployStep} of 4:{" "}
                        {deployStep === 1
                          ? "Environment Selection"
                          : deployStep === 2
                            ? "Configuration"
                            : deployStep === 3
                              ? "Review"
                              : "Deployment"}
                      </DialogDescription>
                    </DialogHeader>

                    <div className="py-4">
                      {deployStep === 1 && (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Select Environment</Label>
                            <Select defaultValue="production">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="development">
                                  Development
                                </SelectItem>
                                <SelectItem value="staging">Staging</SelectItem>
                                <SelectItem value="production">
                                  Production
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Deployment Region</Label>
                            <Select defaultValue="us-east-1">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="us-east-1">
                                  US East (N. Virginia)
                                </SelectItem>
                                <SelectItem value="us-west-2">
                                  US West (Oregon)
                                </SelectItem>
                                <SelectItem value="eu-west-1">
                                  EU (Ireland)
                                </SelectItem>
                                <SelectItem value="ap-southeast-1">
                                  Asia Pacific (Singapore)
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      )}

                      {deployStep === 2 && (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Base URL</Label>
                            <Input placeholder="https://your-app.com" />
                          </div>
                          <div className="space-y-2">
                            <Label>API Key</Label>
                            <Input
                              type="password"
                              placeholder="Enter API key"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Webhook URL (Optional)</Label>
                            <Input placeholder="https://your-app.com/webhook" />
                          </div>
                        </div>
                      )}

                      {deployStep === 3 && (
                        <div className="space-y-4">
                          <Card className="p-4 bg-muted/50">
                            <h4 className="font-medium mb-3">
                              Deployment Summary
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  App Name:
                                </span>
                                <span className="font-medium">
                                  {selectedApp?.name}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Environment:
                                </span>
                                <span className="font-medium">Production</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Region:
                                </span>
                                <span className="font-medium">
                                  US East (N. Virginia)
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Workflows:
                                </span>
                                <span className="font-medium">
                                  {selectedApp?.workflows.length}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Agents:
                                </span>
                                <span className="font-medium">
                                  {selectedApp?.agents.length}
                                </span>
                              </div>
                            </div>
                          </Card>
                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <p className="text-sm text-yellow-800">
                              ⚠️ This will deploy your application to
                              production. Make sure all configurations are
                              correct.
                            </p>
                          </div>
                        </div>
                      )}

                      {deployStep === 4 && (
                        <div className="space-y-4 text-center py-8">
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                          </div>
                          <h3 className="text-xl font-semibold">
                            Deployment Successful!
                          </h3>
                          <p className="text-muted-foreground">
                            Your application has been deployed successfully and
                            is now live.
                          </p>
                          <div className="flex items-center justify-center gap-2 text-sm">
                            <Globe className="h-4 w-4" />
                            <a
                              href="#"
                              className="text-primary hover:underline"
                            >
                              https://your-app.company.com
                            </a>
                          </div>
                        </div>
                      )}
                    </div>

                    <DialogFooter>
                      {deployStep < 4 && (
                        <>
                          {deployStep > 1 && (
                            <Button variant="outline" onClick={prevDeployStep}>
                              Back
                            </Button>
                          )}
                          <Button onClick={nextDeployStep}>
                            {deployStep === 3 ? "Deploy" : "Next"}
                          </Button>
                        </>
                      )}
                      {deployStep === 4 && (
                        <Button
                          onClick={() => {
                            setShowDeployDialog(false);
                            setDeployStep(1);
                          }}
                        >
                          Close
                        </Button>
                      )}
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        {selectedApp.status === "Deployed" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Environment</p>
                <p className="text-2xl font-bold">{selectedApp.environment}</p>
              </div>
            </Card>
            <Card className="p-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Version</p>
                <p className="text-2xl font-bold">{selectedApp.version}</p>
              </div>
            </Card>
            <Card className="p-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Uptime</p>
                <p className="text-2xl font-bold">{selectedApp.uptime}</p>
              </div>
            </Card>
            <Card className="p-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Requests (24h)</p>
                <p className="text-2xl font-bold">{selectedApp.requests}</p>
              </div>
            </Card>
          </div>
        )}

        {/* Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="configurations">Configurations</TabsTrigger>
            <TabsTrigger value="agent-team">Agent Team</TabsTrigger>
            <TabsTrigger value="knowledge-tools">Knowledge & Tools</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">
                Application Details
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">App Name</p>
                    <p className="font-medium">{selectedApp.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge
                      variant={
                        selectedApp.status === "Deployed"
                          ? "default"
                          : "secondary"
                      }
                      className={
                        selectedApp.status === "Deployed"
                          ? "bg-green-100 text-green-800"
                          : ""
                      }
                    >
                      {selectedApp.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="font-medium">{selectedApp.description}</p>
                  </div>
                  {selectedApp.url && (
                    <div>
                      <p className="text-sm text-muted-foreground">URL</p>
                      <a
                        href={selectedApp.url}
                        className="font-medium text-primary hover:underline"
                      >
                        {selectedApp.url}
                      </a>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Deployed</p>
                    <p className="font-medium">{selectedApp.deployedAt}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Workflows</p>
                    <p className="font-medium">
                      {selectedApp.workflows.length} active
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Active Workflows</h3>
              <div className="space-y-2">
                {selectedApp.workflows.map((workflow: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <span className="font-medium">{workflow}</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="configurations" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">
                Environment Configuration
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Environment</Label>
                  <Select defaultValue={selectedApp.environment.toLowerCase()}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="staging">Staging</SelectItem>
                      <SelectItem value="production">Production</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Base URL</Label>
                  <Input
                    defaultValue={selectedApp.url || ""}
                    placeholder="https://your-app.com"
                    onChange={(e) => console.log(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>API Key</Label>
                  <Input
                    type="password"
                    defaultValue="••••••••••••••••"
                    onChange={(e) => console.log(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Webhook URL</Label>
                  <Input
                    placeholder="https://your-app.com/webhook"
                    onChange={(e) => console.log(e.target.value)}
                  />
                </div>
                <Button>Save Configuration</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="agent-team" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Agent Team</h3>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Agent
                </Button>
              </div>
              <div className="space-y-3">
                {selectedApp.agents.map((agent: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Settings className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{agent}</p>
                        <p className="text-sm text-muted-foreground">Active</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Configure
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="knowledge-tools" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Knowledge Sources</h3>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Source
                </Button>
              </div>
              <div className="space-y-3">
                {selectedApp.knowledge.map((source: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Database className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{source}</p>
                        <p className="text-sm text-muted-foreground">
                          Synced 2 hours ago
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      Active
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Connected Tools</h3>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tool
                </Button>
              </div>
              <div className="space-y-3">
                {selectedApp.tools.map((tool: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Wrench className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium">{tool}</p>
                        <p className="text-sm text-muted-foreground">
                          Connected
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      Active
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Apps</h1>
          <p className="text-muted-foreground">
            Create and deploy AI-powered applications
          </p>
        </div>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create App
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New App</DialogTitle>
              <DialogDescription>
                Step {createStep} of 2: {createStep === 1 ? "Basic Information" : "Configuration"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {createStep === 1 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="app-name">App Name</Label>
                    <Input
                      id="app-name"
                      placeholder="Enter app name"
                      value={newApp.name}
                      onChange={(e) =>
                        setNewApp({ ...newApp, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="app-description">Description</Label>
                    <Textarea
                      id="app-description"
                      placeholder="Describe what your app does"
                      value={newApp.description}
                      onChange={(e) =>
                        setNewApp({ ...newApp, description: e.target.value })
                      }
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Type</Label>
                    <Select
                      value={newApp.type}
                      onValueChange={(value: "workflow" | "agent") =>
                        setNewApp({ ...newApp, type: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="workflow">Orchestration Workflow</SelectItem>
                        <SelectItem value="agent">Orchestration Agent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {createStep === 2 && (
                <>
                  <div className="space-y-2">
                    <Label>Add Workflows</Label>
                    <Select
                      onValueChange={(value) => {
                        if (!newApp.workflows.includes(value)) {
                          setNewApp({
                            ...newApp,
                            workflows: [...newApp.workflows, value],
                          });
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select workflows to add" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableWorkflows.map((workflow) => (
                          <SelectItem key={workflow} value={workflow}>
                            {workflow}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {newApp.workflows.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {newApp.workflows.map((workflow) => (
                          <Badge
                            key={workflow}
                            variant="secondary"
                            className="cursor-pointer"
                            onClick={() =>
                              setNewApp({
                                ...newApp,
                                workflows: newApp.workflows.filter(
                                  (w) => w !== workflow,
                                ),
                              })
                            }
                          >
                            {workflow} ×
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Channels</Label>
                    <Select
                      onValueChange={(value) => {
                        if (!newApp.channels.includes(value)) {
                          setNewApp({
                            ...newApp,
                            channels: [...newApp.channels, value],
                          });
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select channels" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableChannels.map((channel) => (
                          <SelectItem key={channel} value={channel}>
                            {channel}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {newApp.channels.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {newApp.channels.map((channel) => (
                          <Badge
                            key={channel}
                            variant="secondary"
                            className="cursor-pointer"
                            onClick={() =>
                              setNewApp({
                                ...newApp,
                                channels: newApp.channels.filter(
                                  (c) => c !== channel,
                                ),
                              })
                            }
                          >
                            {channel} ×
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Triggers/Connections</Label>
                    <Select
                      onValueChange={(value) => {
                        if (!newApp.triggers.includes(value)) {
                          setNewApp({
                            ...newApp,
                            triggers: [...newApp.triggers, value],
                          });
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select triggers" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableTriggers.map((trigger) => (
                          <SelectItem key={trigger} value={trigger}>
                            {trigger}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {newApp.triggers.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {newApp.triggers.map((trigger) => (
                          <Badge
                            key={trigger}
                            variant="secondary"
                            className="cursor-pointer"
                            onClick={() =>
                              setNewApp({
                                ...newApp,
                                triggers: newApp.triggers.filter(
                                  (t) => t !== trigger,
                                ),
                              })
                            }
                          >
                            {trigger} ×
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>User Groups</Label>
                    <Select
                      onValueChange={(value) => {
                        if (!newApp.userGroups.includes(value)) {
                          setNewApp({
                            ...newApp,
                            userGroups: [...newApp.userGroups, value],
                          });
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select user groups" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableUserGroups.map((group) => (
                          <SelectItem key={group} value={group}>
                            {group}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {newApp.userGroups.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {newApp.userGroups.map((group) => (
                          <Badge
                            key={group}
                            variant="secondary"
                            className="cursor-pointer"
                            onClick={() =>
                              setNewApp({
                                ...newApp,
                                userGroups: newApp.userGroups.filter(
                                  (g) => g !== group,
                                ),
                              })
                            }
                          >
                            {group} ×
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
            <DialogFooter>
              {createStep > 1 && (
                <Button variant="outline" onClick={prevCreateStep}>
                  Back
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => {
                  setShowCreateDialog(false);
                  setCreateStep(1);
                }}
              >
                Cancel
              </Button>
              <Button onClick={nextCreateStep}>
                {createStep === 2 ? "Create App" : "Next"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search apps..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((app) => (
          <Card
            key={app.id}
            className="p-6 space-y-4 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold text-lg">{app.name}</h3>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleViewDetails(app)}>
                    <Edit className="h-4 w-4 mr-2" />
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <Badge
              variant={app.status === "Deployed" ? "default" : "secondary"}
              className={
                app.status === "Deployed" ? "bg-green-100 text-green-800" : ""
              }
            >
              {app.status}
            </Badge>

            <p className="text-sm text-muted-foreground">{app.description}</p>

            <div className="space-y-2">
              <div className="text-xs font-medium text-muted-foreground">
                Workflows ({app.workflows.length}):
              </div>
              <div className="flex flex-wrap gap-2">
                {app.workflows.map((workflow, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {workflow}
                  </Badge>
                ))}
              </div>
            </div>

            {app.url && (
              <div className="text-xs text-muted-foreground">
                <span className="font-medium">URL:</span>{" "}
                <a href={app.url} className="text-primary hover:underline">
                  {app.url}
                </a>
              </div>
            )}

            <div className="text-sm text-muted-foreground">
              {app.status === "Deployed"
                ? `Deployed ${app.deployedAt}`
                : app.deployedAt}
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => handleViewDetails(app)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}