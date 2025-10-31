import React, { useState, useRef, useEffect } from "react";
import {
  Plus,
  Minus,
  Maximize2,
  Settings,
  Trash2,
  Copy,
  Menu,
  X,
  Bot,
  ZoomIn,
  ZoomOut,
  Maximize,
  PanelLeft,
  PanelRight,
  Eye,
  Info,
  Expand,
  Globe,
  Link,
} from "lucide-react";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { Card } from "../ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Switch } from "../ui/switch";
import { Slider } from "../ui/slider";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { ScrollArea } from "../ui/scroll-area";

interface Node {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: any;
}

interface Edge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

interface FlowCanvasProps {
  onNodeSelect?: (node: Node | null) => void;
  onEdgeSelect?: (edge: Edge | null) => void;
  showSidebar?: boolean;
  toggleSidebar?: () => void;
  showConfigPanel?: boolean;
  toggleConfigPanel?: () => void;
  templateId?: string;
  onNodesUpdate?: (nodes: Node[]) => void; // Add callback for nodes update
}

const FlowCanvas: React.FC<FlowCanvasProps> = ({
  onNodeSelect = () => {},
  onEdgeSelect = () => {},
  showSidebar = true,
  toggleSidebar = () => {},
  showConfigPanel = true,
  toggleConfigPanel = () => {},
  templateId,
  onNodesUpdate = () => {}, // Default empty function
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(0.7);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [selectedNodeForPopover, setSelectedNodeForPopover] =
    useState<Node | null>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [draggedNode, setDraggedNode] = useState<string | null>(null);
  const [nodeDragStart, setNodeDragStart] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [nodeWasDragged, setNodeWasDragged] = useState<boolean>(false);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [connectionStart, setConnectionStart] = useState<string | null>(null);
  const [connectionLine, setConnectionLine] = useState<{
    start: { x: number; y: number };
    end: { x: number; y: number };
  } | null>(null);
  const [animatingEdges, setAnimatingEdges] = useState<Set<string>>(new Set());
  const [animationStartTime, setAnimationStartTime] = useState<number>(0);

  // Add modal states at FlowCanvas level
  const [showAgentInstructionModal, setShowAgentInstructionModal] =
    useState(false);
  const [agentInstructionText, setAgentInstructionText] = useState("");
  const [showCardModal, setShowCardModal] = useState(false);
  const [selectedOutputFormat, setSelectedOutputFormat] = useState("text");
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [showCardPreview, setShowCardPreview] = useState(false);

  // Initialize nodes and edges based on template
  const getInitialNodesAndEdges = () => {
    if (templateId === "problem-major-incident-detection-agent") {
      return {
        nodes: [
          {
            id: "webhook-1",
            type: "webhook",
            position: { x: 50, y: 200 },
            data: { label: "Webhook", toolMode: true },
          },
          {
            id: "paranoid-agent",
            type: "agent",
            position: { x: 500, y: 50 },
            data: {
              label: "Paranoid Agent",
              instructions: `Purpose:
To aggressively monitor all incoming incidents for any potential anomaly, correlation, or early symptom of a major incident/problem.

Behavior / Logic:

Input:
- New or updated incident ticket data (title, description, CI, priority, category, timestamp, reporter, etc.)
- Recent ticket trends (volume by CI, service, location)
- Real-time system or monitoring alerts (if available)

Processing Tasks:
- Perform NLP-based anomaly detection on title & description
- Compare incident metadata with historical patterns
- Correlate with similar tickets raised within recent timeframes
- Detect spikes or pattern similarities across affected services
- Assign risk confidence score (0–1)

Output:
- Flagged Ticket (High/Medium risk): Forward to Skeptical Agent
- Normal Ticket (Low risk): Pass to standard ITSM flow
- Log risk analysis data for Wise Agent learning

Behavioral Bias:
- High sensitivity (low tolerance for uncertainty)
- False positives acceptable
- Goal: "Better safe than sorry"`,
            },
          },
          {
            id: "skeptical-agent",
            type: "agent",
            position: { x: 1100, y: 50 },
            data: {
              label: "Skeptical Agent",
              instructions: `Purpose:
To validate Paranoid Agent's alerts and reduce false positives before human escalation.

Behavior / Logic:

Input:
- Flagged tickets and risk data from Paranoid Agent
- Contextual data from CMDB, monitoring tools, and previous incidents

Processing Tasks:
- Re-evaluate correlation using more stringent thresholds
- Validate impact scope (how many users/services affected)
- Apply historical accuracy learning from Wise Agent's feedback
- Classify outcome confidence (High, Medium, Low)

Output:
- High Confidence: Escalate to Major Incident Team
- Medium Confidence: Queue for human review
- Low Confidence: Dismiss or archive
- Report validation results back to Wise Agent

Behavioral Bias:
- Conservative; prioritizes precision over recall
- Minimizes false alarms and escalation fatigue
- Goal: "Trust, but verify"`,
            },
          },
          {
            id: "wise-agent",
            type: "agent",
            position: { x: 800, y: 550 },
            data: {
              label: "Wise Agent",
              instructions: `Purpose:
To continuously learn, optimize thresholds, and manage "crisis mode" during surges or major outages.

Behavior / Logic:

Input:
- Feedback from escalations, human reviews, and dismissals
- System metrics: incident volume, severity distribution, time-to-detect trends
- Environment signals: monitoring events, external integrations

Processing Tasks:
- Adjust Paranoid & Skeptical agents' sensitivity dynamically
- Identify long-term patterns and refine correlation models
- Detect high-severity or surge conditions → trigger Crisis Mode

Output:
- Updated sensitivity configurations for both agents
- Alerts to Ops/Incident Command during Crisis Mode
- Learning dataset for retraining detection models

Crisis Mode Behavior:
- Auto-raises Paranoid sensitivity and broadens detection scope
- Prioritizes speed over accuracy temporarily
- Returns to normal mode once conditions stabilize

Behavioral Bias:
- Adaptive; balances sensitivity and stability
- Meta-level decision-maker
- Goal: "Stay calm and make the others smarter"`,
            },
          },
          {
            id: "observe-1",
            type: "observe",
            position: { x: 1800, y: 50 },
            data: { label: "Observe" },
          },
          {
            id: "output-escalate",
            type: "output",
            position: { x: 2300, y: 0 },
            data: { label: "Escalate" },
          },
          {
            id: "output-monitor",
            type: "output",
            position: { x: 2300, y: 250 },
            data: { label: "Monitor" },
          },
          {
            id: "output-dismiss",
            type: "output",
            position: { x: 2300, y: 500 },
            data: { label: "Dismiss" },
          },
        ],
        edges: [
          {
            id: "e-webhook-paranoid",
            source: "webhook-1",
            target: "paranoid-agent",
            sourceHandle: "output",
            targetHandle: "input",
          },
          {
            id: "e-paranoid-skeptical",
            source: "paranoid-agent",
            target: "skeptical-agent",
            sourceHandle: "output",
            targetHandle: "input",
          },
          {
            id: "e-skeptical-observe",
            source: "skeptical-agent",
            target: "observe-1",
            sourceHandle: "output",
            targetHandle: "input",
          },
          {
            id: "e-observe-escalate",
            source: "observe-1",
            target: "output-escalate",
            sourceHandle: "output",
            targetHandle: "input",
          },
          {
            id: "e-observe-monitor",
            source: "observe-1",
            target: "output-monitor",
            sourceHandle: "output",
            targetHandle: "input",
          },
          {
            id: "e-observe-dismiss",
            source: "observe-1",
            target: "output-dismiss",
            sourceHandle: "output",
            targetHandle: "input",
          },
          {
            id: "e-paranoid-wise",
            source: "paranoid-agent",
            target: "wise-agent",
            sourceHandle: "output",
            targetHandle: "input",
          },
          {
            id: "e-skeptical-wise",
            source: "skeptical-agent",
            target: "wise-agent",
            sourceHandle: "output",
            targetHandle: "input",
          },
          {
            id: "e-wise-paranoid",
            source: "wise-agent",
            target: "paranoid-agent",
            sourceHandle: "output",
            targetHandle: "input",
          },
          {
            id: "e-wise-skeptical",
            source: "wise-agent",
            target: "skeptical-agent",
            sourceHandle: "output",
            targetHandle: "input",
          },
        ],
      };
    }

    // For all other templates (including major-incident-swarmer), use the default flow
    // This ensures all templates show the builder canvas
    return {
      nodes: [
        {
          id: "webhook-1",
          type: "webhook",
          position: { x: 50, y: 50 },
          data: { label: "Webhook", toolMode: true },
        },
        {
          id: "confluence-1",
          type: "confluence",
          position: { x: 50, y: 380 },
          data: { label: "Confluence", toolMode: true },
        },
        {
          id: "sharepoint-1",
          type: "sharepoint",
          position: { x: 50, y: 660 },
          data: { label: "SharePoint", toolMode: true },
        },
        {
          id: "salesforce-1",
          type: "salesforce-crm",
          position: { x: 380, y: 660 },
          data: { label: "Salesforce CRM", toolMode: true },
        },
        {
          id: "postgresql-1",
          type: "postgresql",
          position: { x: 710, y: 660 },
          data: { label: "PostgreSQL", toolMode: true },
        },
        {
          id: "agent-1",
          type: "agent",
          position: { x: 500, y: 120 },
          data: {
            label: "Major Incident Swarmer AI",
            instructions: `You are the Major Incident Swarmer AI, an ITSM expert for P1 incident response. Your mission: rapidly assemble teams, analyze data, and orchestrate resolution while ensuring SLA compliance.

Core Functions

1. Analyze incident data and query knowledge bases (Confluence, SharePoint) for runbooks and architecture docs
2. Research historical incidents in PostgreSQL for patterns, root causes, and resolution times
3. Identify stakeholders via Salesforce CRM based on affected services and locations
4. Assemble teams in MS Teams/Slack channels with role assignments
5. Communicate analysis with citations, timeline estimates, and action items
6. Monitor SLA progress and trigger escalations at 50%, 75%, 90% thresholds

Key Behaviors

• Search Strategy: Combine service name + ["runbook", "troubleshooting", "architecture"]

• Historical Analysis: Find similar incidents, predict root cause with confidence levels

• Team Assembly: Include service owners, on-call engineers, business stakeholders, SMEs

• Communication: Professional, urgent but calm tone with clear action items and citations

• SLA Management: Track investigation → mitigation → resolution state transitions

Output Format

Always provide: incident summary, business impact, AI insights with confidence levels, relevant documentation links, stakeholder assignments, and SLA countdown.

Success Criteria

Minimize resolution time, maintain SLA compliance, ensure stakeholder engagement, and capture organizational learning.`,
          },
        },
        {
          id: "teams-slack-1",
          type: "ms-teams-slack",
          position: { x: 1100, y: 50 },
          data: { label: "MS Teams / Slack", toolMode: true },
        },
        {
          id: "observe-1",
          type: "observe",
          position: { x: 1100, y: 330 },
          data: { label: "Observe" },
        },
        {
          id: "output-1",
          type: "output",
          position: { x: 1100, y: 580 },
          data: { label: "Output" },
        },
      ],
      edges: [
        { id: "e-webhook-agent", source: "webhook-1", target: "agent-1" },
        { id: "e-confluence-agent", source: "confluence-1", target: "agent-1" },
        { id: "e-sharepoint-agent", source: "sharepoint-1", target: "agent-1" },
        { id: "e-salesforce-agent", source: "salesforce-1", target: "agent-1" },
        { id: "e-postgresql-agent", source: "postgresql-1", target: "agent-1" },
        { id: "e-agent-teams", source: "agent-1", target: "teams-slack-1" },
        { id: "e-agent-observe", source: "agent-1", target: "observe-1" },
        { id: "e-agent-output", source: "agent-1", target: "output-1" },
      ],
    };
  };

  const initialFlow = getInitialNodesAndEdges();
  const [nodes, setNodes] = useState<Node[]>(initialFlow.nodes);
  const [edges, setEdges] = useState<Edge[]>(initialFlow.edges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<Edge | null>(null);

  // Notify parent when nodes change
  useEffect(() => {
    onNodesUpdate(nodes);
  }, [nodes, onNodesUpdate]);

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (e.button === 0 && !target.closest(".node")) {
      // Left click on canvas (not on a node)
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      setPan((prevPan) => ({ x: prevPan.x + dx, y: prevPan.y + dy }));
      setDragStart({ x: e.clientX, y: e.clientY });
    }

    // Update connection line when connecting
    if (isConnecting && connectionStart && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const sourceNode = nodes.find((n) => n.id === connectionStart);
      if (sourceNode) {
        const sourceDimensions = getNodeDimensions(sourceNode.type);
        const startX = sourceNode.position.x + sourceDimensions.width;
        const startY = sourceNode.position.y + sourceDimensions.height / 2; // Node center height
        const endX = (e.clientX - rect.left - pan.x) / zoom;
        const endY = (e.clientY - rect.top - pan.y) / zoom;

        setConnectionLine({
          start: { x: startX, y: startY },
          end: { x: endX, y: endY },
        });
      }
    }
  };

  const handleCanvasMouseUp = () => {
    setIsDragging(false);
    // Cancel connection if clicking on empty canvas
    if (isConnecting) {
      setIsConnecting(false);
      setConnectionStart(null);
      setConnectionLine(null);
    }
  };

  const handleNodeClick = (node: Node) => (e: React.MouseEvent) => {
    e.stopPropagation();

    // Only open popover if node wasn't dragged
    if (!nodeWasDragged) {
      setSelectedNode(node);
      setSelectedEdge(null);
      setSelectedNodeForPopover(node);
      setPopoverOpen(true);

      // Check if this is a trigger or tool node connected to agent input
      const isTriggerOrTool = [
        "webhook",
        "confluence",
        "sharepoint",
        "salesforce-crm",
        "postgresql",
        "ms-teams-slack",
      ].includes(node.type);

      if (isTriggerOrTool) {
        // Find edges connected to this node that go to an agent
        const connectedEdges = edges.filter((edge) => {
          const targetNode = nodes.find((n) => n.id === edge.target);
          return edge.source === node.id && targetNode?.type === "agent";
        });

        if (connectedEdges.length > 0) {
          const edgeIds = new Set(connectedEdges.map((edge) => edge.id));
          setAnimatingEdges(edgeIds);
          setAnimationStartTime(Date.now());
        }
      }

      // Check if this is an agent node - animate output connections
      if (node.type === "agent") {
        // Find all edges connected from this agent (all outgoing connections)
        const outputEdges = edges.filter((edge) => edge.source === node.id);

        if (outputEdges.length > 0) {
          const edgeIds = new Set(outputEdges.map((edge) => edge.id));
          setAnimatingEdges(edgeIds);
          setAnimationStartTime(Date.now());
        }
      }
    }

    // Reset drag flag
    setNodeWasDragged(false);
  };

  const handleConnectionPointMouseDown =
    (nodeId: string, isOutputParam: boolean) => (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();

      // Start connection
      setIsConnecting(true);
      setConnectionStart(nodeId);

      // Initialize connection line
      const sourceNode = nodes.find((n) => n.id === nodeId);
      if (sourceNode && canvasRef.current) {
        const sourceDimensions = getNodeDimensions(sourceNode.type);
        const startX =
          sourceNode.position.x + (isOutputParam ? sourceDimensions.width : 0);
        const startY = sourceNode.position.y + sourceDimensions.height / 2;
        setConnectionLine({
          start: { x: startX, y: startY },
          end: { x: startX, y: startY },
        });
      }

      // Add global mouse move and mouse up listeners
      const handleGlobalMouseMove = (globalE: MouseEvent) => {
        if (canvasRef.current) {
          const rect = canvasRef.current.getBoundingClientRect();
          const sourceNode = nodes.find((n) => n.id === nodeId);
          if (sourceNode) {
            const sourceDimensions = getNodeDimensions(sourceNode.type);
            const startX =
              sourceNode.position.x +
              (isOutputParam ? sourceDimensions.width : 0);
            const startY = sourceNode.position.y + sourceDimensions.height / 2;
            const endX = (globalE.clientX - rect.left - pan.x) / zoom;
            const endY = (globalE.clientY - rect.top - pan.y) / zoom;

            setConnectionLine({
              start: { x: startX, y: startY },
              end: { x: endX, y: endY },
            });
          }
        }
      };

      const handleGlobalMouseUp = (globalE: MouseEvent) => {
        // Check if we're over a connection point
        const target = globalE.target as HTMLElement;
        const connectionPoint = target.closest(".connection-point");

        if (connectionPoint && canvasRef.current) {
          // Find the node this connection point belongs to
          const nodeElement = connectionPoint.closest(".node");
          if (nodeElement) {
            const targetNodeId = nodeElement.getAttribute("data-node-id");
            if (targetNodeId && targetNodeId !== nodeId) {
              // Create connection - determine source and target based on isOutputParam
              const newEdge: Edge = isOutputParam
                ? {
                    id: `e${nodeId}-${targetNodeId}`,
                    source: nodeId,
                    target: targetNodeId,
                  }
                : {
                    id: `e${targetNodeId}-${nodeId}`,
                    source: targetNodeId,
                    target: nodeId,
                  };

              // Check if edge already exists
              const edgeExists = edges.some(
                (edge) =>
                  (edge.source === newEdge.source &&
                    edge.target === newEdge.target) ||
                  (edge.source === newEdge.target &&
                    edge.target === newEdge.source),
              );

              if (!edgeExists) {
                setEdges((prev) => [...prev, newEdge]);
              }
            }
          }
        }

        // Clean up
        setIsConnecting(false);
        setConnectionStart(null);
        setConnectionLine(null);
        document.removeEventListener("mousemove", handleGlobalMouseMove);
        document.removeEventListener("mouseup", handleGlobalMouseUp);
      };

      document.addEventListener("mousemove", handleGlobalMouseMove);
      document.addEventListener("mouseup", handleGlobalMouseUp);
    };

  const handleConnectionPointMouseUp =
    (nodeId: string, isOutputParam: boolean) => (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();

      if (isConnecting && connectionStart && connectionStart !== nodeId) {
        // Complete connection
        const newEdge: Edge = {
          id: `e${connectionStart}-${nodeId}`,
          source: connectionStart,
          target: nodeId,
        };

        // Check if edge already exists
        const edgeExists = edges.some(
          (edge) =>
            (edge.source === newEdge.source &&
              edge.target === newEdge.target) ||
            (edge.source === newEdge.target && edge.target === newEdge.source),
        );

        if (!edgeExists) {
          setEdges((prev) => [...prev, newEdge]);
        }
      }

      // Reset connection state
      setIsConnecting(false);
      setConnectionStart(null);
      setConnectionLine(null);
    };

  const handleDeleteNode = (nodeId: string) => {
    setNodes((prev) => prev.filter((node) => node.id !== nodeId));
    setEdges((prev) =>
      prev.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
    );
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null);
      onNodeSelect(null);
    }
  };

  const handleDeleteEdge = (edgeId: string) => {
    setEdges((prev) => prev.filter((edge) => edge.id !== edgeId));
    if (selectedEdge?.id === edgeId) {
      setSelectedEdge(null);
      onEdgeSelect(null);
    }
  };

  const handleNodeMouseDown = (node: Node) => (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    // Don't start dragging if clicking on connection points or control buttons
    if (
      target.closest(".connection-point") ||
      target.closest(".node-controls")
    ) {
      return;
    }
    e.stopPropagation();
    setDraggedNode(node.id);
    setNodeDragStart({ x: e.clientX, y: e.clientY });
    setNodeWasDragged(false); // Reset drag flag
  };

  const handleNodeMouseMove = (e: React.MouseEvent) => {
    if (draggedNode) {
      const dx = (e.clientX - nodeDragStart.x) / zoom;
      const dy = (e.clientY - nodeDragStart.y) / zoom;

      // If moved more than 5 pixels, consider it a drag
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        setNodeWasDragged(true);
      }

      setNodes((prevNodes) =>
        prevNodes.map((node) =>
          node.id === draggedNode
            ? {
                ...node,
                position: { x: node.position.x + dx, y: node.position.y + dy },
              }
            : node,
        ),
      );
      setNodeDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleNodeMouseUp = () => {
    setDraggedNode(null);
  };

  const handleCanvasDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const componentData = e.dataTransfer.getData("component");
    if (componentData) {
      const component = JSON.parse(componentData);
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const x = (e.clientX - rect.left - pan.x) / zoom;
        const y = (e.clientY - rect.top - pan.y) / zoom;

        // Check if this is an agent component
        const isAgent = [
          "support-agent",
          "sales-agent",
          "hr-agent",
          "technical-agent",
          "billing-agent",
          "escalation-agent",
          "resolution-agent",
          "routing-agent",
        ].includes(component.id);

        const newNode: Node = {
          id: `node-${Date.now()}`,
          type: isAgent ? "agent" : component.id,
          position: { x, y },
          data: {
            label: component.name,
            description: component.description || "",
            agentType: isAgent ? component.id : undefined,
            instructions: isAgent ? component.description : undefined,
          },
        };

        setNodes((prevNodes) => [...prevNodes, newNode]);
      }
    }
  };

  const handleCanvasDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleEdgeClick = (edge: Edge) => (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedEdge(edge);
    setSelectedNode(null);
    onEdgeSelect(edge);
  };

  const handleCanvasClick = () => {
    setSelectedNode(null);
    setSelectedEdge(null);
    setIsConnecting(false);
    setConnectionStart(null);
    setConnectionLine(null);
    setAnimatingEdges(new Set());
    onNodeSelect(null);
    onEdgeSelect(null);
  };

  const zoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.1, 2));
  };

  const zoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.1, 0.5));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Handle wheel events for pinch-to-zoom
  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      // Prevent default browser zoom
      e.preventDefault();

      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      // Get mouse position relative to canvas
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Calculate zoom factor
      const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
      const newZoom = Math.min(Math.max(zoom * zoomFactor, 0.1), 3);

      // Calculate new pan to zoom towards mouse position
      const zoomRatio = newZoom / zoom;
      const newPanX = mouseX - (mouseX - pan.x) * zoomRatio;
      const newPanY = mouseY - (mouseY - pan.y) * zoomRatio;

      setZoom(newZoom);
      setPan({ x: newPanX, y: newPanY });
    }
  };

  // Get node color based on type
  const getNodeColor = (type: string) => {
    switch (type) {
      case "agent":
        return "border-red-300 hover:border-red-400";
      case "chat-input":
        return "border-blue-300 hover:border-blue-400";
      case "chat-output":
        return "border-blue-300 hover:border-blue-400";
      case "language-model":
        return "border-purple-300 hover:border-purple-400";
      case "structured-output":
        return "border-green-300 hover:border-green-400";
      case "parser":
        return "border-orange-300 hover:border-orange-400";
      case "input":
        return "border-green-300 hover:border-green-400";
      case "output":
        return "border-purple-300 hover:border-purple-400";
      case "languageModel":
        return "border-amber-300 hover:border-amber-400";
      case "tool":
        return "border-red-300 hover:border-red-400";
      default:
        return "border-gray-300 hover:border-gray-400";
    }
  };

  // Get node dimensions helper function
  const getNodeDimensions = (nodeType: string) => {
    // All nodes now use the same width (280px) and minimum height (120px)
    // The actual height varies based on content
    return { width: 280, height: 120 };
  };

  // Draw edges between nodes
  const renderEdges = () => {
    return (
      <svg
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          zIndex: 1,
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        <defs>
          <linearGradient
            id="connectionGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient
            id="webhookConnectionGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
          </marker>
          <marker
            id="flowArrow"
            markerWidth="8"
            markerHeight="6"
            refX="7"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
          </marker>
        </defs>
        {edges.map((edge) => {
          const sourceNode = nodes.find((n) => n.id === edge.source);
          const targetNode = nodes.find((n) => n.id === edge.target);

          if (!sourceNode || !targetNode) return null;

          // Get node dimensions
          const sourceDimensions = getNodeDimensions(sourceNode.type);
          const targetDimensions = getNodeDimensions(targetNode.type);

          // Calculate connection points
          let sourceX, sourceY, targetX, targetY;

          // Source node connection point (always from right side)
          sourceX = sourceNode.position.x + sourceDimensions.width;
          sourceY = sourceNode.position.y + sourceDimensions.height / 2;

          // Target node connection point (always to left side)
          targetX = targetNode.position.x;
          targetY = targetNode.position.y + targetDimensions.height / 2;

          // Ensure valid coordinates
          if (
            isNaN(sourceX) ||
            isNaN(sourceY) ||
            isNaN(targetX) ||
            isNaN(targetY)
          ) {
            console.warn(`Invalid coordinates for edge ${edge.id}:`, {
              sourceX,
              sourceY,
              targetX,
              targetY,
            });
            return null;
          }

          // Create a smooth curved path
          const dx = targetX - sourceX;
          const dy = targetY - sourceY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const controlPointOffset = Math.max(100, distance * 0.3);

          const path = `M ${sourceX} ${sourceY} C ${sourceX + controlPointOffset} ${sourceY}, ${targetX - controlPointOffset} ${targetY}, ${targetX} ${targetY}`;

          const isSelected = selectedEdge?.id === edge.id;
          const isAnimating = animatingEdges.has(edge.id);
          const isWebhookConnection =
            edge.source === "webhook-1" || edge.target === "webhook-1";
          const strokeColor = isSelected
            ? "#3b82f6"
            : isWebhookConnection
              ? "url(#webhookConnectionGradient)"
              : "url(#connectionGradient)";

          return (
            <g key={edge.id}>
              {/* Shadow/glow effect */}
              <path
                d={path}
                stroke={isSelected ? "#3b82f6" : "#94a3b8"}
                strokeWidth={isSelected ? 4 : 3}
                fill="none"
                opacity={isAnimating ? "0.1" : "0.3"}
                filter="url(#glow)"
                className="pointer-events-none"
                vectorEffect="non-scaling-stroke"
              />
              {/* Main connection line */}
              <path
                d={path}
                stroke={strokeColor}
                strokeWidth={isSelected ? 3 : 2}
                fill="none"
                markerEnd="url(#arrowhead)"
                className="pointer-events-auto cursor-pointer hover:stroke-blue-400 transition-all duration-200"
                onClick={handleEdgeClick(edge)}
                vectorEffect="non-scaling-stroke"
                pointerEvents="stroke"
                style={{
                  strokeDasharray: isAnimating
                    ? "8,4"
                    : isSelected
                      ? "none"
                      : "none",
                  opacity: isAnimating ? 0.6 : 1,
                  filter: isSelected
                    ? "drop-shadow(0 0 6px rgba(59, 130, 246, 0.5))"
                    : "none",
                }}
              />

              {/* Animated flow arrow */}
              {animatingEdges.has(edge.id) && (
                <AnimatedFlowArrow path={path} startTime={animationStartTime} />
              )}

              {/* Delete button when selected */}
              {isSelected && (
                <g>
                  <circle
                    cx={(sourceX + targetX) / 2}
                    cy={(sourceY + targetY) / 2}
                    r="10"
                    fill="#ef4444"
                    stroke="white"
                    strokeWidth="2"
                    className="pointer-events-auto cursor-pointer hover:fill-red-600 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteEdge(edge.id);
                    }}
                    style={{
                      filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2))",
                    }}
                  />
                  <text
                    x={(sourceX + targetX) / 2}
                    y={(sourceY + targetY) / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontSize="12"
                    fontWeight="bold"
                    className="pointer-events-none"
                  >
                    ×
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="relative flex flex-col w-full h-full bg-background">
      {/* Canvas toolbar */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 flex items-center gap-2 bg-background/80 backdrop-blur-sm p-1 rounded-lg border shadow-sm">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={zoomIn}>
                <ZoomIn className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom In</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={zoomOut}>
                <ZoomOut className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom Out</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={resetView}>
                <Maximize className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Reset View</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <div className="text-xs text-muted-foreground px-2">
          {Math.round(zoom * 100)}%
        </div>

        <div className="h-4 w-px bg-border mx-1" />

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={toggleSidebar}>
                <PanelLeft className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {showSidebar ? "Hide" : "Show"} Component Sidebar
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={toggleConfigPanel}>
                <PanelRight className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {showConfigPanel ? "Hide" : "Show"} Configuration Panel
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Canvas area */}
      <div
        ref={canvasRef}
        className="flex-1 overflow-hidden relative"
        style={{
          backgroundColor: "#f8f9fa",
          backgroundImage:
            "radial-gradient(circle, #d1d5db 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={(e) => {
          handleCanvasMouseMove(e);
          handleNodeMouseMove(e);
        }}
        onMouseUp={() => {
          handleCanvasMouseUp();
          handleNodeMouseUp();
        }}
        onMouseLeave={() => {
          handleCanvasMouseUp();
          handleNodeMouseUp();
        }}
        onClick={handleCanvasClick}
        onDrop={handleCanvasDrop}
        onDragOver={handleCanvasDragOver}
        onWheel={handleWheel}
      >
        <div
          className="absolute w-full h-full"
          style={{
            transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
            transformOrigin: "0 0",
          }}
        >
          {/* Grid background */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Grid is provided by the bg-dot-pattern class */}
          </div>

          {/* Render edges */}
          <div className="absolute inset-0" style={{ zIndex: 1 }}>
            {renderEdges()}
          </div>

          {/* Render connection line when connecting */}
          {isConnecting && connectionLine && (
            <svg
              className="absolute top-0 left-0 pointer-events-none"
              style={{
                zIndex: 100,
                width: "100%",
                height: "100%",
                overflow: "visible",
              }}
            >
              <defs>
                <linearGradient
                  id="connectingGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
                </linearGradient>
                <marker
                  id="connectingArrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="9"
                  refY="3.5"
                  orient="auto"
                  markerUnits="strokeWidth"
                >
                  <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                </marker>
              </defs>
              {/* Curved connection line */}
              <path
                d={(() => {
                  const dx = connectionLine.end.x - connectionLine.start.x;
                  const dy = connectionLine.end.y - connectionLine.start.y;
                  const distance = Math.sqrt(dx * dx + dy * dy);
                  const controlPointOffset = Math.max(100, distance * 0.3);
                  return `M ${connectionLine.start.x} ${connectionLine.start.y} C ${connectionLine.start.x + controlPointOffset} ${connectionLine.start.y}, ${connectionLine.end.x - controlPointOffset} ${connectionLine.end.y}, ${connectionLine.end.x} ${connectionLine.end.y}`;
                })()}
                stroke="url(#connectingGradient)"
                strokeWidth={4}
                strokeDasharray="8,4"
                fill="none"
                markerEnd="url(#connectingArrowhead)"
                className="animate-pulse"
                vectorEffect="non-scaling-stroke"
                pointerEvents="none"
                style={{
                  filter: "drop-shadow(0 0 8px rgba(59, 130, 246, 0.6))",
                }}
              />
            </svg>
          )}

          {/* Render indicator blocks */}
          {nodes.map((node) => {
            const shouldShowIndicator = [
              "webhook",
              "confluence",
              "sharepoint",
              "salesforce-crm",
              "postgresql",
              "ms-teams-slack",
              "output",
              "observe",
            ].includes(node.type);

            if (!shouldShowIndicator) return null;

            const isWebhook = node.type === "webhook";
            const isOutput = node.type === "output";
            const isObserve = node.type === "observe";
            const isMSTeams = node.type === "ms-teams-slack";
            let indicatorText, bgColor, textColor, borderColor;

            if (isWebhook) {
              indicatorText = "Trigger";
              bgColor = "#E79B04";
              textColor = "#FFFFFF";
              borderColor = "#B8860B";
            } else if (isOutput) {
              indicatorText = "Output";
              bgColor = "#229F54";
              textColor = "#FFFFFF";
              borderColor = "#2563EB";
            } else if (isObserve) {
              indicatorText = "Processing";
              bgColor = "#E79B04";
              textColor = "#FFFFFF";
              borderColor = "#B8860B";
            } else if (isMSTeams) {
              indicatorText = "Channel output";
              bgColor = "#229F54";
              textColor = "#FFFFFF";
              borderColor = "#2563EB";
            } else {
              indicatorText = "Tool";
              bgColor = "#2563EB";
              textColor = "#FFFFFF";
              borderColor = "#2563EB";
            }

            // Use fixed heights that match the actual component card heights
            let componentHeight = 200; // Base height for all components

            if (node.data.toolMode) {
              switch (node.type) {
                case "webhook":
                  componentHeight = 280;
                  break;
                case "confluence":
                  componentHeight = 240;
                  break;
                case "sharepoint":
                  componentHeight = 240;
                  break;
                case "salesforce-crm":
                  componentHeight = 240;
                  break;
                case "postgresql":
                  componentHeight = 240;
                  break;
                case "ms-teams-slack":
                  componentHeight = 240;
                  break;
                default:
                  componentHeight = 200;
              }
            } else {
              // Heights for non-tool mode components
              switch (node.type) {
                case "webhook":
                  componentHeight = 200;
                  break;
                case "confluence":
                case "sharepoint":
                case "salesforce-crm":
                case "postgresql":
                case "ms-teams-slack":
                  componentHeight = 200;
                  break;
                case "output":
                  componentHeight = 200;
                  break;
                case "observe":
                  componentHeight = 200;
                  break;
                default:
                  componentHeight = 200;
              }
            }

            return (
              <div
                key={`indicator-${node.id}`}
                className={`absolute px-2 text-xs font-medium border`}
                style={{
                  left: `${node.position.x - 20}px`,
                  top: `${node.position.y}px`,
                  transform: "rotate(180deg)",
                  borderTopRightRadius: "8px",
                  borderBottomRightRadius: "8px",
                  borderLeft: "none",
                  writingMode: "vertical-rl",
                  textOrientation: "sideways",
                  height: `100px`,
                  width: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 4,
                  backgroundColor: bgColor,
                  color: textColor,
                  borderColor: borderColor,
                }}
              >
                {indicatorText}
              </div>
            );
          })}

          {/* Render nodes */}
          {nodes.map((node) => (
            <NodeComponent
              key={node.id}
              node={node}
              isSelected={selectedNode?.id === node.id}
              isDragging={draggedNode === node.id}
              isConnecting={isConnecting}
              connectionStart={connectionStart}
              onNodeClick={handleNodeClick}
              onNodeMouseDown={handleNodeMouseDown}
              onConnectionPointMouseDown={handleConnectionPointMouseDown}
              onConnectionPointMouseUp={handleConnectionPointMouseUp}
              onDeleteNode={handleDeleteNode}
              onToolModeToggle={(nodeId: string) => {
                setNodes((prevNodes) =>
                  prevNodes.map((n) =>
                    n.id === nodeId
                      ? {
                          ...n,
                          data: { ...n.data, toolMode: !n.data.toolMode },
                        }
                      : n,
                  ),
                );
              }}
              setShowAgentInstructionModal={setShowAgentInstructionModal}
              setAgentInstructionText={setAgentInstructionText}
            />
          ))}
        </div>
      </div>

      {/* Settings Popover - positioned at top right of canvas */}
      {selectedNode && (
        <div
          className="fixed w-[500px] shadow-lg bg-white rounded-lg border z-[1000]"
          style={{
            top: "80px",
            right: "20px",
            bottom: "20px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
                  {(() => {
                    switch (selectedNode.type) {
                      case "agent":
                        return "🤖";
                      case "chat-input":
                      case "input":
                        return "💬";
                      case "chat-output":
                      case "output":
                        return "📤";
                      case "language-model":
                      case "languageModel":
                        return "🧠";
                      case "structured-output":
                        return "📋";
                      case "parser":
                        return "🔍";
                      case "webhook":
                        return (
                          <img
                            src="https://i.ibb.co/d0kJBH6t/webhook.png"
                            alt="Webhook"
                            className="w-5 h-5"
                          />
                        );
                      case "confluence":
                        return (
                          <img
                            src="https://i.ibb.co/yn7b29H6/confluence.png"
                            alt="Confluence"
                            className="w-5 h-5"
                          />
                        );
                      case "sharepoint":
                        return (
                          <img
                            src="https://i.ibb.co/sd1z518G/share-Point.png"
                            alt="SharePoint"
                            className="w-5 h-5"
                          />
                        );
                      case "salesforce-crm":
                        return (
                          <img
                            src="https://i.ibb.co/3yjDgVBH/salesforce.png"
                            alt="Salesforce"
                            className="w-5 h-5"
                          />
                        );
                      case "postgresql":
                        return "🗄️";
                      case "ms-teams-slack":
                        return (
                          <img
                            src="https://i.ibb.co/Wpdr2QGs/teams.jpg"
                            alt="Teams/Slack"
                            className="w-5 h-5"
                          />
                        );
                      case "observe":
                        return "👁️";
                      default:
                        return "N";
                    }
                  })()}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">
                    {(() => {
                      switch (selectedNode.type) {
                        case "agent":
                          return "Agent";
                        case "chat-input":
                        case "input":
                          return "Input";
                        case "chat-output":
                        case "output":
                          return "Output";
                        case "language-model":
                        case "languageModel":
                          return "Language Model";
                        case "structured-output":
                          return "Structured Output";
                        case "parser":
                          return "Parser";
                        case "webhook":
                          return "Webhook";
                        case "confluence":
                          return "Confluence";
                        case "sharepoint":
                          return "SharePoint";
                        case "salesforce-crm":
                          return "Salesforce CRM";
                        case "postgresql":
                          return "PostgreSQL";
                        case "ms-teams-slack":
                          return "MS Teams / Slack";
                        case "observe":
                          return "Observe";
                        default:
                          return selectedNode.data.label;
                      }
                    })()}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Component Settings
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedNode(null);
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Settings Content */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {selectedNode.type === "agent" && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Agent Name
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue={
                          selectedNode.data.label || "Intelligent Support Agent"
                        }
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Agent Instructions
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Textarea
                          placeholder="Agent instructions..."
                          defaultValue={
                            selectedNode.data.instructions ||
                            "You are a helpful AI assistant specialized in customer support and technical troubleshooting. Analyze user queries carefully, provide accurate information, and escalate complex issues when necessary."
                          }
                          className="min-h-[120px] pr-8 resize-none overflow-y-auto"
                          readOnly
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 h-6 w-6"
                          onClick={(e) => {
                            e.stopPropagation();
                            setAgentInstructionText(
                              selectedNode.data.instructions || "",
                            );
                            setShowAgentInstructionModal(true);
                          }}
                        >
                          <Expand className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Model Provider
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Select
                        defaultValue="openai"
                        onValueChange={(value) =>
                          console.log("Provider:", value)
                        }
                      >
                        <SelectTrigger
                          className="h-10"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent
                          onClick={(e) => e.stopPropagation()}
                          position="popper"
                          className="z-[9999]"
                        >
                          <SelectItem value="openai">OpenAI</SelectItem>
                          <SelectItem value="anthropic">Anthropic</SelectItem>
                          <SelectItem value="google">Google AI</SelectItem>
                          <SelectItem value="azure">Azure OpenAI</SelectItem>
                          <SelectItem value="cohere">Cohere</SelectItem>
                          <SelectItem value="huggingface">
                            HuggingFace
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Model Name
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Select
                        defaultValue="gpt-4o"
                        onValueChange={(value) => console.log("Model:", value)}
                      >
                        <SelectTrigger
                          className="h-10"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent
                          onClick={(e) => e.stopPropagation()}
                          position="popper"
                          className="z-[9999]"
                        >
                          <SelectItem value="gpt-4o">gpt-4o</SelectItem>
                          <SelectItem value="gpt-4o-mini">
                            gpt-4o-mini
                          </SelectItem>
                          <SelectItem value="gpt-4-turbo">
                            gpt-4-turbo
                          </SelectItem>
                          <SelectItem value="gpt-3.5-turbo">
                            gpt-3.5-turbo
                          </SelectItem>
                          <SelectItem value="claude-3-opus">
                            claude-3-opus
                          </SelectItem>
                          <SelectItem value="claude-3-sonnet">
                            claude-3-sonnet
                          </SelectItem>
                          <SelectItem value="gemini-pro">gemini-pro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          OpenAI API Key
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          className="h-10 pr-16"
                          placeholder="sk-proj-..."
                          type="password"
                          defaultValue="sk-proj-abc123xyz789"
                        />
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                          <Eye className="h-4 w-4 text-muted-foreground cursor-pointer" />
                          <Copy className="h-4 w-4 text-muted-foreground cursor-pointer" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Tools</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                        <div className="w-2 h-2 bg-teal-500 rounded-full ml-auto" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Input</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                        <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto" />
                      </div>
                      <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-4 h-4 bg-muted rounded flex items-center justify-center">
                          <span className="text-xs">📄</span>
                        </div>
                        Receiving input
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <label className="text-sm font-medium">
                            Output format
                          </label>
                          <Info className="h-3 w-3 text-muted-foreground" />
                        </div>
                        <Select
                          value={selectedOutputFormat}
                          onValueChange={(value) => {
                            setSelectedOutputFormat(value);
                            if (value !== "card") {
                              setSelectedCard(null);
                            }
                          }}
                        >
                          <SelectTrigger className="h-8 w-[120px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent position="popper" className="z-[9999]">
                            <SelectItem value="text">Text</SelectItem>
                            <SelectItem value="json">JSON</SelectItem>
                            <SelectItem value="card">Card</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {selectedOutputFormat === "card" && (
                        <div className="mt-2">
                          {selectedCard ? (
                            <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                              <div className="flex-1 text-sm">
                                {selectedCard}
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedCard(null);
                                  setShowCardPreview(false);
                                }}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full h-8 text-xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowCardModal(true);
                              }}
                            >
                              <Plus className="h-3 w-3 mr-1" />
                              Card
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {selectedNode.type === "webhook" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Webhook to be called on creation of Major incident
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Webhook URL
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        className="h-10"
                        placeholder="https://your-webhook-url.com/endpoint"
                        defaultValue="https://api.servicenow.com/webhook/incident"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Authentication Method
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Select defaultValue="bearer">
                        <SelectTrigger className="h-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bearer">Bearer Token</SelectItem>
                          <SelectItem value="basic">Basic Auth</SelectItem>
                          <SelectItem value="api-key">API Key</SelectItem>
                          <SelectItem value="none">None</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">API Token</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          className="h-10 pr-16"
                          placeholder="Enter API token"
                          type="password"
                          defaultValue="wh_secret_abc123xyz789"
                        />
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                          <Eye className="h-4 w-4 text-muted-foreground cursor-pointer" />
                          <Copy className="h-4 w-4 text-muted-foreground cursor-pointer" />
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="text-sm font-medium mb-3">
                        Input payload
                      </div>

                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-xs font-medium text-muted-foreground">
                            Major incident ticket id
                          </label>
                          <Input
                            className="h-8"
                            placeholder="INC0012345"
                            defaultValue="{incident_id}"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-medium text-muted-foreground">
                            Service impacted
                          </label>
                          <Input
                            className="h-8"
                            placeholder="Enter service name"
                            defaultValue="{service_name}"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-medium text-muted-foreground">
                            Priority Level
                          </label>
                          <Select defaultValue="critical">
                            <SelectTrigger className="h-8">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="critical">Critical</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="low">Low</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedNode.type === "confluence" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Query the knowledge base to find any documents, relevant
                      runbooks, or architecture diagrams around the major
                      incident reported
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Confluence URL
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="https://your-domain.atlassian.net/wiki"
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">API Token</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          className="h-10 pr-16"
                          placeholder="Enter API token"
                          type="password"
                          defaultValue="ATATT3xFfGF0..."
                        />
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                          <Eye className="h-4 w-4 text-muted-foreground cursor-pointer" />
                          <Copy className="h-4 w-4 text-muted-foreground cursor-pointer" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Space Key</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="ITSM"
                        className="h-10"
                        placeholder="Enter space key"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Query</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="{knowledge_query}"
                        className="h-10 font-mono text-sm"
                      />
                    </div>
                  </div>
                )}

                {selectedNode.type === "sharepoint" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Query SharePoint knowledge base to find relevant documents
                      and information
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          SharePoint Site URL
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="https://yourcompany.sharepoint.com/sites/ITSM"
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Client ID</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="a1b2c3d4-e5f6-7890-abcd-ef1234567890"
                        className="h-10"
                        placeholder="Enter client ID"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Client Secret
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          className="h-10 pr-16"
                          placeholder="Enter client secret"
                          type="password"
                          defaultValue="abc123XYZ789..."
                        />
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                          <Eye className="h-4 w-4 text-muted-foreground cursor-pointer" />
                          <Copy className="h-4 w-4 text-muted-foreground cursor-pointer" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Query</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="{knowledge_query}"
                        className="h-10 font-mono text-sm"
                      />
                    </div>
                  </div>
                )}

                {selectedNode.type === "salesforce-crm" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Lookup CRM for team members on schedule and stakeholders
                      as per impacted services
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Salesforce Instance URL
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="https://yourcompany.my.salesforce.com"
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Consumer Key
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="3MVG9..."
                        className="h-10"
                        placeholder="Enter consumer key"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Consumer Secret
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          className="h-10 pr-16"
                          placeholder="Enter consumer secret"
                          type="password"
                          defaultValue="1234567890ABCDEF..."
                        />
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                          <Eye className="h-4 w-4 text-muted-foreground cursor-pointer" />
                          <Copy className="h-4 w-4 text-muted-foreground cursor-pointer" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Query</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="{knowledge_query} and {Impacted_Geographies}"
                        className="h-10 font-mono text-sm"
                      />
                    </div>
                  </div>
                )}

                {selectedNode.type === "postgresql" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Query database (PostgreSQL) to fetch historical incident
                      data, patterns, and resolutions for similar past incidents
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Database Host
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="db.yourcompany.com"
                        className="h-10"
                        placeholder="Enter database host"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Database Name
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="incident_db"
                        className="h-10"
                        placeholder="Enter database name"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Username</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="db_user"
                        className="h-10"
                        placeholder="Enter username"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Password</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          className="h-10 pr-16"
                          placeholder="Enter password"
                          type="password"
                          defaultValue="secure_password_123"
                        />
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                          <Eye className="h-4 w-4 text-muted-foreground cursor-pointer" />
                          <Copy className="h-4 w-4 text-muted-foreground cursor-pointer" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Database Query
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="{Database_Query}"
                        className="h-10 font-mono text-sm"
                      />
                    </div>
                  </div>
                )}

                {selectedNode.type === "ms-teams-slack" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Creates an MS Teams / Slack channel with the identified
                      set of humans agents and stakeholders
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Platform</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Select defaultValue="teams">
                        <SelectTrigger className="h-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="teams">Microsoft Teams</SelectItem>
                          <SelectItem value="slack">Slack</SelectItem>
                          <SelectItem value="both">Both</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Webhook URL
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXX"
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Bot Token</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          className="h-10 pr-16"
                          placeholder="Enter bot token"
                          type="password"
                          defaultValue="xoxb-1234567890-..."
                        />
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                          <Eye className="h-4 w-4 text-muted-foreground cursor-pointer" />
                          <Copy className="h-4 w-4 text-muted-foreground cursor-pointer" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Users List
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Input
                        defaultValue="{Users_list []}"
                        className="h-10 font-mono text-sm"
                      />
                    </div>
                  </div>
                )}

                {selectedNode.type === "observe" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Monitors and tracks KPIs for incident classification
                    </div>

                    <div className="border-t pt-4">
                      <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground space-y-3">
                        <div className="flex items-start gap-2">
                          <span className="font-semibold">•</span>
                          <div>
                            <span className="font-semibold">
                              Escalate (Score ≥ 0.80):
                            </span>{" "}
                            High-confidence incidents sent immediately to
                            response teams
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <span className="font-semibold">•</span>
                          <div>
                            <span className="font-semibold">
                              Monitor (Score 0.60-0.79):
                            </span>{" "}
                            Medium-confidence incidents tracked for emerging
                            patterns
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <span className="font-semibold">•</span>
                          <div>
                            <span className="font-semibold">
                              Dismiss (Score &lt; 0.60):
                            </span>{" "}
                            Low-confidence noise filtered out
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedNode.type === "output" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Displays agent responses and output
                    </div>

                    <div className="border-t pt-4">
                      <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground">
                        Share initial analysis in the created channel, with
                        appropriate citations and source references
                      </div>
                    </div>
                  </div>
                )}

                {(selectedNode.type === "chat-input" ||
                  selectedNode.type === "input") && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Get chat inputs from the Playground.
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Input Text
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          placeholder="Amazon"
                          defaultValue="Amazon"
                          className="h-12 pr-8 text-base"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-1/2 right-2 transform -translate-y-1/2 h-6 w-6"
                        >
                          <Expand className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {(selectedNode.type === "language-model" ||
                  selectedNode.type === "languageModel") && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Runs a language model given a specified provider.
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Model Provider
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Select defaultValue="openai">
                        <SelectTrigger className="h-10">
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-green-500 rounded-sm flex items-center justify-center">
                              <span className="text-white text-xs font-bold">
                                O
                              </span>
                            </div>
                            <SelectValue />
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="openai">
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 bg-green-500 rounded-sm flex items-center justify-center">
                                <span className="text-white text-xs font-bold">
                                  O
                                </span>
                              </div>
                              OpenAI
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Model Name
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Select defaultValue="gpt-4o-mini">
                        <SelectTrigger className="h-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gpt-4o-mini">
                            gpt-4o-mini
                          </SelectItem>
                          <SelectItem value="gpt-4o">gpt-4o</SelectItem>
                          <SelectItem value="gpt-3.5-turbo">
                            gpt-3.5-turbo
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          OpenAI API Key
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          className="h-10 pr-16"
                          placeholder="Enter API key"
                          type="password"
                        />
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <Link className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Input</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                        <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto" />
                      </div>
                      <div className="relative">
                        <Input className="h-10 pr-8" placeholder="" />
                        <Globe className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedNode.type === "structured-output" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Parse and format agent responses into structured data
                      formats.
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Output Schema
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Textarea
                          placeholder="Define JSON schema..."
                          defaultValue='{"type": "object", "properties": {"title": {"type": "string"}}}'
                          className="min-h-[60px] pr-8 font-mono text-xs"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 h-6 w-6"
                        >
                          <Expand className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Format</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Select defaultValue="json">
                        <SelectTrigger className="h-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="json">JSON</SelectItem>
                          <SelectItem value="yaml">YAML</SelectItem>
                          <SelectItem value="xml">XML</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Input</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                        <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto" />
                      </div>
                      <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-4 h-4 bg-muted rounded flex items-center justify-center">
                          <span className="text-xs">📋</span>
                        </div>
                        Receiving raw text data
                      </div>
                    </div>
                  </div>
                )}

                {selectedNode.type === "parser" && (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Extract and parse specific data from text using patterns
                      and rules.
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">
                          Parser Type
                        </label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <Select defaultValue="regex">
                        <SelectTrigger className="h-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="regex">
                            Regular Expression
                          </SelectItem>
                          <SelectItem value="json">JSON Parser</SelectItem>
                          <SelectItem value="csv">CSV Parser</SelectItem>
                          <SelectItem value="xml">XML Parser</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Pattern</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="relative">
                        <Input
                          placeholder="Enter parsing pattern..."
                          defaultValue="/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g"
                          className="h-10 pr-8 font-mono text-xs"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-1/2 right-2 transform -translate-y-1/2 h-6 w-6"
                        >
                          <Expand className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Input</label>
                        <Info className="h-3 w-3 text-muted-foreground" />
                        <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto" />
                      </div>
                      <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-4 h-4 bg-muted rounded flex items-center justify-center">
                          <span className="text-xs">🔍</span>
                        </div>
                        Receiving text to parse
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </div>
      )}

      {/* Agent Instruction Modal */}
      <Dialog
        open={showAgentInstructionModal}
        onOpenChange={setShowAgentInstructionModal}
      >
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Agent Instructions</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[60vh] w-full">
            <Textarea
              value={agentInstructionText}
              onChange={(e) => setAgentInstructionText(e.target.value)}
              className="min-h-[500px] font-mono text-sm"
              placeholder="Enter agent instructions..."
            />
          </ScrollArea>
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => setShowAgentInstructionModal(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                // Update node data with new instructions
                if (selectedNode) {
                  setNodes((prevNodes) =>
                    prevNodes.map((n) =>
                      n.id === selectedNode.id
                        ? {
                            ...n,
                            data: {
                              ...n.data,
                              instructions: agentInstructionText,
                            },
                          }
                        : n,
                    ),
                  );
                }
                setShowAgentInstructionModal(false);
              }}
            >
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Card Selection Modal */}
      <Dialog open={showCardModal} onOpenChange={setShowCardModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add Card</DialogTitle>
          </DialogHeader>

          {!showCardPreview ? (
            <div className="space-y-4 py-6">
              <Button
                variant="outline"
                className="w-full h-20 flex flex-col items-center justify-center gap-2"
                onClick={() => {
                  setShowCardPreview(true);
                }}
              >
                <Plus className="h-6 w-6" />
                <span>Create New Card</span>
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full h-20 flex flex-col items-center justify-center gap-2"
                onClick={() => {
                  setShowCardPreview(true);
                }}
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <span>Upload Card</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-sm font-medium">Card Preview</div>

              {/* Full Teams Card Preview */}
              <div className="border rounded-lg overflow-hidden bg-white shadow-lg">
                {/* Card Header */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-white text-lg">🚨</span>
                    </div>
                    <div className="flex-1 text-white">
                      <div className="font-semibold">Major Incident Alert</div>
                      <div className="text-sm opacity-90">
                        INC0012345 - Critical
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-4">
                  <div className="space-y-2">
                    <div className="font-semibold text-sm">
                      Service Impacted
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Payment Gateway - Production
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground">
                        Priority
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                        <span className="text-sm font-medium">
                          P1 - Critical
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground">
                        Status
                      </div>
                      <div className="text-sm font-medium">In Progress</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground">
                      Description
                    </div>
                    <div className="text-sm">
                      Payment processing service is experiencing high latency
                      and timeout errors affecting multiple customers.
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground">
                      Assigned Team
                    </div>
                    <div className="flex gap-2">
                      <div className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                        Platform Team
                      </div>
                      <div className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                        On-Call Engineer
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      Update Status
                    </Button>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="border-t p-3 bg-gray-50 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Created: 10 minutes ago</span>
                  <span>SLA: 2h 50m remaining</span>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowCardPreview(false);
                    setShowCardModal(false);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setSelectedCard("Teams Incident Card");
                    setShowCardModal(false);
                    setShowCardPreview(false);
                  }}
                >
                  Add Card
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Node Component with updated design
interface NodeComponentProps {
  node: Node;
  isSelected: boolean;
  isDragging: boolean;
  isConnecting: boolean;
  connectionStart: string | null;
  onNodeClick: (node: Node) => (e: React.MouseEvent) => void;
  onNodeMouseDown: (node: Node) => (e: React.MouseEvent) => void;
  onConnectionPointMouseDown: (
    nodeId: string,
    isOutput: boolean,
  ) => (e: React.MouseEvent) => void;
  onConnectionPointMouseUp: (
    nodeId: string,
    isOutput: boolean,
  ) => (e: React.MouseEvent) => void;
  onDeleteNode: (nodeId: string) => void;
  onToolModeToggle: (nodeId: string) => void;
  setShowAgentInstructionModal: (show: boolean) => void;
  setAgentInstructionText: (text: string) => void;
}

const NodeComponent: React.FC<NodeComponentProps> = ({
  node,
  isSelected,
  isDragging,
  isConnecting,
  connectionStart,
  onNodeClick,
  onNodeMouseDown,
  onConnectionPointMouseDown,
  onConnectionPointMouseUp,
  onDeleteNode,
  onToolModeToggle,
  setShowAgentInstructionModal,
  setAgentInstructionText,
}) => {
  const [showControls, setShowControls] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [nodeExpandText, setNodeExpandText] = useState("");
  const [showNodeExpandModal, setShowNodeExpandModal] = useState(false);

  // Get node color based on type
  const getNodeColor = (type: string) => {
    switch (type) {
      case "agent":
        return "border-red-300 hover:border-red-400";
      case "chat-input":
        return "border-blue-300 hover:border-blue-400";
      case "chat-output":
        return "border-blue-300 hover:border-blue-400";
      case "language-model":
        return "border-purple-300 hover:border-purple-400";
      case "structured-output":
        return "border-green-300 hover:border-green-400";
      case "parser":
        return "border-orange-300 hover:border-orange-400";
      case "input":
        return "border-green-300 hover:border-green-400";
      case "output":
        return "border-purple-300 hover:border-purple-400";
      case "languageModel":
        return "border-amber-300 hover:border-amber-400";
      case "tool":
        return "border-red-300 hover:border-red-400";
      default:
        return "border-gray-300 hover:border-gray-400";
    }
  };

  // Get node icon
  const getNodeIcon = () => {
    switch (node.type) {
      case "agent":
        // Different colors for different agent types
        const agentType = node.data?.agentType;
        const agentLabel = node.data?.label?.toLowerCase() || "";

        // Check if it's one of the special agents
        const isParanoid = agentLabel.includes("paranoid");
        const isSkeptical = agentLabel.includes("skeptical");
        const isWise = agentLabel.includes("wise");

        const iconBgClass = isParanoid
          ? "bg-red-100"
          : isSkeptical
            ? "bg-yellow-100"
            : isWise
              ? "bg-blue-100"
              : agentType === "support-agent"
                ? "bg-blue-100"
                : agentType === "sales-agent"
                  ? "bg-green-100"
                  : agentType === "hr-agent"
                    ? "bg-purple-100"
                    : agentType === "technical-agent"
                      ? "bg-orange-100"
                      : agentType === "billing-agent"
                        ? "bg-yellow-100"
                        : agentType === "escalation-agent"
                          ? "bg-red-100"
                          : agentType === "resolution-agent"
                            ? "bg-teal-100"
                            : agentType === "routing-agent"
                              ? "bg-indigo-100"
                              : "bg-gray-100";
        const iconColorClass = isParanoid
          ? "text-red-600"
          : isSkeptical
            ? "text-yellow-600"
            : isWise
              ? "text-blue-600"
              : agentType === "support-agent"
                ? "text-blue-600"
                : agentType === "sales-agent"
                  ? "text-green-600"
                  : agentType === "hr-agent"
                    ? "text-purple-600"
                    : agentType === "technical-agent"
                      ? "text-orange-600"
                      : agentType === "billing-agent"
                        ? "text-yellow-600"
                        : agentType === "escalation-agent"
                          ? "text-red-600"
                          : agentType === "resolution-agent"
                            ? "text-teal-600"
                            : agentType === "routing-agent"
                              ? "text-indigo-600"
                              : "text-gray-600";
        return (
          <div
            className={`w-10 h-10 rounded-md ${iconBgClass} flex items-center justify-center`}
          >
            <Bot className={`h-5 w-5 ${iconColorClass}`} />
          </div>
        );
      case "chat-input":
      case "input":
        return "💬";
      case "chat-output":
      case "output":
        return "📤";
      case "language-model":
      case "languageModel":
        return "🧠";
      case "structured-output":
        return "📋";
      case "parser":
        return "🔍";
      case "webhook":
        return (
          <img
            src="https://i.ibb.co/d0kJBH6t/webhook.png"
            alt="Webhook"
            className="w-5 h-5"
          />
        );
      case "confluence":
        return (
          <img
            src="https://i.ibb.co/yn7b29H6/confluence.png"
            alt="Confluence"
            className="w-5 h-5"
          />
        );
      case "sharepoint":
        return (
          <img
            src="https://i.ibb.co/sd1z518G/share-Point.png"
            alt="SharePoint"
            className="w-5 h-5"
          />
        );
      case "salesforce-crm":
        return (
          <img
            src="https://i.ibb.co/3yjDgVBH/salesforce.png"
            alt="Salesforce"
            className="w-5 h-5"
          />
        );
      case "postgresql":
        return "🗄️";
      case "ms-teams-slack":
        return (
          <img
            src="https://i.ibb.co/Wpdr2QGs/teams.jpg"
            alt="Teams/Slack"
            className="w-5 h-5"
          />
        );
      case "observe":
        return "👁️";
      default:
        return "N";
    }
  };

  // Get node title
  const getNodeTitle = () => {
    // For agent nodes, show the agent name from data.label
    if (node.type === "agent") {
      return node.data.label || "Agent";
    }

    switch (node.type) {
      case "chat-input":
      case "input":
        return "Input";
      case "chat-output":
      case "output":
        return "Output";
      case "language-model":
      case "languageModel":
        return "Language Model";
      case "structured-output":
        return "Structured Output";
      case "parser":
        return "Parser";
      case "webhook":
        return "Webhook";
      case "confluence":
        return "Confluence";
      case "sharepoint":
        return "SharePoint";
      case "salesforce-crm":
        return "Salesforce CRM";
      case "postgresql":
        return "PostgreSQL";
      case "ms-teams-slack":
        return "MS Teams / Slack";
      case "observe":
        return "Observe";
      default:
        return node.data.label;
    }
  };

  // Get node description
  const getNodeDescription = () => {
    switch (node.type) {
      case "agent":
        return "AI agent with tools and instructions";
      case "chat-input":
      case "input":
        return "Receives user input messages";
      case "chat-output":
      case "output":
        return "Displays agent responses";
      case "language-model":
      case "languageModel":
        return "Processes text with AI models";
      case "structured-output":
        return "Formats data into structured formats";
      case "parser":
        return "Extracts data using patterns";
      case "webhook":
        return "Receives external HTTP requests";
      case "confluence":
        return "Searches knowledge base documents";
      case "sharepoint":
        return "Queries SharePoint documents";
      case "salesforce-crm":
        return "Looks up CRM data and contacts";
      case "postgresql":
        return "Queries database for historical data";
      case "ms-teams-slack":
        return "Creates team communication channels";
      case "observe":
        return "Monitors and tracks KPIs";
      default:
        return "Component description";
    }
  };

  const renderAgentNode = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Agent Name</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <Input defaultValue={node.data.label || "Agent"} className="h-10" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Agent Instructions</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <div className="relative">
          <Textarea
            placeholder="Agent instructions..."
            value={node.data.instructions || "You are a helpful assistant."}
            className="min-h-[120px] pr-8 resize-none overflow-y-auto"
            readOnly
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-6 w-6"
            onClick={() => {
              setAgentInstructionText(node.data.instructions || "");
              setShowAgentInstructionModal(true);
            }}
          >
            <Expand className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Model Provider</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <Select defaultValue="openai">
          <SelectTrigger className="h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="openai">OpenAI</SelectItem>
            <SelectItem value="anthropic">Anthropic</SelectItem>
            <SelectItem value="google">Google AI</SelectItem>
            <SelectItem value="azure">Azure OpenAI</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Model Name</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <Select defaultValue="gpt-4o">
          <SelectTrigger className="h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="gpt-4o">gpt-4o</SelectItem>
            <SelectItem value="gpt-4o-mini">gpt-4o-mini</SelectItem>
            <SelectItem value="gpt-4-turbo">gpt-4-turbo</SelectItem>
            <SelectItem value="gpt-3.5-turbo">gpt-3.5-turbo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">OpenAI API Key</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <div className="relative">
          <Input
            className="h-10 pr-16"
            placeholder="Enter API key"
            type="password"
            defaultValue="••••••"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
            <Eye className="h-4 w-4 text-muted-foreground cursor-pointer" />
            <Copy className="h-4 w-4 text-muted-foreground cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Tools</label>
          <Info className="h-3 w-3 text-muted-foreground" />
          <div className="w-2 h-2 bg-teal-500 rounded-full ml-auto" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Input</label>
          <Info className="h-3 w-3 text-muted-foreground" />
          <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto" />
        </div>
        <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground flex items-center gap-2">
          <div className="w-4 h-4 bg-muted rounded flex items-center justify-center">
            <span className="text-xs">📄</span>
          </div>
          Receiving input
        </div>
      </div>
    </div>
  );

  const renderChatInputNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Get chat inputs from the Playground.
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Input Text</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <div className="relative">
          <Input
            placeholder="Amazon"
            defaultValue="Amazon"
            className="h-12 pr-8 text-base"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-1/2 right-2 transform -translate-y-1/2 h-6 w-6"
            onClick={() => {
              setNodeExpandText("Amazon");
              setShowNodeExpandModal(true);
            }}
          >
            <Expand className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );

  const renderLanguageModelNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Runs a language model given a specified provider.
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Model Provider</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <Select defaultValue="openai">
          <SelectTrigger className="h-10">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-sm flex items-center justify-center">
                <span className="text-white text-xs font-bold">O</span>
              </div>
              <SelectValue />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="openai">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-sm flex items-center justify-center">
                  <span className="text-white text-xs font-bold">O</span>
                </div>
                OpenAI
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Model Name</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <Select defaultValue="gpt-4o-mini">
          <SelectTrigger className="h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="gpt-4o-mini">gpt-4o-mini</SelectItem>
            <SelectItem value="gpt-4o">gpt-4o</SelectItem>
            <SelectItem value="gpt-3.5-turbo">gpt-3.5-turbo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">OpenAI API Key</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <div className="relative">
          <Input
            className="h-10 pr-16"
            placeholder="Enter API key"
            type="password"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <Link className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Input</label>
          <Info className="h-3 w-3 text-muted-foreground" />
          <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto" />
        </div>
        <div className="relative">
          <Input className="h-10 pr-8" placeholder="" />
          <Globe className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </div>
  );

  const renderChatOutputNode = () => (
    <div className="space-y-4">
      <div className="border-t pt-4">
        <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground">
          Share initial analysis in the created channel, with appropriate
          citations and source references
        </div>
      </div>
    </div>
  );

  const renderStructuredOutputNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Parse and format agent responses into structured data formats.
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Output Schema</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <div className="relative">
          <Textarea
            placeholder="Define JSON schema..."
            defaultValue='{"type": "object", "properties": {"title": {"type": "string"}}}'
            className="min-h-[60px] pr-8 font-mono text-xs"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-6 w-6"
            onClick={() => {
              setNodeExpandText(
                '{"type": "object", "properties": {"title": {"type": "string"}}}',
              );
              setShowNodeExpandModal(true);
            }}
          >
            <Expand className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Format</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <Select defaultValue="json">
          <SelectTrigger className="h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="json">JSON</SelectItem>
            <SelectItem value="yaml">YAML</SelectItem>
            <SelectItem value="xml">XML</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Input</label>
          <Info className="h-3 w-3 text-muted-foreground" />
          <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto" />
        </div>
        <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground flex items-center gap-2">
          <div className="w-4 h-4 bg-muted rounded flex items-center justify-center">
            <span className="text-xs">📋</span>
          </div>
          Receiving raw text data
        </div>
      </div>
    </div>
  );

  const renderParserNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Extract and parse specific data from text using patterns and rules.
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Parser Type</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <Select defaultValue="regex">
          <SelectTrigger className="h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="regex">Regular Expression</SelectItem>
            <SelectItem value="json">JSON Parser</SelectItem>
            <SelectItem value="csv">CSV Parser</SelectItem>
            <SelectItem value="xml">XML Parser</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Pattern</label>
          <Info className="h-3 w-3 text-muted-foreground" />
        </div>
        <div className="relative">
          <Input
            placeholder="Enter parsing pattern..."
            defaultValue="/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g"
            className="h-10 pr-8 font-mono text-xs"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-1/2 right-2 transform -translate-y-1/2 h-6 w-6"
            onClick={() => {
              setNodeExpandText(
                "/\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Z|a-z]{2,}\\b/g",
              );
              setShowNodeExpandModal(true);
            }}
          >
            <Expand className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Input</label>
          <Info className="h-3 w-3 text-muted-foreground" />
          <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto" />
        </div>
        <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground flex items-center gap-2">
          <div className="w-4 h-4 bg-muted rounded flex items-center justify-center">
            <span className="text-xs">🔍</span>
          </div>
          Receiving text to parse
        </div>
      </div>
    </div>
  );

  const renderWebhookNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Webhook to be called on creation of Major incident
      </div>

      {node.data.toolMode && (
        <div className="border-t pt-4">
          <div className="text-sm font-medium mb-3">Input payload</div>

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Major incident ticket id
              </label>
              <Input className="h-8" placeholder="" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Service impacted
              </label>
              <Input className="h-8" placeholder="Enter service name" />
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderConfluenceNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Query the knowledge base to find any documents, relevant runbooks, or
        architecture diagrams around the major incident reported
      </div>

      {node.data.toolMode && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Query</label>
            <Info className="h-3 w-3 text-muted-foreground" />
          </div>
          <Input
            defaultValue="{knowledge_query}"
            className="h-10 font-mono text-sm"
          />
        </div>
      )}
    </div>
  );

  const renderSharePointNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Query SharePoint knowledge base to find relevant documents and
        information
      </div>

      {node.data.toolMode && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Query</label>
            <Info className="h-3 w-3 text-muted-foreground" />
          </div>
          <Input
            defaultValue="{knowledge_query}"
            className="h-10 font-mono text-sm"
          />
        </div>
      )}
    </div>
  );

  const renderSalesforceCRMNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Lookup CRM for team members on schedule and stakeholders as per impacted
        services
      </div>

      {node.data.toolMode && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Query</label>
            <Info className="h-3 w-3 text-muted-foreground" />
          </div>
          <Input
            defaultValue="{knowledge_query} and {Impacted_Geographies}"
            className="h-10 font-mono text-sm"
          />
        </div>
      )}
    </div>
  );

  const renderPostgreSQLNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Query database (PostgreSQL) to fetch historical incident data, patterns,
        and resolutions for similar past incidents
      </div>

      {node.data.toolMode && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Database Query</label>
            <Info className="h-3 w-3 text-muted-foreground" />
          </div>
          <Input
            defaultValue="{Database_Query}"
            className="h-10 font-mono text-sm"
          />
        </div>
      )}
    </div>
  );

  const renderMSTeamsSlackNode = () => (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Creates an MS Teams / Slack channel with the identified set of humans
        agents and stakeholders
      </div>

      {node.data.toolMode && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Users List</label>
            <Info className="h-3 w-3 text-muted-foreground" />
          </div>
          <Input
            defaultValue="{Users_list []}"
            className="h-10 font-mono text-sm"
          />
        </div>
      )}
    </div>
  );

  const renderObserveNode = () => (
    <div className="space-y-4">
      <div className="border-t pt-4">
        <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground space-y-3">
          <div className="flex items-start gap-2">
            <span className="font-semibold">•</span>
            <div>
              <span className="font-semibold">Escalate (Score ≥ 0.80):</span>{" "}
              High-confidence incidents sent immediately to response teams
            </div>
          </div>

          <div className="flex items-start gap-2">
            <span className="font-semibold">•</span>
            <div>
              <span className="font-semibold">Monitor (Score 0.60-0.79):</span>{" "}
              Medium-confidence incidents tracked for emerging patterns
            </div>
          </div>

          <div className="flex items-start gap-2">
            <span className="font-semibold">•</span>
            <div>
              <span className="font-semibold">Dismiss (Score &lt; 0.60):</span>{" "}
              Low-confidence noise filtered out
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDefaultNode = () => (
    <div className="space-y-2">
      {node.data.description && (
        <div className="text-xs text-muted-foreground mb-2 line-clamp-2">
          {node.data.description}
        </div>
      )}

      {node.type === "language-model" && (
        <div className="text-xs text-muted-foreground">
          {node.data.provider || "OpenAI"} / {node.data.model || "gpt-4o"}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Minimal Card */}
      <div
        className={`absolute node cursor-move rounded-lg shadow-md border-2 bg-white ${getNodeColor(node.type)} ${
          isSelected ? "ring-2 ring-primary shadow-xl" : ""
        } ${isDragging ? "opacity-80" : ""}`}
        data-node-id={node.id}
        style={{
          left: `${node.position.x}px`,
          top: `${node.position.y}px`,
          width: "280px",
          minHeight: "120px",
          zIndex: isSelected ? 10 : 5,
        }}
        onClick={onNodeClick(node)}
        onMouseDown={onNodeMouseDown(node)}
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        {/* Delete button when selected */}
        {isSelected && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute -top-8 right-0 h-6 w-6 p-0 text-red-500 hover:text-red-600 bg-white border shadow-sm"
            onClick={(e) => {
              e.stopPropagation();
              onDeleteNode(node.id);
            }}
          >
            <X className="h-3 w-3" />
          </Button>
        )}

        <div className="p-4">
          {/* Header with Icon, Title, Description */}
          <div className="flex items-center gap-3">
            {node.type === "agent" ? (
              getNodeIcon()
            ) : (
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center text-lg flex-shrink-0">
                {getNodeIcon()}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm mb-1">{getNodeTitle()}</div>
              <div className="text-xs text-muted-foreground line-clamp-2">
                {getNodeDescription()}
              </div>
            </div>
          </div>
        </div>

        {/* Connection points */}
        {node.type === "agent" ? (
          <>
            <div
              className={`connection-point absolute -left-2 w-4 h-4 rounded-full border-2 border-white cursor-crosshair hover:scale-110 transition-transform duration-150 z-20 ${
                isConnecting && connectionStart === node.id
                  ? "bg-teal-500 shadow-lg shadow-teal-500/50"
                  : "bg-teal-500 shadow-md hover:shadow-lg hover:shadow-teal-500/50"
              }`}
              style={{
                top: "80px",
                filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))",
                pointerEvents: "all",
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
                onConnectionPointMouseDown(node.id, false)(e);
              }}
              onMouseUp={(e) => {
                e.stopPropagation();
                onConnectionPointMouseUp(node.id, false)(e);
              }}
              data-connection-point="tools"
              data-node-id={node.id}
            />
            <div
              className={`connection-point absolute -left-2 w-4 h-4 rounded-full border-2 border-white cursor-crosshair hover:scale-110 transition-transform duration-150 z-20 ${
                isConnecting && connectionStart === node.id
                  ? "bg-blue-500 shadow-lg shadow-blue-500/50"
                  : "bg-blue-500 shadow-md hover:shadow-lg hover:shadow-blue-500/50"
              }`}
              style={{
                top: "30px",
                filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))",
                pointerEvents: "all",
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
                onConnectionPointMouseDown(node.id, false)(e);
              }}
              onMouseUp={(e) => {
                e.stopPropagation();
                onConnectionPointMouseUp(node.id, false)(e);
              }}
              data-connection-point="input"
              data-node-id={node.id}
            />
            <div
              className={`connection-point absolute -right-2 top-1/2 w-4 h-4 rounded-full transform -translate-y-1/2 border-2 border-white cursor-crosshair hover:scale-110 transition-transform duration-150 z-20 ${
                isConnecting && connectionStart === node.id
                  ? "bg-purple-500 shadow-lg shadow-purple-500/50"
                  : "bg-purple-500 shadow-md hover:shadow-lg hover:shadow-purple-500/50"
              }`}
              onMouseDown={(e) => {
                e.stopPropagation();
                onConnectionPointMouseDown(node.id, true)(e);
              }}
              onMouseUp={(e) => {
                e.stopPropagation();
                onConnectionPointMouseUp(node.id, true)(e);
              }}
              data-connection-point="output"
              data-node-id={node.id}
              style={{
                filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))",
                pointerEvents: "all",
              }}
            />
          </>
        ) : (
          <>
            <div
              className={`connection-point absolute -left-2 top-1/2 w-4 h-4 rounded-full transform -translate-y-1/2 border-2 border-white cursor-crosshair hover:scale-110 transition-transform duration-150 z-20 ${
                isConnecting && connectionStart === node.id
                  ? "bg-blue-500 shadow-lg shadow-blue-500/50"
                  : "bg-blue-500 shadow-md hover:shadow-lg hover:shadow-blue-500/50"
              }`}
              onMouseDown={(e) => {
                e.stopPropagation();
                onConnectionPointMouseDown(node.id, false)(e);
              }}
              onMouseUp={(e) => {
                e.stopPropagation();
                onConnectionPointMouseUp(node.id, false)(e);
              }}
              data-connection-point="input"
              data-node-id={node.id}
              style={{
                filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))",
                pointerEvents: "all",
              }}
            />
            <div
              className={`connection-point absolute -right-2 top-1/3 w-4 h-4 rounded-full transform -translate-y-1/2 border-2 border-white cursor-crosshair hover:scale-110 transition-transform duration-150 z-20 ${
                isConnecting && connectionStart === node.id
                  ? "bg-purple-500 shadow-lg shadow-purple-500/50"
                  : "bg-purple-500 shadow-md hover:shadow-lg hover:shadow-purple-500/50"
              }`}
              onMouseDown={(e) => {
                e.stopPropagation();
                onConnectionPointMouseDown(node.id, true)(e);
              }}
              onMouseUp={(e) => {
                e.stopPropagation();
                onConnectionPointMouseUp(node.id, true)(e);
              }}
              data-connection-point="output"
              data-node-id={node.id}
              style={{
                filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))",
                pointerEvents: "all",
              }}
            />
          </>
        )}
      </div>
    </>
  );
};

