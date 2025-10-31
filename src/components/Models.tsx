import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, EyeOff, Copy, Check, Plus, Trash2, Settings, TrendingUp } from "lucide-react";

export default function Models() {
  const [showApiKey, setShowApiKey] = useState<{ [key: string]: boolean }>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const modelProviders = [
    {
      id: "openai",
      name: "OpenAI",
      logo: "🤖",
      models: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo"],
      apiKey: "sk-proj-abc123xyz789...",
      enabled: true,
      defaultModel: "gpt-4o",
      usage: "12.4K requests",
      cost: "$124.50",
    },
    {
      id: "anthropic",
      name: "Anthropic",
      logo: "🧠",
      models: ["claude-3-opus", "claude-3-sonnet", "claude-3-haiku"],
      apiKey: "sk-ant-api03-xyz...",
      enabled: true,
      defaultModel: "claude-3-sonnet",
      usage: "8.9K requests",
      cost: "$89.20",
    },
    {
      id: "google",
      name: "Google AI",
      logo: "🔍",
      models: ["gemini-pro", "gemini-pro-vision", "gemini-ultra"],
      apiKey: "AIzaSyD...",
      enabled: false,
      defaultModel: "gemini-pro",
      usage: "0 requests",
      cost: "$0.00",
    },
    {
      id: "azure",
      name: "Azure OpenAI",
      logo: "☁️",
      models: ["gpt-4", "gpt-35-turbo"],
      apiKey: "azure-key-...",
      enabled: false,
      defaultModel: "gpt-4",
      usage: "0 requests",
      cost: "$0.00",
    },
  ];

  const toggleApiKeyVisibility = (id: string) => {
    setShowApiKey((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyApiKey = (key: string, id: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Model Settings</h1>
          <p className="text-muted-foreground">
            Configure AI model providers and API keys
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Provider
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Requests</p>
            <p className="text-2xl font-bold">21.3K</p>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+18%</span>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Cost</p>
            <p className="text-2xl font-bold">$213.70</p>
            <p className="text-xs text-muted-foreground">This month</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Active Providers</p>
            <p className="text-2xl font-bold">2</p>
            <p className="text-xs text-muted-foreground">Out of 4</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Avg Response Time</p>
            <p className="text-2xl font-bold">1.2s</p>
            <p className="text-xs text-muted-foreground">Across all models</p>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="providers" className="w-full">
        <TabsList>
          <TabsTrigger value="providers">Providers</TabsTrigger>
          <TabsTrigger value="defaults">Default Settings</TabsTrigger>
          <TabsTrigger value="usage">Usage & Limits</TabsTrigger>
        </TabsList>

        <TabsContent value="providers" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {modelProviders.map((provider) => (
              <Card key={provider.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-6">
                  {/* Provider Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{provider.logo}</div>
                      <div>
                        <h3 className="text-xl font-semibold">{provider.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {provider.models.length} models available
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Switch checked={provider.enabled} />
                      <Badge
                        variant={provider.enabled ? "default" : "secondary"}
                        className={
                          provider.enabled
                            ? "bg-green-100 text-green-800"
                            : ""
                        }
                      >
                        {provider.enabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                  </div>

                  {/* Usage Stats */}
                  {provider.enabled && (
                    <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground">Usage (30d)</p>
                        <p className="text-lg font-semibold">{provider.usage}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Cost (30d)</p>
                        <p className="text-lg font-semibold">{provider.cost}</p>
                      </div>
                    </div>
                  )}

                  {/* API Key */}
                  <div className="space-y-2">
                    <Label>API Key</Label>
                    <div className="relative">
                      <Input
                        type={showApiKey[provider.id] ? "text" : "password"}
                        value={provider.apiKey}
                        className="pr-20"
                        readOnly
                      />
                      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => toggleApiKeyVisibility(provider.id)}
                        >
                          {showApiKey[provider.id] ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => copyApiKey(provider.apiKey, provider.id)}
                        >
                          {copiedKey === provider.id ? (
                            <Check className="h-4 w-4 text-green-600" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Default Model */}
                  <div className="space-y-2">
                    <Label>Default Model</Label>
                    <Select defaultValue={provider.defaultModel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {provider.models.map((model) => (
                          <SelectItem key={model} value={model}>
                            {model}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Available Models */}
                  <div className="space-y-2">
                    <Label>Available Models</Label>
                    <div className="flex flex-wrap gap-2">
                      {provider.models.map((model) => (
                        <Badge key={model} variant="outline">
                          {model}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t">
                    <Button variant="outline" size="sm">
                      <Settings className="h-4 w-4 mr-2" />
                      Configure
                    </Button>
                    <Button variant="outline" size="sm">
                      Test Connection
                    </Button>
                    <Button variant="outline" size="sm" className="ml-auto text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="defaults" className="space-y-6">
          <Card className="p-6 space-y-6">
            <div className="space-y-2">
              <Label>Default Temperature</Label>
              <Input type="number" defaultValue="0.7" step="0.1" min="0" max="2" />
              <p className="text-xs text-muted-foreground">
                Controls randomness in responses (0-2)
              </p>
            </div>

            <div className="space-y-2">
              <Label>Default Max Tokens</Label>
              <Input type="number" defaultValue="2048" />
              <p className="text-xs text-muted-foreground">
                Maximum length of generated responses
              </p>
            </div>

            <div className="space-y-2">
              <Label>Default Top P</Label>
              <Input type="number" defaultValue="1" step="0.1" min="0" max="1" />
              <p className="text-xs text-muted-foreground">
                Nucleus sampling parameter (0-1)
              </p>
            </div>

            <Button>Save Defaults</Button>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Usage Statistics</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Requests</p>
                  <p className="text-2xl font-bold">21,347</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Tokens</p>
                  <p className="text-2xl font-bold">3.2M</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Estimated Cost</p>
                  <p className="text-2xl font-bold">$213.70</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Provider Breakdown</h3>
            <div className="space-y-4">
              {modelProviders.filter(p => p.enabled).map((provider) => (
                <div key={provider.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{provider.logo}</div>
                    <div>
                      <p className="font-medium">{provider.name}</p>
                      <p className="text-sm text-muted-foreground">{provider.usage}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{provider.cost}</p>
                    <p className="text-xs text-muted-foreground">This month</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}