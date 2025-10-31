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
import { Plus, Search, Webhook, Calendar, Plug, Edit, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function InboundTools() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const webhooks = [
    {
      id: 1,
      name: "Incident Alert Webhook",
      url: "https://api.company.com/webhooks/incident",
      events: ["incident.created", "incident.updated"],
      status: "active",
      lastTriggered: "2 hours ago",
    },
    {
      id: 2,
      name: "Customer Signup Webhook",
      url: "https://api.company.com/webhooks/signup",
      events: ["user.created", "user.verified"],
      status: "active",
      lastTriggered: "5 min ago",
    },
  ];

  const schedules = [
    {
      id: 1,
      name: "Daily Report Generation",
      schedule: "0 9 * * *",
      description: "Generate and send daily analytics report",
      status: "active",
      nextRun: "Tomorrow at 9:00 AM",
    },
    {
      id: 2,
      name: "Weekly Backup",
      schedule: "0 0 * * 0",
      description: "Weekly data backup and archival",
      status: "active",
      nextRun: "Sunday at 12:00 AM",
    },
  ];

  const mcpClients = [
    {
      id: 1,
      name: "GitHub MCP Client",
      protocol: "MCP v1.0",
      endpoint: "mcp://github.com/api",
      status: "connected",
      capabilities: ["code_search", "pr_management", "issue_tracking"],
    },
    {
      id: 2,
      name: "Slack MCP Client",
      protocol: "MCP v1.0",
      endpoint: "mcp://slack.com/api",
      status: "connected",
      capabilities: ["messaging", "channel_management", "user_lookup"],
    },
  ];

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Inbound Tools</h1>
          <p className="text-muted-foreground">
            Manage webhooks, schedules, and MCP clients
          </p>
        </div>
      </div>

      <Tabs defaultValue="webhooks" className="w-full">
        <TabsList>
          <TabsTrigger value="webhooks">
            <Webhook className="h-4 w-4 mr-2" />
            Webhooks
          </TabsTrigger>
          <TabsTrigger value="schedules">
            <Calendar className="h-4 w-4 mr-2" />
            Schedules
          </TabsTrigger>
          <TabsTrigger value="mcp">
            <Plug className="h-4 w-4 mr-2" />
            MCP Clients
          </TabsTrigger>
        </TabsList>

        <TabsContent value="webhooks" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search webhooks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Webhook
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create Webhook</DialogTitle>
                  <DialogDescription>
                    Configure a new webhook endpoint
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="webhook-name">Webhook Name</Label>
                    <Input id="webhook-name" placeholder="Enter webhook name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="webhook-url">Webhook URL</Label>
                    <Input
                      id="webhook-url"
                      placeholder="https://your-domain.com/webhook"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="webhook-events">Events (comma-separated)</Label>
                    <Input
                      id="webhook-events"
                      placeholder="event.created, event.updated"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="webhook-secret">Secret Key</Label>
                    <Input
                      id="webhook-secret"
                      type="password"
                      placeholder="Enter secret key"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setShowCreateDialog(false)}>
                    Create Webhook
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-4">
            {webhooks.map((webhook) => (
              <Card key={webhook.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Webhook className="h-5 w-5 text-blue-600" />
                      <h3 className="text-lg font-semibold">{webhook.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{webhook.url}</p>
                  </div>
                  <Badge
                    variant="default"
                    className="bg-green-100 text-green-800"
                  >
                    {webhook.status}
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium mb-2">Events:</p>
                    <div className="flex flex-wrap gap-2">
                      {webhook.events.map((event, idx) => (
                        <Badge key={idx} variant="outline">
                          {event}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Last triggered:</span>
                    <span className="font-medium">{webhook.lastTriggered}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    Test
                  </Button>
                  <Button variant="outline" size="sm" className="ml-auto text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="schedules" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search schedules..." className="pl-10" />
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Schedule
            </Button>
          </div>

          <div className="space-y-4">
            {schedules.map((schedule) => (
              <Card key={schedule.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-purple-600" />
                      <h3 className="text-lg font-semibold">{schedule.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {schedule.description}
                    </p>
                  </div>
                  <Badge
                    variant="default"
                    className="bg-green-100 text-green-800"
                  >
                    {schedule.status}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Cron Schedule:</span>
                    <code className="bg-muted px-2 py-1 rounded text-xs">
                      {schedule.schedule}
                    </code>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Next Run:</span>
                    <span className="font-medium">{schedule.nextRun}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    Run Now
                  </Button>
                  <Button variant="outline" size="sm" className="ml-auto text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mcp" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search MCP clients..." className="pl-10" />
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add MCP Client
            </Button>
          </div>

          <div className="space-y-4">
            {mcpClients.map((client) => (
              <Card key={client.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Plug className="h-5 w-5 text-green-600" />
                      <h3 className="text-lg font-semibold">{client.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {client.endpoint}
                    </p>
                  </div>
                  <Badge
                    variant="default"
                    className="bg-green-100 text-green-800"
                  >
                    {client.status}
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Protocol:</span>
                    <span className="font-medium">{client.protocol}</span>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Capabilities:</p>
                    <div className="flex flex-wrap gap-2">
                      {client.capabilities.map((capability, idx) => (
                        <Badge key={idx} variant="outline">
                          {capability}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Configure
                  </Button>
                  <Button variant="outline" size="sm">
                    Test Connection
                  </Button>
                  <Button variant="outline" size="sm" className="ml-auto text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Disconnect
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
