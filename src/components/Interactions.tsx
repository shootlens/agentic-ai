import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Filter,
  Download,
  MessageSquare,
  User,
  Bot,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function Interactions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  const interactions = [
    {
      id: 1,
      type: "agent",
      agent: "Support Agent",
      user: "John Doe (john.doe@company.com)",
      timestamp: "2024-01-15 14:30:25",
      duration: "5m 23s",
      status: "completed",
      messages: 12,
      outcome: "Resolved",
      sentiment: "positive",
      issue: "Password reset request",
      resolution: "Guided user through password reset process",
    },
    {
      id: 2,
      type: "human",
      agent: "Sarah Wilson",
      user: "Jane Smith (jane.smith@company.com)",
      timestamp: "2024-01-15 14:25:10",
      duration: "8m 45s",
      status: "completed",
      messages: 18,
      outcome: "Escalated",
      sentiment: "neutral",
      issue: "Billing discrepancy",
      resolution: "Escalated to finance team for review",
    },
    {
      id: 3,
      type: "agent",
      agent: "Sales Agent",
      user: "Mike Johnson (mike.j@startup.io)",
      timestamp: "2024-01-15 14:20:05",
      duration: "3m 12s",
      status: "completed",
      messages: 8,
      outcome: "Converted",
      sentiment: "positive",
      issue: "Product demo request",
      resolution: "Scheduled demo for next week",
    },
    {
      id: 4,
      type: "agent",
      agent: "Support Agent",
      user: "Emily Brown (emily.b@tech.com)",
      timestamp: "2024-01-15 14:15:30",
      duration: "12m 34s",
      status: "in-progress",
      messages: 24,
      outcome: "Pending",
      sentiment: "negative",
      issue: "Service outage complaint",
      resolution: "Investigating root cause",
    },
    {
      id: 5,
      type: "human",
      agent: "David Chen",
      user: "Robert Taylor (r.taylor@enterprise.com)",
      timestamp: "2024-01-15 14:10:15",
      duration: "15m 20s",
      status: "completed",
      messages: 32,
      outcome: "Resolved",
      sentiment: "positive",
      issue: "Integration setup assistance",
      resolution: "Successfully configured API integration",
    },
    {
      id: 6,
      type: "agent",
      agent: "HR Agent",
      user: "Lisa Anderson (lisa.a@company.com)",
      timestamp: "2024-01-15 14:05:42",
      duration: "4m 18s",
      status: "completed",
      messages: 9,
      outcome: "Resolved",
      sentiment: "positive",
      issue: "Leave balance inquiry",
      resolution: "Provided leave balance details",
    },
    {
      id: 7,
      type: "agent",
      agent: "Sales Agent",
      user: "Tom Wilson (tom.w@business.com)",
      timestamp: "2024-01-15 14:00:33",
      duration: "6m 45s",
      status: "completed",
      messages: 14,
      outcome: "Follow-up Required",
      sentiment: "neutral",
      issue: "Pricing inquiry",
      resolution: "Sent custom pricing proposal",
    },
    {
      id: 8,
      type: "human",
      agent: "Maria Garcia",
      user: "Alex Martinez (alex.m@startup.io)",
      timestamp: "2024-01-15 13:55:20",
      duration: "20m 15s",
      status: "completed",
      messages: 45,
      outcome: "Resolved",
      sentiment: "positive",
      issue: "Complex technical issue",
      resolution: "Debugged and fixed configuration error",
    },
    {
      id: 9,
      type: "agent",
      agent: "Support Agent",
      user: "Chris Lee (chris.lee@company.com)",
      timestamp: "2024-01-15 13:50:10",
      duration: "2m 30s",
      status: "completed",
      messages: 5,
      outcome: "Resolved",
      sentiment: "positive",
      issue: "Account activation",
      resolution: "Activated account successfully",
    },
    {
      id: 10,
      type: "agent",
      agent: "Sales Agent",
      user: "Patricia Moore (p.moore@enterprise.com)",
      timestamp: "2024-01-15 13:45:55",
      duration: "7m 22s",
      status: "completed",
      messages: 16,
      outcome: "Converted",
      sentiment: "positive",
      issue: "Enterprise plan inquiry",
      resolution: "Upgraded to enterprise plan",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "in-progress":
        return <Clock className="h-4 w-4 text-blue-600" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-100 text-green-800";
      case "negative":
        return "bg-red-100 text-red-800";
      case "neutral":
        return "bg-gray-100 text-gray-800";
      default:
        return "";
    }
  };

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Interactions</h1>
          <p className="text-muted-foreground">
            Audit trail of all agent and human interactions
          </p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Interactions</p>
            <p className="text-2xl font-bold">1,247</p>
            <p className="text-xs text-green-600">+12% from last week</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Avg Duration</p>
            <p className="text-2xl font-bold">6m 45s</p>
            <p className="text-xs text-muted-foreground">Per interaction</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Resolution Rate</p>
            <p className="text-2xl font-bold">87%</p>
            <p className="text-xs text-green-600">+5% improvement</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Satisfaction</p>
            <p className="text-2xl font-bold">4.6/5</p>
            <p className="text-xs text-muted-foreground">Average rating</p>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search interactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="agent">Agent Only</SelectItem>
            <SelectItem value="human">Human Only</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="today">
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="all">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Interactions Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr className="text-left">
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">Agent/Human</th>
                <th className="p-4 font-medium">User</th>
                <th className="p-4 font-medium">Issue</th>
                <th className="p-4 font-medium">Timestamp</th>
                <th className="p-4 font-medium">Duration</th>
                <th className="p-4 font-medium">Messages</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Outcome</th>
                <th className="p-4 font-medium">Sentiment</th>
              </tr>
            </thead>
            <tbody>
              {interactions.map((interaction) => (
                <tr
                  key={interaction.id}
                  className="border-b hover:bg-muted/50 cursor-pointer transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {interaction.type === "agent" ? (
                        <Bot className="h-4 w-4 text-blue-600" />
                      ) : (
                        <User className="h-4 w-4 text-purple-600" />
                      )}
                      <span className="text-sm capitalize">
                        {interaction.type}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-medium">
                      {interaction.agent}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{interaction.user}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{interaction.issue}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-muted-foreground">
                      {interaction.timestamp}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{interaction.duration}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm">{interaction.messages}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(interaction.status)}
                      <span className="text-sm capitalize">
                        {interaction.status}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant="outline">{interaction.outcome}</Badge>
                  </td>
                  <td className="p-4">
                    <Badge
                      variant="secondary"
                      className={getSentimentColor(interaction.sentiment)}
                    >
                      {interaction.sentiment}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}