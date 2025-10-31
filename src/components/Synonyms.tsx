import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
import { Plus, Search, Edit, Trash2, MoreVertical, TrendingUp, BookOpen, MessageCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Synonyms() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const synonymGroups = [
    {
      id: 1,
      term: "Customer",
      synonyms: ["Client", "User", "Account Holder", "Subscriber"],
      category: "General",
      usageCount: 245,
    },
    {
      id: 2,
      term: "Issue",
      synonyms: ["Problem", "Bug", "Error", "Defect", "Incident"],
      category: "Support",
      usageCount: 189,
    },
    {
      id: 3,
      term: "Purchase",
      synonyms: ["Buy", "Order", "Transaction", "Acquisition"],
      category: "Sales",
      usageCount: 156,
    },
    {
      id: 4,
      term: "Urgent",
      synonyms: ["Critical", "High Priority", "Emergency", "Immediate"],
      category: "Priority",
      usageCount: 98,
    },
    {
      id: 5,
      term: "Refund",
      synonyms: ["Return", "Reimbursement", "Payback", "Credit"],
      category: "Finance",
      usageCount: 87,
    },
    {
      id: 6,
      term: "Account",
      synonyms: ["Profile", "User Account", "Membership", "Registration"],
      category: "General",
      usageCount: 234,
    },
  ];

  const intents = [
    {
      id: 1,
      name: "Request Support",
      patterns: [
        "I need help",
        "Can you assist me",
        "I have a problem",
        "Support needed",
      ],
      confidence: 0.95,
      usageCount: 456,
    },
    {
      id: 2,
      name: "Check Status",
      patterns: [
        "What's the status",
        "Where is my order",
        "Track my request",
        "Status update",
      ],
      confidence: 0.92,
      usageCount: 389,
    },
    {
      id: 3,
      name: "Cancel Request",
      patterns: [
        "Cancel my order",
        "I want to cancel",
        "Stop the process",
        "Abort request",
      ],
      confidence: 0.88,
      usageCount: 234,
    },
    {
      id: 4,
      name: "Request Refund",
      patterns: [
        "I want a refund",
        "Return my money",
        "Get my money back",
        "Refund request",
      ],
      confidence: 0.91,
      usageCount: 178,
    },
  ];

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Synonyms & Intents</h1>
          <p className="text-muted-foreground">
            Manage language understanding for your agents
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Synonyms</p>
            <p className="text-2xl font-bold">{synonymGroups.length}</p>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+12%</span>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Intents</p>
            <p className="text-2xl font-bold">{intents.length}</p>
            <p className="text-xs text-muted-foreground">Configured</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Avg Confidence</p>
            <p className="text-2xl font-bold">91%</p>
            <p className="text-xs text-muted-foreground">Across all intents</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Usage</p>
            <p className="text-2xl font-bold">1,257</p>
            <p className="text-xs text-muted-foreground">This month</p>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="synonyms" className="w-full">
        <TabsList>
          <TabsTrigger value="synonyms">
            <BookOpen className="h-4 w-4 mr-2" />
            Synonyms
          </TabsTrigger>
          <TabsTrigger value="intents">
            <MessageCircle className="h-4 w-4 mr-2" />
            Intents
          </TabsTrigger>
          <TabsTrigger value="entities">Entities</TabsTrigger>
        </TabsList>

        <TabsContent value="synonyms" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search synonym groups..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Synonym Group
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create Synonym Group</DialogTitle>
                  <DialogDescription>
                    Define a term and its synonyms for better agent understanding
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="term">Primary Term</Label>
                    <Input id="term" placeholder="Enter primary term" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="synonyms">Synonyms (comma-separated)</Label>
                    <Input
                      id="synonyms"
                      placeholder="synonym1, synonym2, synonym3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" placeholder="Enter category" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setShowCreateDialog(false)}>
                    Create Group
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Synonym Groups Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {synonymGroups.map((group) => (
              <Card key={group.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{group.term}</h3>
                      <Badge variant="outline">{group.category}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Used {group.usageCount} times
                    </p>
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
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">
                    Synonyms:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.synonyms.map((synonym, idx) => (
                      <Badge key={idx} variant="secondary">
                        {synonym}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="intents" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search intents..." className="pl-10" />
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Intent
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {intents.map((intent) => (
              <Card key={intent.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">{intent.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        Confidence:
                      </span>
                      <Badge
                        variant="default"
                        className="bg-green-100 text-green-800"
                      >
                        {(intent.confidence * 100).toFixed(0)}%
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        • {intent.usageCount} uses
                      </span>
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
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">
                    Training Patterns:
                  </div>
                  <div className="space-y-1">
                    {intent.patterns.map((pattern, idx) => (
                      <div
                        key={idx}
                        className="text-sm bg-muted/50 rounded px-3 py-2"
                      >
                        "{pattern}"
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="entities">
          <div className="text-center py-12 text-muted-foreground">
            Entity definitions will appear here
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}