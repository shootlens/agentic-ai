import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Plus, Search, Play, Edit, Trash2, Copy, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface WorkflowProps {
  onCreateWorkflow?: () => void;
  onOpenWorkflowBuilder?: (workflowId: string, workflowName: string) => void;
}

export default function Workflow({ onCreateWorkflow, onOpenWorkflowBuilder }: WorkflowProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [workflowName, setWorkflowName] = useState("");
  const [workflowDescription, setWorkflowDescription] = useState("");

  const workflows = [
    {
      id: 1,
      name: "Customer Onboarding Flow",
      description: "Automated workflow for new customer registration and setup",
      status: "Active",
      triggers: 3,
      actions: 8,
      lastRun: "2 hours ago",
      successRate: 98,
      agents: ["Support Agent", "Sales Agent"],
      runs: 1234,
    },
    {
      id: 2,
      name: "Support Ticket Routing",
      description: "Intelligent routing of support tickets to appropriate teams",
      status: "Active",
      triggers: 5,
      actions: 12,
      lastRun: "15 minutes ago",
      successRate: 95,
      agents: ["Routing Agent", "Technical Agent"],
      runs: 5678,
    },
    {
      id: 3,
      name: "Invoice Processing",
      description: "Automated invoice generation and payment tracking",
      status: "Draft",
      triggers: 2,
      actions: 6,
      lastRun: "Never",
      successRate: 0,
      agents: ["Billing Agent"],
      runs: 0,
    },
    {
      id: 4,
      name: "Incident and Major Problem Detection",
      description: "Multi-agent system for detecting and escalating major incidents using Paranoid, Skeptical, and Wise agents",
      status: "Active",
      triggers: 1,
      actions: 10,
      lastRun: "5 minutes ago",
      successRate: 92,
      agents: ["Paranoid Agent", "Skeptical Agent", "Wise Agent"],
      runs: 892,
    },
  ];

  const handleCreateWorkflow = () => {
    if (workflowName.trim()) {
      // Create workflow and open builder
      const newWorkflowId = `workflow-${Date.now()}`;
      setShowCreateDialog(false);
      setWorkflowName("");
      setWorkflowDescription("");
      
      // Open workflow builder
      if (onOpenWorkflowBuilder) {
        onOpenWorkflowBuilder(newWorkflowId, workflowName);
      }
    }
  };

  const handleEditWorkflow = (workflow: any) => {
    if (onOpenWorkflowBuilder) {
      onOpenWorkflowBuilder(workflow.id.toString(), workflow.name);
    }
  };

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Workflows</h1>
          <p className="text-muted-foreground">
            Create and manage automated agent workflows
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Workflow
        </Button>
      </div>

      {/* Create Workflow Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create New Workflow</DialogTitle>
            <DialogDescription>
              Enter workflow details to get started with the workflow builder
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="workflow-name">Workflow Name</Label>
              <Input
                id="workflow-name"
                placeholder="Enter workflow name"
                value={workflowName}
                onChange={(e) => setWorkflowName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="workflow-description">Description</Label>
              <Textarea
                id="workflow-description"
                placeholder="Describe what this workflow does"
                value={workflowDescription}
                onChange={(e) => setWorkflowDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateWorkflow} disabled={!workflowName.trim()}>
              Create & Open Builder
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search workflows..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Workflows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workflows.map((workflow) => (
          <Card key={workflow.id} className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold text-lg">{workflow.name}</h3>
                <Badge
                  variant={workflow.status === "Active" ? "default" : "secondary"}
                >
                  {workflow.status}
                </Badge>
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
                    <Copy className="h-4 w-4 mr-2" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <p className="text-sm text-muted-foreground">{workflow.description}</p>

            <div className="space-y-2">
              <div className="text-xs font-medium text-muted-foreground">Agents:</div>
              <div className="flex flex-wrap gap-2">
                {workflow.agents.map((agent, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {agent}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Last run: {workflow.lastRun}</span>
              <span>{workflow.runs} runs</span>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Play className="h-4 w-4 mr-2" />
                Run
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => handleEditWorkflow(workflow)}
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