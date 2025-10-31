import React from "react";
import AgentBuilder from "./AgentBuilder";

interface WorkflowBuilderProps {
  workflowId: string;
  workflowName: string;
  onBack?: () => void;
}

export default function WorkflowBuilder({ 
  workflowId, 
  workflowName, 
  onBack 
}: WorkflowBuilderProps) {
  console.log("WorkflowBuilder rendering with:", { workflowId, workflowName });
  
  return (
    <AgentBuilder
      isWorkflowMode={true}
      workflowName={workflowName}
      onBack={onBack}
      selectedTemplateId={workflowId}
    />
  );
}