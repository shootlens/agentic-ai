import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X, Plus, Bot, MessageSquare, Settings, Wrench, Zap } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface AgentSettingsPanelProps {
  onClose: () => void;
  agentData?: any;
  onSave?: (data: any) => void;
  flowNodes?: any[]; // Add flowNodes prop to receive nodes from canvas
}

const AgentSettingsPanel: React.FC<AgentSettingsPanelProps> = ({
  onClose,
  agentData: initialData,
  onSave,
  flowNodes = [], // Default to empty array
}) => {
  const [agentData, setAgentData] = useState(
    initialData || {
      name: "",
      description: "",
      outcome: "",
      channel: "",
      inputs: [],
      outputs: [],
      enabledTools: [],
      systemPrompt: "",
      userPromptTemplate: "",
      additionalInstructions: "",
      memoryEnabled: false,
      memorySize: 1000,
      temperature: 0.7,
      maxTokens: 2000,
    }
  );

  const [toolsEnabled, setToolsEnabled] = useState(
    agentData.enabledTools.length > 0
  );

  const channels = [
    { value: "teams", label: "Microsoft Teams" },
    { value: "slack", label: "Slack" },
    { value: "web", label: "Web Chat" },
    { value: "http-api", label: "HTTP API" },
    { value: "discord", label: "Discord" },
    { value: "whatsapp", label: "WhatsApp" },
  ];

  const availableTools = [
    { id: "ai-ml", name: "AI/ML" },
    { id: "anthropic", name: "Anthropic" },
    { id: "agentql", name: "AgentQL" },
    { id: "amazon", name: "Amazon" },
    { id: "apify", name: "Apify" },
    { id: "azure", name: "Azure" },
    { id: "bing", name: "Bing" },
    { id: "email-sender", name: "Email Sender" },
    { id: "slack-integration", name: "Slack Integration" },
    { id: "rest-api-client", name: "REST API Client" },
    { id: "database-query", name: "Database Query" },
    { id: "web-scraper", name: "Web Scraper" },
    { id: "pdf-generator", name: "PDF Generator" },
    { id: "mcp-filesystem", name: "Filesystem MCP" },
    { id: "mcp-database", name: "Database MCP" },
    { id: "confluence", name: "Confluence" },
    { id: "sharepoint", name: "SharePoint" },
    { id: "salesforce-crm", name: "Salesforce CRM" },
    { id: "postgresql", name: "PostgreSQL" },
    { id: "ms-teams-slack", name: "MS Teams / Slack" },
    { id: "observe", name: "Observe" },
  ];

  const inputTypes = [
    { value: "text", label: "Text" },
    { value: "number", label: "Number" },
    { value: "email", label: "Email" },
    { value: "url", label: "URL" },
    { value: "file", label: "File" },
    { value: "date", label: "Date" },
  ];

  const outputTypes = [
    { value: "text", label: "Text" },
    { value: "json", label: "JSON" },
    { value: "html", label: "HTML" },
    { value: "markdown", label: "Markdown" },
    { value: "file", label: "File" },
  ];

  // Detect tools from flow canvas
  useEffect(() => {
    if (flowNodes && flowNodes.length > 0) {
      const toolsInFlow: string[] = [];
      
      flowNodes.forEach((node: any) => {
        // Map node types to tool IDs
        const toolMapping: { [key: string]: string } = {
          'webhook': 'webhook',
          'confluence': 'confluence',
          'sharepoint': 'sharepoint',
          'salesforce-crm': 'salesforce-crm',
          'postgresql': 'postgresql',
          'ms-teams-slack': 'ms-teams-slack',
          'observe': 'observe',
        };
        
        if (toolMapping[node.type]) {
          toolsInFlow.push(toolMapping[node.type]);
        }
      });
      
      // Update enabled tools with tools found in flow
      if (toolsInFlow.length > 0) {
        setAgentData((prev: any) => ({
          ...prev,
          enabledTools: [...new Set([...prev.enabledTools, ...toolsInFlow])],
        }));
        setToolsEnabled(true);
      }
    }
  }, [flowNodes]);

  const addInput = () => {
    const newInput = {
      id: `input-${Date.now()}`,
      label: "",
      type: "text",
      description: "",
    };
    setAgentData({
      ...agentData,
      inputs: [...agentData.inputs, newInput],
    });
  };

  const removeInput = (id: string) => {
    setAgentData({
      ...agentData,
      inputs: agentData.inputs.filter((input: any) => input.id !== id),
    });
  };

  const updateInput = (id: string, field: string, value: string) => {
    setAgentData({
      ...agentData,
      inputs: agentData.inputs.map((input: any) =>
        input.id === id ? { ...input, [field]: value } : input
      ),
    });
  };

  const addOutput = () => {
    const newOutput = {
      id: `output-${Date.now()}`,
      label: "",
      type: "text",
      description: "",
    };
    setAgentData({
      ...agentData,
      outputs: [...agentData.outputs, newOutput],
    });
  };

  const removeOutput = (id: string) => {
    setAgentData({
      ...agentData,
      outputs: agentData.outputs.filter((output: any) => output.id !== id),
    });
  };

  const updateOutput = (id: string, field: string, value: string) => {
    setAgentData({
      ...agentData,
      outputs: agentData.outputs.map((output: any) =>
        output.id === id ? { ...output, [field]: value } : output
      ),
    });
  };

  const toggleTool = (toolId: string) => {
    const isEnabled = agentData.enabledTools.includes(toolId);
    if (isEnabled) {
      setAgentData({
        ...agentData,
        enabledTools: agentData.enabledTools.filter((id: string) => id !== toolId),
      });
    } else {
      setAgentData({
        ...agentData,
        enabledTools: [...agentData.enabledTools, toolId],
      });
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave(agentData);
    }
    onClose();
  };

  return (
    <div className="w-[500px] h-full bg-background border-l flex flex-col">
      {/* Header */}
      <div className="border-b p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          <h2 className="text-lg font-semibold">Agent Settings</h2>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Tabs Content */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-4">
              <TabsTrigger value="basic" className="text-xs">
                <Bot className="h-3 w-3 mr-1" />
                Basic
              </TabsTrigger>
              <TabsTrigger value="io" className="text-xs">
                <MessageSquare className="h-3 w-3 mr-1" />
                I/O
              </TabsTrigger>
              <TabsTrigger value="prompt" className="text-xs">
                <Settings className="h-3 w-3 mr-1" />
                Prompt
              </TabsTrigger>
              <TabsTrigger value="context" className="text-xs">
                <Wrench className="h-3 w-3 mr-1" />
                Context
              </TabsTrigger>
              <TabsTrigger value="deploy" className="text-xs">
                <Zap className="h-3 w-3 mr-1" />
                Deploy
              </TabsTrigger>
            </TabsList>

            {/* Basic Information */}
            <TabsContent value="basic" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="agent-name">Agent Name</Label>
                <Input
                  id="agent-name"
                  placeholder="Enter agent name"
                  value={agentData.name}
                  onChange={(e) =>
                    setAgentData({ ...agentData, name: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="agent-description">Description</Label>
                <Textarea
                  id="agent-description"
                  placeholder="Describe what your agent does"
                  value={agentData.description}
                  onChange={(e) =>
                    setAgentData({ ...agentData, description: e.target.value })
                  }
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="agent-outcome">Expected Outcome</Label>
                <Textarea
                  id="agent-outcome"
                  placeholder="What should this agent accomplish?"
                  value={agentData.outcome}
                  onChange={(e) =>
                    setAgentData({ ...agentData, outcome: e.target.value })
                  }
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deployment-channel">Deployment Channel</Label>
                <Select
                  value={agentData.channel}
                  onValueChange={(value) =>
                    setAgentData({ ...agentData, channel: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select deployment channel" />
                  </SelectTrigger>
                  <SelectContent>
                    {channels.map((channel) => (
                      <SelectItem key={channel.value} value={channel.value}>
                        {channel.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            {/* Input & Output */}
            <TabsContent value="io" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium">Input Fields</h3>
                  <Button onClick={addInput} size="sm" variant="outline">
                    <Plus className="h-3 w-3 mr-1" />
                    Add
                  </Button>
                </div>

                {agentData.inputs.map((input: any) => (
                  <Card key={input.id} className="p-3">
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <Label className="text-xs">Label</Label>
                          <Input
                            placeholder="Input label"
                            value={input.label}
                            onChange={(e) =>
                              updateInput(input.id, "label", e.target.value)
                            }
                            className="h-8"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Type</Label>
                          <Select
                            value={input.type}
                            onValueChange={(value) =>
                              updateInput(input.id, "type", value)
                            }
                          >
                            <SelectTrigger className="h-8">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {inputTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">Description</Label>
                        <Input
                          placeholder="Input description"
                          value={input.description}
                          onChange={(e) =>
                            updateInput(input.id, "description", e.target.value)
                          }
                          className="h-8"
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeInput(input.id)}
                        className="w-full h-7"
                      >
                        <X className="h-3 w-3 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </Card>
                ))}

                <div className="space-y-3 pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium">Output Fields</h3>
                    <Button onClick={addOutput} size="sm" variant="outline">
                      <Plus className="h-3 w-3 mr-1" />
                      Add
                    </Button>
                  </div>

                  {agentData.outputs.map((output: any) => (
                    <Card key={output.id} className="p-3">
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <Label className="text-xs">Label</Label>
                            <Input
                              placeholder="Output label"
                              value={output.label}
                              onChange={(e) =>
                                updateOutput(output.id, "label", e.target.value)
                              }
                              className="h-8"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Type</Label>
                            <Select
                              value={output.type}
                              onValueChange={(value) =>
                                updateOutput(output.id, "type", value)
                              }
                            >
                              <SelectTrigger className="h-8">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {outputTypes.map((type) => (
                                  <SelectItem key={type.value} value={type.value}>
                                    {type.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Description</Label>
                          <Input
                            placeholder="Output description"
                            value={output.description}
                            onChange={(e) =>
                              updateOutput(output.id, "description", e.target.value)
                            }
                            className="h-8"
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeOutput(output.id)}
                          className="w-full h-7"
                        >
                          <X className="h-3 w-3 mr-1" />
                          Remove
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="space-y-3 pt-4 border-t">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={toolsEnabled}
                      onCheckedChange={setToolsEnabled}
                    />
                    <Label className="text-sm">Enable Tools</Label>
                  </div>

                  {toolsEnabled && (
                    <Card className="p-3">
                      <h4 className="text-xs font-medium mb-2">Available Tools</h4>
                      <ScrollArea className="h-[200px]">
                        <div className="space-y-2 pr-3">
                          {availableTools.map((tool) => (
                            <div
                              key={tool.id}
                              className="flex items-center space-x-2"
                            >
                              <Switch
                                checked={agentData.enabledTools.includes(tool.id)}
                                onCheckedChange={() => toggleTool(tool.id)}
                              />
                              <Label className="text-xs">{tool.name}</Label>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Prompt & Instructions */}
            <TabsContent value="prompt" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="system-prompt">System Prompt</Label>
                <Textarea
                  id="system-prompt"
                  placeholder="You are a helpful assistant that..."
                  value={agentData.systemPrompt}
                  onChange={(e) =>
                    setAgentData({ ...agentData, systemPrompt: e.target.value })
                  }
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="user-prompt-template">User Prompt Template</Label>
                <Textarea
                  id="user-prompt-template"
                  placeholder="Template for user prompts with variables like {input}"
                  value={agentData.userPromptTemplate}
                  onChange={(e) =>
                    setAgentData({
                      ...agentData,
                      userPromptTemplate: e.target.value,
                    })
                  }
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="additional-instructions">
                  Additional Instructions
                </Label>
                <Textarea
                  id="additional-instructions"
                  placeholder="Any additional instructions or constraints"
                  value={agentData.additionalInstructions}
                  onChange={(e) =>
                    setAgentData({
                      ...agentData,
                      additionalInstructions: e.target.value,
                    })
                  }
                  rows={3}
                />
              </div>
            </TabsContent>

            {/* Context & Memory */}
            <TabsContent value="context" className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={agentData.memoryEnabled}
                  onCheckedChange={(checked) =>
                    setAgentData({ ...agentData, memoryEnabled: checked })
                  }
                />
                <Label>Enable Memory</Label>
              </div>

              {agentData.memoryEnabled && (
                <div className="space-y-2">
                  <Label htmlFor="memory-size">Memory Size (tokens)</Label>
                  <Input
                    id="memory-size"
                    type="number"
                    placeholder="1000"
                    value={agentData.memorySize}
                    onChange={(e) =>
                      setAgentData({
                        ...agentData,
                        memorySize: parseInt(e.target.value) || 1000,
                      })
                    }
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="temperature">Temperature</Label>
                <Input
                  id="temperature"
                  type="number"
                  step="0.1"
                  min="0"
                  max="2"
                  placeholder="0.7"
                  value={agentData.temperature}
                  onChange={(e) =>
                    setAgentData({
                      ...agentData,
                      temperature: parseFloat(e.target.value) || 0.7,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="max-tokens">Max Tokens</Label>
                <Input
                  id="max-tokens"
                  type="number"
                  placeholder="2000"
                  value={agentData.maxTokens}
                  onChange={(e) =>
                    setAgentData({
                      ...agentData,
                      maxTokens: parseInt(e.target.value) || 2000,
                    })
                  }
                />
              </div>
            </TabsContent>

            {/* Publish & Deploy */}
            <TabsContent value="deploy" className="space-y-4">
              <div className="bg-muted/50 p-3 rounded-lg space-y-3">
                <h3 className="text-sm font-medium">Agent Summary</h3>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-medium">Name:</span>{" "}
                    {agentData.name || "Not specified"}
                  </div>
                  <div>
                    <span className="font-medium">Channel:</span>{" "}
                    {channels.find((c) => c.value === agentData.channel)?.label ||
                      "Not specified"}
                  </div>
                  <div>
                    <span className="font-medium">Description:</span>{" "}
                    {agentData.description || "Not specified"}
                  </div>
                  <div>
                    <span className="font-medium">Inputs:</span>{" "}
                    {agentData.inputs.length} configured
                  </div>
                  <div>
                    <span className="font-medium">Outputs:</span>{" "}
                    {agentData.outputs.length} configured
                  </div>
                  <div>
                    <span className="font-medium">Tools:</span>{" "}
                    {agentData.enabledTools.length} enabled
                  </div>
                  <div>
                    <span className="font-medium">Memory:</span>{" "}
                    {agentData.memoryEnabled ? "Enabled" : "Disabled"}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-medium">Deployment Options</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Switch defaultChecked />
                    <Label className="text-xs">Auto-deploy after creation</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch />
                    <Label className="text-xs">Enable monitoring and analytics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch />
                    <Label className="text-xs">Send deployment notifications</Label>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="border-t p-4 flex items-center justify-between">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSave}>Save Changes</Button>
      </div>
    </div>
  );
};

export default AgentSettingsPanel;