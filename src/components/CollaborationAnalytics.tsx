import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Users, MessageSquare, Clock } from "lucide-react";

export default function CollaborationAnalytics() {
  const weeklyData = [
    { day: "Mon", agents: 145, humans: 32, total: 177 },
    { day: "Tue", agents: 162, humans: 38, total: 200 },
    { day: "Wed", agents: 158, humans: 45, total: 203 },
    { day: "Thu", agents: 171, humans: 41, total: 212 },
    { day: "Fri", agents: 165, humans: 52, total: 217 },
    { day: "Sat", agents: 98, humans: 18, total: 116 },
    { day: "Sun", agents: 82, humans: 14, total: 96 },
  ];

  const responseTimeData = [
    { hour: "00:00", avgTime: 45 },
    { hour: "04:00", avgTime: 38 },
    { hour: "08:00", avgTime: 120 },
    { hour: "12:00", avgTime: 180 },
    { hour: "16:00", avgTime: 150 },
    { hour: "20:00", avgTime: 90 },
  ];

  const resolutionData = [
    { name: "Resolved", value: 65, color: "#10b981" },
    { name: "Escalated", value: 20, color: "#f59e0b" },
    { name: "Pending", value: 15, color: "#6366f1" },
  ];

  const agentPerformanceData = [
    { name: "Support Agent", sessions: 245, satisfaction: 4.8, avgResolution: "4.2m", escalationRate: "8%" },
    { name: "Sales Agent", sessions: 198, satisfaction: 4.7, avgResolution: "5.1m", escalationRate: "12%" },
    { name: "HR Agent", sessions: 167, satisfaction: 4.9, avgResolution: "3.8m", escalationRate: "5%" },
    { name: "Technical Agent", sessions: 134, satisfaction: 4.6, avgResolution: "8.5m", escalationRate: "18%" },
    { name: "Billing Agent", sessions: 112, satisfaction: 4.5, avgResolution: "6.2m", escalationRate: "15%" },
  ];

  const humanAgentData = [
    { name: "Sarah Wilson", sessions: 89, satisfaction: 4.9, avgResolution: "12.3m", specialization: "Technical Support" },
    { name: "David Chen", sessions: 76, satisfaction: 4.8, avgResolution: "10.5m", specialization: "Enterprise Sales" },
    { name: "Maria Garcia", sessions: 68, satisfaction: 4.9, avgResolution: "15.2m", specialization: "Complex Issues" },
    { name: "James Brown", sessions: 54, satisfaction: 4.7, avgResolution: "11.8m", specialization: "Billing & Finance" },
  ];

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Collaboration Analytics</h1>
        <p className="text-muted-foreground">
          Insights into agent and human collaboration performance
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total Sessions</p>
              <p className="text-2xl font-bold">1,221</p>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="h-3 w-3" />
                <span>+18%</span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Avg Messages</p>
              <p className="text-2xl font-bold">16.8</p>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="h-3 w-3" />
                <span>+5%</span>
              </div>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <MessageSquare className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Avg Response</p>
              <p className="text-2xl font-bold">1m 45s</p>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="h-3 w-3" />
                <span>-15%</span>
              </div>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Clock className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Resolution Rate</p>
              <p className="text-2xl font-bold">89%</p>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="h-3 w-3" />
                <span>+8%</span>
              </div>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Activity */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Weekly Activity</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="agents" fill="#3b82f6" name="Agent Sessions" />
                  <Bar dataKey="humans" fill="#8b5cf6" name="Human Sessions" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Resolution Distribution */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">
                Resolution Distribution
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={resolutionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(Number(percent) * 100).toFixed(0)}%`
                    }
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {resolutionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Response Time Trend */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">
              Average Response Time (seconds)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="avgTime"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Avg Response Time"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* AI Agent Performance */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">
                AI Agent Performance
              </h3>
              <div className="space-y-4">
                {agentPerformanceData.map((agent, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div>
                      <p className="font-medium">{agent.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {agent.sessions} sessions • Avg: {agent.avgResolution}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <Badge className="bg-green-100 text-green-800">
                          {agent.satisfaction} ⭐
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {agent.escalationRate} escalation
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Human Agent Performance */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">
                Human Agent Performance
              </h3>
              <div className="space-y-4">
                {humanAgentData.map((agent, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div>
                      <p className="font-medium">{agent.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {agent.specialization}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {agent.sessions} sessions • Avg: {agent.avgResolution}
                      </p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      {agent.satisfaction} ⭐
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">
              Collaboration Trends & Insights
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Peak Hours</h4>
                <p className="text-sm text-blue-800">
                  Highest activity between 12:00 PM - 4:00 PM with 180s average response time
                </p>
              </div>
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">Efficiency Improvement</h4>
                <p className="text-sm text-green-800">
                  AI-Human collaboration reduced resolution time by 35% compared to last month
                </p>
              </div>
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="font-medium text-purple-900 mb-2">Escalation Pattern</h4>
                <p className="text-sm text-purple-800">
                  Technical issues account for 45% of escalations to human agents
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}