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
  FileText,
  Database,
  Globe,
  Edit,
  Trash2,
  MoreVertical,
  Upload,
  TrendingUp,
  RefreshCw,
  User,
  Clock,
  AlertTriangle,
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

export default function Context() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newContext, setNewContext] = useState({
    name: "",
    category: "persistent" as "persistent" | "runtime" | "environment",
    type: "",
    description: "",
    persistenceDuration: "30",
  });

  const contexts = [
    // Persistent User Context
    {
      id: 1,
      name: "User Preferences",
      category: "persistent",
      type: "User Profile",
      description: "User settings, preferences, and customization options",
      persistenceDuration: "90 days",
      items: 1250,
      lastUpdated: "2 hours ago",
      usedBy: ["Support Agent", "Sales Agent"],
      status: "active",
    },
    {
      id: 2,
      name: "Conversation History",
      category: "persistent",
      type: "Chat Logs",
      description: "Past conversations and interaction history",
      persistenceDuration: "60 days",
      items: 8420,
      lastUpdated: "5 min ago",
      usedBy: ["Support Agent", "CRM Agent"],
      status: "active",
    },
    {
      id: 3,
      name: "Customer Profile Data",
      category: "persistent",
      type: "Database",
      description: "Customer information, purchase history, and account details",
      persistenceDuration: "Indefinite",
      items: 15420,
      lastUpdated: "10 min ago",
      usedBy: ["CRM Agent", "Sales Agent"],
      status: "active",
    },
    // Runtime User Context
    {
      id: 4,
      name: "Current Session Data",
      category: "runtime",
      type: "Session",
      description: "Active session information and temporary user state",
      persistenceDuration: "Session only",
      items: 342,
      lastUpdated: "Just now",
      usedBy: ["All Agents"],
      status: "active",
    },
    {
      id: 5,
      name: "Active Cart Items",
      category: "runtime",
      type: "E-commerce",
      description: "Current shopping cart and browsing context",
      persistenceDuration: "Session only",
      items: 89,
      lastUpdated: "1 min ago",
      usedBy: ["Sales Agent", "Support Agent"],
      status: "active",
    },
    {
      id: 6,
      name: "Form Input State",
      category: "runtime",
      type: "Form Data",
      description: "In-progress form data and user inputs",
      persistenceDuration: "Session only",
      items: 156,
      lastUpdated: "30 sec ago",
      usedBy: ["Support Agent", "Onboarding Agent"],
      status: "active",
    },
    // Environment Context
    {
      id: 7,
      name: "System Status",
      category: "environment",
      type: "Monitoring",
      description: "Current system health and service availability",
      persistenceDuration: "Real-time",
      items: 45,
      lastUpdated: "Just now",
      usedBy: ["Support Agent", "DevOps Agent"],
      status: "active",
    },
    {
      id: 8,
      name: "Known Issues",
      category: "environment",
      type: "Incident Tracking",
      description: "Active incidents, outages, and known problems",
      persistenceDuration: "Real-time",
      items: 12,
      lastUpdated: "2 min ago",
      usedBy: ["Support Agent", "Engineering Agent"],
      status: "warning",
    },
    {
      id: 9,
      name: "Recent Downtimes",
      category: "environment",
      type: "Historical",
      description: "Past service interruptions and maintenance windows",
      persistenceDuration: "30 days",
      items: 28,
      lastUpdated: "1 hour ago",
      usedBy: ["Support Agent", "DevOps Agent"],
      status: "active",
    },
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "persistent":
        return <User className="h-4 w-4" />;
      case "runtime":
        return <Clock className="h-4 w-4" />;
      case "environment":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>;
      case "error":
        return <Badge className="bg-red-100 text-red-800">Error</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleCreateContext = () => {
    console.log("Creating context:", newContext);
    setShowCreateDialog(false);
    setNewContext({
      name: "",
      category: "persistent",
      type: "",
      description: "",
      persistenceDuration: "30",
    });
  };

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Context Management</h1>
          <p className="text-muted-foreground">
            Manage context at agent and workflow level
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Persistent Context</p>
            <p className="text-2xl font-bold">
              {contexts.filter((c) => c.category === "persistent").length}
            </p>
            <p className="text-xs text-muted-foreground">Long-term storage</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Runtime Context</p>
            <p className="text-2xl font-bold">
              {contexts.filter((c) => c.category === "runtime").length}
            </p>
            <p className="text-xs text-muted-foreground">Session-based</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Environment Context</p>
            <p className="text-2xl font-bold">
              {contexts.filter((c) => c.category === "environment").length}
            </p>
            <p className="text-xs text-muted-foreground">System status</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Items</p>
            <p className="text-2xl font-bold">
              {contexts.reduce((sum, c) => sum + c.items, 0).toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Across all context</p>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="all">All Context</TabsTrigger>
            <TabsTrigger value="persistent">Persistent User</TabsTrigger>
            <TabsTrigger value="runtime">Runtime User</TabsTrigger>
            <TabsTrigger value="environment">Environment</TabsTrigger>
          </TabsList>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Context
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Context</DialogTitle>
                <DialogDescription>
                  Define context for agents or workflows
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="context-name">Context Name</Label>
                  <Input
                    id="context-name"
                    placeholder="Enter context name"
                    value={newContext.name}
                    onChange={(e) =>
                      setNewContext({ ...newContext, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="context-category">Category</Label>
                  <Select
                    value={newContext.category}
                    onValueChange={(value: "persistent" | "runtime" | "environment") =>
                      setNewContext({ ...newContext, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="persistent">Persistent User Context</SelectItem>
                      <SelectItem value="runtime">Runtime User Context</SelectItem>
                      <SelectItem value="environment">Environment Context</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="context-type">Type</Label>
                  <Input
                    id="context-type"
                    placeholder="e.g., User Profile, Session, Monitoring"
                    value={newContext.type}
                    onChange={(e) =>
                      setNewContext({ ...newContext, type: e.target.value })
                    }
                  />
                </div>
                {newContext.category === "persistent" && (
                  <div className="space-y-2">
                    <Label htmlFor="persistence-duration">Persistence Duration (days)</Label>
                    <Input
                      id="persistence-duration"
                      type="number"
                      placeholder="30"
                      value={newContext.persistenceDuration}
                      onChange={(e) =>
                        setNewContext({
                          ...newContext,
                          persistenceDuration: e.target.value,
                        })
                      }
                    />
                    <p className="text-xs text-muted-foreground">
                      How long should this context be stored? (0 for indefinite)
                    </p>
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="context-description">Description</Label>
                  <Textarea
                    id="context-description"
                    placeholder="Describe this context"
                    rows={3}
                    value={newContext.description}
                    onChange={(e) =>
                      setNewContext({ ...newContext, description: e.target.value })
                    }
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setShowCreateDialog(false)}
                >
                  Cancel
                </Button>
                <Button onClick={handleCreateContext}>Add Context</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <TabsContent value="all" className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search context..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Context Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contexts.map((context) => (
              <Card
                key={context.id}
                className="p-6 space-y-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {getCategoryIcon(context.category)}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold">{context.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {context.type}
                      </Badge>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Refresh
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <p className="text-sm text-muted-foreground">
                  {context.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Category:</span>
                    <Badge variant="secondary" className="capitalize">
                      {context.category}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">{context.persistenceDuration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Items:</span>
                    <span className="font-medium">
                      {context.items.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Last Updated:</span>
                    <span className="font-medium">{context.lastUpdated}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Status:</span>
                    {getStatusBadge(context.status)}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-medium text-muted-foreground">
                    Used by:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {context.usedBy.map((agent, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {agent}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="persistent" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contexts
              .filter((c) => c.category === "persistent")
              .map((context) => (
                <Card
                  key={context.id}
                  className="p-6 space-y-4 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {getCategoryIcon(context.category)}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold">{context.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {context.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {context.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">{context.persistenceDuration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Items:</span>
                    <span className="font-medium">
                      {context.items.toLocaleString()}
                    </span>
                  </div>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="runtime" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contexts
              .filter((c) => c.category === "runtime")
              .map((context) => (
                <Card
                  key={context.id}
                  className="p-6 space-y-4 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {getCategoryIcon(context.category)}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold">{context.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {context.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {context.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">{context.persistenceDuration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Items:</span>
                    <span className="font-medium">
                      {context.items.toLocaleString()}
                    </span>
                  </div>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="environment" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contexts
              .filter((c) => c.category === "environment")
              .map((context) => (
                <Card
                  key={context.id}
                  className="p-6 space-y-4 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {getCategoryIcon(context.category)}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold">{context.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {context.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {context.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">{context.persistenceDuration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Items:</span>
                    <span className="font-medium">
                      {context.items.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Status:</span>
                    {getStatusBadge(context.status)}
                  </div>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}