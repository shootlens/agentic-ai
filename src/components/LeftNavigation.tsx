import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Hammer,
  Database,
  Settings,
  Briefcase,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Bot,
  Workflow,
  AppWindow,
  Wrench,
  ArrowRightLeft,
  Webhook,
  Brain,
  Cpu,
  CreditCard,
  BookText,
  Users,
  MessageSquare,
  BarChart3,
  Plug,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";

interface LeftNavigationProps {
  activeView: string;
  onViewChange: (view: string) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export default function LeftNavigation({
  activeView,
  onViewChange,
  isCollapsed = false,
  onToggleCollapse,
}: LeftNavigationProps) {
  const [expandedMenus, setExpandedMenus] = useState<{
    [key: string]: boolean;
  }>({
    build: true,
    tools: false,
    work: false,
  });

  const toggleMenu = (menu: string) => {
    setExpandedMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      view: "dashboard",
    },
    {
      id: "build",
      label: "Build",
      icon: Hammer,
      expandable: true,
      submenu: [
        { id: "agents", label: "Agents", icon: Bot, view: "agents" },
        { id: "workflow", label: "Workflow", icon: Workflow, view: "workflow" },
        { id: "app", label: "App", icon: AppWindow, view: "app" },
        {
          id: "tools",
          label: "Tools",
          icon: Wrench,
          expandable: true,
          submenu: [
            {
              id: "triggers",
              label: "Triggers",
              icon: Webhook,
              view: "inbound",
            },
            { id: "context", label: "Context", icon: Brain, view: "context" },
            {
              id: "outbound",
              label: "Outbound",
              icon: ArrowRightLeft,
              view: "outbound",
            },
          ],
        },
      ],
    },
    {
      id: "work",
      label: "Work",
      icon: Briefcase,
      expandable: true,
      submenu: [
        {
          id: "ai-human",
          label: "AI + Human",
          icon: Users,
          view: "collaboration",
        },
        {
          id: "interactions",
          label: "Interactions",
          icon: MessageSquare,
          view: "interactions",
        },
        {
          id: "analytics",
          label: "Collaboration Analytics",
          icon: BarChart3,
          view: "analytics",
        },
        { id: "embed", label: "Embed in Platform", icon: Plug, view: "embed" },
      ],
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      expandable: true,
      submenu: [
        { id: "models", label: "Models", icon: Cpu, view: "models" },
        { id: "card", label: "Card", icon: CreditCard, view: "card" },
        { id: "synonyms", label: "Synonyms", icon: BookText, view: "synonyms" },
      ],
    },
  ];

  const renderMenuItem = (item: any, level = 0, parentExpanded = false) => {
    const Icon = item.icon;
    const isExpanded = expandedMenus[item.id];
    const isActive = activeView === item.view;

    if (item.expandable) {
      return (
        <div key={item.id}>
          <Button
            variant="ghost"
            className={`w-full justify-start gap-2 hover:bg-accent ${
              level === 0 ? "" : ""
            }`}
            onClick={() => toggleMenu(item.id)}
          >
            <Icon className="h-4 w-4" />
            {!isCollapsed && (
              <>
                <span className="flex-1 text-left">{item.label}</span>
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </>
            )}
          </Button>
          {!isCollapsed && isExpanded && item.submenu && (
            <div
              className={`mt-1 space-y-1 ${level === 0 ? "bg-muted/50 rounded-lg p-2 ml-2 mr-2" : ""}`}
            >
              {item.submenu.map((subItem: any) =>
                renderMenuItem(subItem, level + 1, true),
              )}
            </div>
          )}
        </div>
      );
    }

    return (
      <Button
        key={item.id}
        variant={isActive ? "secondary" : "ghost"}
        className={`w-full justify-start gap-2 ${
          level === 1 ? "" : level === 2 ? "pl-8" : ""
        } ${isActive ? "text-primary" : ""}`}
        onClick={() => item.view && onViewChange(item.view)}
      >
        <Icon className="h-4 w-4" />
        {!isCollapsed && <span>{item.label}</span>}
      </Button>
    );
  };

  return (
    <div
      className={`${isCollapsed ? "w-16" : "w-64"} border-r bg-background h-screen flex flex-col transition-all duration-300 relative`}
    >
      <div className="p-4 border-b relative">
        <div className="flex items-center justify-between gap-2">
          {!isCollapsed && (
            <>
              <img src="/logo.png" alt="Logo" className="h-8" />
            </>
          )}
          {isCollapsed && (
            <img
              src="https://i.ibb.co/LTJZpGv/Rezolve-Monogram-Light.png"
              alt="Logo"
              className="h-8 mx-auto"
              style={{ maxWidth: "unset", width: "unset" }}
            />
          )}
        </div>
      </div>

      {/* Collapse/Expand Button - Fixed position */}
      {onToggleCollapse && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className="absolute top-4 -right-4 h-6 w-6 rounded-full border bg-background shadow-md hover:bg-accent z-50"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      )}

      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {menuItems.map((item) => renderMenuItem(item))}
      </nav>
    </div>
  );
}
