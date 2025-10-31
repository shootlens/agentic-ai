import React, { useState, useEffect } from "react";
import ComponentSidebar from "./builder/ComponentSidebar";
import FlowCanvas from "./builder/FlowCanvas";
import ConfigurationPanel from "./builder/ConfigurationPanel";
import PreviewPanel from "./builder/PreviewPanel";
import AgentSettingsPanel from "./builder/AgentSettingsPanel";
import AgentTemplates from "./AgentTemplates";
import AgentWizard from "./AgentWizard";
import LeftNavigation from "./LeftNavigation";
import { Button } from "@/components/ui/button";
import { Play, Save, Share, Settings, ArrowLeft } from "lucide-react";

interface Node {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: any;
}

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  icon: React.ReactNode;
  complexity: "Beginner" | "Intermediate" | "Advanced";
}

interface AgentBuilderProps {
  onNavigationCollapse?: (collapsed: boolean) => void;
  isWorkflowMode?: boolean;
  workflowName?: string;
  onBack?: () => void;
  selectedTemplateId?: string;
}

const AgentBuilder: React.FC<AgentBuilderProps> = ({
  onNavigationCollapse,
  isWorkflowMode = false,
  workflowName = "",
  onBack,
  selectedTemplateId: propSelectedTemplateId,
}) => {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [showSidebar, setShowSidebar] = useState(false); // Default closed
  const [showConfigPanel, setShowConfigPanel] = useState(false);
  const [showPreviewPanel, setShowPreviewPanel] = useState(false);
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
  const [showTemplates, setShowTemplates] = useState(!isWorkflowMode); // Don't show templates in workflow mode
  const [showWizard, setShowWizard] = useState(false);
  const [customAgents, setCustomAgents] = useState<any[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | undefined>(propSelectedTemplateId);
  const [currentAgentData, setCurrentAgentData] = useState<any>(null);
  const [flowNodes, setFlowNodes] = useState<Node[]>([]);
  const [isNavCollapsed, setIsNavCollapsed] = useState(false);

  // Update selectedTemplateId when prop changes
  useEffect(() => {
    if (propSelectedTemplateId) {
      setSelectedTemplateId(propSelectedTemplateId);
    }
  }, [propSelectedTemplateId]);

  const handleNodeSelect = (node: Node | null) => {
    setSelectedNode(node);
    // Don't automatically show config panel on node selection
    // setShowConfigPanel(node !== null);
  };

  const togglePreview = () => {
    setShowPreviewPanel(!showPreviewPanel);
  };

  const handleCreateNew = () => {
    setShowTemplates(false);
    setShowWizard(true);
    // Don't collapse navigation when entering wizard
  };

  const handleSelectTemplate = (template: Template) => {
    // Load the template flow and switch to builder view
    setShowTemplates(false);
    setShowWizard(false);
    // Don't show sidebar by default - keep it closed
    setSelectedTemplateId(template.id);
    
    // Collapse navigation when entering builder
    if (onNavigationCollapse) {
      onNavigationCollapse(true);
    }
  };

  const handleBackToTemplates = () => {
    if (isWorkflowMode && onBack) {
      onBack();
    } else {
      setShowTemplates(true);
      setShowWizard(false);
    }
  };

  const handleWizardComplete = (agentData: any) => {
    // Add the new agent to custom agents
    const newAgent = {
      id: `custom-${Date.now()}`,
      name: agentData.name,
      description: agentData.description,
      category: "Custom Agents",
      tags: [agentData.channel, "Custom"],
      icon: "🤖",
      complexity: "Custom" as const,
      data: agentData,
    };

    setCustomAgents([...customAgents, newAgent]);
    setShowWizard(false);
    setShowTemplates(true); // Go back to templates page

    // Don't collapse navigation when going back to templates
    if (onNavigationCollapse) {
      onNavigationCollapse(false);
    }
  };

  const handleDeploy = () => {
    // Create a new custom agent from the current template
    const deployedAgent = {
      id: `deployed-${Date.now()}`,
      name: "Major Incident Swarmer AI",
      description:
        "Deployed agent for major incident response and team coordination",
      category: "Custom Agents",
      tags: ["Incident Management", "Deployed"],
      icon: "🤖",
      complexity: "Advanced" as const,
      data: {
        name: "Major Incident Swarmer AI",
        description:
          "Deployed agent for major incident response and team coordination",
        channel: "Incident Management",
      },
    };

    setCustomAgents([...customAgents, deployedAgent]);

    // Show success message or redirect to templates
    setShowTemplates(true);

    // Don't collapse navigation when going back to templates
    if (onNavigationCollapse) {
      onNavigationCollapse(false);
    }
  };

  const handleSettingsClick = () => {
    setShowSettingsPanel(!showSettingsPanel);
  };

  const handleSettingsSave = (data: any) => {
    setCurrentAgentData(data);
    // You can add additional logic here to update the agent
  };

  const handleNodesUpdate = (nodes: Node[]) => {
    setFlowNodes(nodes);
  };

  // Render workflow builder directly if in workflow mode
  if (isWorkflowMode) {
    return (
      <div className="flex flex-col flex-1 h-full bg-background">
        {/* Header */}
        <div className="border-b p-4 flex items-center justify-between bg-background">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Workflows
            </Button>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-xl font-semibold">Workflow Builder: {workflowName}</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleSettingsClick}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={togglePreview}>
              <Play className="h-4 w-4 mr-2" />
              {showPreviewPanel ? "Hide Preview" : "Preview"}
            </Button>
            <Button size="sm" onClick={handleDeploy}>
              <Share className="h-4 w-4 mr-2" />
              Deploy
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Component Sidebar */}
          {showSidebar && <ComponentSidebar isWorkflowMode={true} />}

          {/* Flow Canvas */}
          <div className="flex-1 relative">
            <FlowCanvas
              onNodeSelect={handleNodeSelect}
              showSidebar={showSidebar}
              toggleSidebar={() => setShowSidebar(!showSidebar)}
              showConfigPanel={showConfigPanel}
              toggleConfigPanel={() => setShowConfigPanel(!showConfigPanel)}
              templateId={selectedTemplateId}
              onNodesUpdate={handleNodesUpdate}
            />
          </div>

          {/* Configuration Panel */}
          {showConfigPanel && (
            <div className="w-80">
              <ConfigurationPanel
                selectedComponent={
                  selectedNode
                    ? {
                        type: selectedNode.type,
                        name: selectedNode.data?.label || selectedNode.type,
                        id: selectedNode.id,
                        data: selectedNode.data,
                      }
                    : undefined
                }
                onClose={() => setShowConfigPanel(false)}
              />
            </div>
          )}

          {/* Preview Panel */}
          {showPreviewPanel && (
            <div className="w-96">
              <PreviewPanel onClose={() => setShowPreviewPanel(false)} />
            </div>
          )}

          {/* Settings Panel */}
          {showSettingsPanel && (
            <AgentSettingsPanel
              onClose={() => setShowSettingsPanel(false)}
              agentData={currentAgentData}
              onSave={handleSettingsSave}
              flowNodes={flowNodes}
            />
          )}
        </div>
      </div>
    );
  }

  if (showWizard) {
    return (
      <AgentWizard
        onBack={handleBackToTemplates}
        onComplete={handleWizardComplete}
      />
    );
  }

  if (showTemplates) {
    return (
      <AgentTemplates
        onCreateNew={handleCreateNew}
        onSelectTemplate={handleSelectTemplate}
        customAgents={customAgents}
      />
    );
  }

  return (
    <div className="flex flex-col flex-1 h-full bg-background">
      {/* Header */}
      <div className="border-b p-4 flex items-center justify-between bg-background">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBackToTemplates}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Templates
          </Button>
          <div className="h-6 w-px bg-border" />
          <h1 className="text-xl font-semibold">Agent Builder</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleSettingsClick}
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={togglePreview}>
            <Play className="h-4 w-4 mr-2" />
            {showPreviewPanel ? "Hide Preview" : "Preview"}
          </Button>
          <Button size="sm" onClick={handleDeploy}>
            <Share className="h-4 w-4 mr-2" />
            Deploy
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Component Sidebar */}
        {showSidebar && <ComponentSidebar />}

        {/* Flow Canvas */}
        <div className="flex-1 relative">
          <FlowCanvas
            onNodeSelect={handleNodeSelect}
            showSidebar={showSidebar}
            toggleSidebar={() => setShowSidebar(!showSidebar)}
            showConfigPanel={showConfigPanel}
            toggleConfigPanel={() => setShowConfigPanel(!showConfigPanel)}
            templateId={selectedTemplateId}
            onNodesUpdate={handleNodesUpdate}
          />
        </div>

        {/* Configuration Panel */}
        {showConfigPanel && (
          <div className="w-80">
            <ConfigurationPanel
              selectedComponent={
                selectedNode
                  ? {
                      type: selectedNode.type,
                      name: selectedNode.data?.label || selectedNode.type,
                      id: selectedNode.id,
                      data: selectedNode.data,
                    }
                  : undefined
              }
              onClose={() => setShowConfigPanel(false)}
            />
          </div>
        )}

        {/* Preview Panel */}
        {showPreviewPanel && (
          <div className="w-96">
            <PreviewPanel onClose={() => setShowPreviewPanel(false)} />
          </div>
        )}

        {/* Settings Panel */}
        {showSettingsPanel && (
          <AgentSettingsPanel
            onClose={() => setShowSettingsPanel(false)}
            agentData={currentAgentData}
            onSave={handleSettingsSave}
            flowNodes={flowNodes}
          />
        )}
      </div>
    </div>
  );
};

export default AgentBuilder;