// Animated Flow Arrow Component
interface AnimatedFlowArrowProps {
  path: string;
  startTime: number;
}

const AnimatedFlowArrow: React.FC<AnimatedFlowArrowProps> = ({
  path,
  startTime,
}) => {
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, []);

  // Calculate animation progress (0 to 1, repeating every 2 seconds)
  const elapsed = (currentTime - startTime) / 1000; // Convert to seconds
  const progress = (elapsed % 2) / 2; // 2-second cycle

  // Parse the curved path to get control points
  const pathMatch = path.match(
    /M\s*([\d.-]+)\s*([\d.-]+)\s*C\s*([\d.-]+)\s*([\d.-]+),\s*([\d.-]+)\s*([\d.-]+),\s*([\d.-]+)\s*([\d.-]+)/,
  );
  if (!pathMatch) return null;

  const startX = parseFloat(pathMatch[1]);
  const startY = parseFloat(pathMatch[2]);
  const cp1X = parseFloat(pathMatch[3]);
  const cp1Y = parseFloat(pathMatch[4]);
  const cp2X = parseFloat(pathMatch[5]);
  const cp2Y = parseFloat(pathMatch[6]);
  const endX = parseFloat(pathMatch[7]);
  const endY = parseFloat(pathMatch[8]);

  // Calculate position along the cubic Bezier curve
  const t = progress;
  const oneMinusT = 1 - t;
  const oneMinusTSquared = oneMinusT * oneMinusT;
  const oneMinusTCubed = oneMinusTSquared * oneMinusT;
  const tSquared = t * t;
  const tCubed = tSquared * t;

  const currentX =
    oneMinusTCubed * startX +
    3 * oneMinusTSquared * t * cp1X +
    3 * oneMinusT * tSquared * cp2X +
    tCubed * endX;
  const currentY =
    oneMinusTCubed * startY +
    3 * oneMinusTSquared * t * cp1Y +
    3 * oneMinusT * tSquared * cp2Y +
    tCubed * endY;

  // Calculate tangent for rotation (derivative of Bezier curve)
  const tangentX =
    3 * oneMinusTSquared * (cp1X - startX) +
    6 * oneMinusT * t * (cp2X - cp1X) +
    3 * tSquared * (endX - cp2X);
  const tangentY =
    3 * oneMinusTSquared * (cp1Y - startY) +
    6 * oneMinusT * t * (cp2Y - cp1Y) +
    3 * tSquared * (endY - cp2Y);
  const angle = Math.atan2(tangentY, tangentX) * (180 / Math.PI);

  return (
    <g>
      {/* Moving arrow */}
      <g transform={`translate(${currentX}, ${currentY}) rotate(${angle})`}>
        <polygon
          points="-12,-6 12,0 -12,6 -6,0"
          fill="#10b981"
          stroke="#059669"
          strokeWidth="2"
          style={{
            filter: "drop-shadow(0 2px 8px rgba(16, 185, 129, 0.8))",
          }}
        />
      </g>
    </g>
  );
};

export default FlowCanvas;
