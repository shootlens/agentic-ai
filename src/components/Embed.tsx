import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Database, BarChart3, Zap } from "lucide-react";

export default function Embed() {
  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Platform Integration</h1>
        <p className="text-muted-foreground">
          Embed agents into Rezolve.ai platform, Knowledge Management, and Analytics
        </p>
      </div>

      <Tabs defaultValue="platform" className="w-full">
        <TabsList>
          <TabsTrigger value="platform">Rezolve.ai Platform v2</TabsTrigger>
          <TabsTrigger value="km">Knowledge Management</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="platform" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Zap className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Rezolve.ai Platform v2 Integration
                </h3>
                <p className="text-muted-foreground">
                  Embed your AI agents directly into the Rezolve.ai platform for
                  seamless customer interactions
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Integration Status</h4>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">Connected</Badge>
                  <span className="text-sm text-muted-foreground">
                    Last synced: 5 minutes ago
                  </span>
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium mb-3">Embedded Agents</h4>
                <div className="space-y-2">
                  {["Support Agent", "Sales Agent", "HR Agent"].map((agent, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-white rounded border"
                    >
                      <span className="font-medium">{agent}</span>
                      <Badge variant="outline">Active</Badge>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Embed Code</h4>
                <pre className="bg-black text-green-400 p-4 rounded text-xs overflow-x-auto">
{`<script src="https://rezolve.ai/embed.js"></script>
<script>
  RezolveAI.init({
    apiKey: 'your-api-key',
    agents: ['support', 'sales', 'hr']
  });
</script>`}
                </pre>
                <Button variant="outline" size="sm" className="mt-2">
                  Copy Code
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="km" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Database className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Knowledge Management Integration
                </h3>
                <p className="text-muted-foreground">
                  Connect your agents to centralized knowledge bases and documentation
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium mb-3">Connected Knowledge Sources</h4>
                <div className="space-y-2">
                  {[
                    { name: "Product Documentation", items: 245 },
                    { name: "Support Articles", items: 189 },
                    { name: "Training Materials", items: 67 },
                  ].map((source, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-white rounded border"
                    >
                      <div>
                        <p className="font-medium">{source.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {source.items} documents
                        </p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Synced</Badge>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button>Sync Knowledge Base</Button>
                <Button variant="outline">Configure Sources</Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-orange-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Analytics Integration
                </h3>
                <p className="text-muted-foreground">
                  Track agent performance and user interactions with advanced analytics
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">
                    Total Interactions
                  </p>
                  <p className="text-2xl font-bold">12,456</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">
                    Avg Response Time
                  </p>
                  <p className="text-2xl font-bold">2.3s</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">
                    Success Rate
                  </p>
                  <p className="text-2xl font-bold">94%</p>
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Analytics Endpoints</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between p-2 bg-white rounded">
                    <code className="text-xs">GET /api/analytics/interactions</code>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white rounded">
                    <code className="text-xs">GET /api/analytics/performance</code>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white rounded">
                    <code className="text-xs">GET /api/analytics/sentiment</code>
                    <Badge variant="outline">Active</Badge>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button>View Full Analytics</Button>
                <Button variant="outline">Export Data</Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
