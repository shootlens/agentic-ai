import React, { Suspense, useState } from "react";
import { Routes, Route } from "react-router-dom";
import AgentBuilder from "./components/AgentBuilder";
import Dashboard from "./components/Dashboard";
import AgentTools from "./components/AgentTools";
import Marketplace from "./components/Marketplace";
import Collaboration from "./components/Collaboration";
import Observability from "./components/Observability";
import LeftNavigation from "./components/LeftNavigation";
import AgentHome from "./components/home";
import Workflow from "./components/Workflow";
import WorkflowBuilder from "./components/WorkflowBuilder";
import AppManagement from "./components/AppManagement";
import Context from "./components/Context";
import Models from "./components/Models";
import CardDesigner from "./components/CardDesigner";
import Synonyms from "./components/Synonyms";
import Interactions from "./components/Interactions";
import CollaborationAnalytics from "./components/CollaborationAnalytics";
import InboundTools from "./components/InboundTools";
import Embed from "./components/Embed";

function App() {
  const [activeView, setActiveView] = useState("dashboard");
  const [navigationCollapsed, setNavigationCollapsed] = useState(false);
  const [currentView, setCurrentView] = useState("dashboard");
  const [currentWorkflowId, setCurrentWorkflowId] = useState("");
  const [currentWorkflowName, setCurrentWorkflowName] = useState("");
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | undefined>(undefined);
  const [workflowBuilderState, setWorkflowBuilderState] = useState<{
    isOpen: boolean;
    workflowId: string;
    workflowName: string;
  }>({ isOpen: false, workflowId: "", workflowName: "" });

  const handleOpenWorkflowBuilder = (workflowId: string, workflowName: string) => {
    // Map workflow names to template IDs
    const workflowTemplateMap: { [key: string]: string } = {
      "Customer Onboarding Flow": "customer-onboarding",
      "Support Ticket Routing": "support-ticket-routing",
      "Invoice Processing": "invoice-processing",
      "Incident and Major Problem Detection": "problem-major-incident-detection-agent",
    };

    const templateId = workflowTemplateMap[workflowName] || undefined;
    setCurrentWorkflowId(workflowId);
    setCurrentWorkflowName(workflowName);
    setSelectedTemplateId(templateId);
    setWorkflowBuilderState({ isOpen: true, workflowId, workflowName });
    setActiveView("workflow-builder");
  };

  const handleCloseWorkflowBuilder = () => {
    setWorkflowBuilderState({ isOpen: false, workflowId: "", workflowName: "" });
    setActiveView("workflow");
  };

  const renderContent = () => {
    // If workflow builder is open, show it
    if (workflowBuilderState.isOpen) {
      return (
        <WorkflowBuilder
          workflowId={workflowBuilderState.workflowId}
          workflowName={workflowBuilderState.workflowName}
          onBack={handleCloseWorkflowBuilder}
          // templateId={selectedTemplateId}
        />
      );
    }

    switch (activeView) {
      case "dashboard":
        return <Dashboard />;
      case "agents":
        return <AgentBuilder onNavigationCollapse={setNavigationCollapsed} />;
      case "workflow":
        return <Workflow onCreateWorkflow={() => setActiveView("agents")} onOpenWorkflowBuilder={handleOpenWorkflowBuilder} />;
      case "app":
        return <AppManagement />;
      case "outbound":
        return <AgentTools />;
      case "inbound":
        return <InboundTools />;
      case "context":
        return <Context />;
      case "models":
        return <Models />;
      case "card":
        return <CardDesigner />;
      case "synonyms":
        return <Synonyms />;
      case "collaboration":
        return <Collaboration />;
      case "interactions":
        return <Interactions />;
      case "analytics":
        return <CollaborationAnalytics />;
      case "embed":
        return <Embed />;
      case "observability":
        return <Observability />;
      case "marketplace":
        return <Marketplace />;
      case "home":
        return <AgentHome />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen">
          <p>Loading...</p>
        </div>
      }
    >
      <Routes>
        {/* Main application route */}
        <Route path="/*" element={
          <div className="flex h-screen bg-background overflow-hidden">
            {!workflowBuilderState.isOpen && (
              <LeftNavigation
                activeView={activeView}
                onViewChange={setActiveView}
                isCollapsed={navigationCollapsed}
                onToggleCollapse={() => setNavigationCollapsed(!navigationCollapsed)}
              />
            )}
            <div className="flex-1 overflow-auto">{renderContent()}</div>
          </div>
        } />
      </Routes>
    </Suspense>
  );
}

export default App;