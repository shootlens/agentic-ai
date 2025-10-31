import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Eye, Code, Smartphone, Edit, Plus, ArrowLeft } from "lucide-react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

export default function CardDesigner() {
  const [selectedCard, setSelectedCard] = useState("welcome");
  const [activeTab, setActiveTab] = useState("templates");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showDesigner, setShowDesigner] = useState(false);
  const [newCardName, setNewCardName] = useState("");
  const [newCardDescription, setNewCardDescription] = useState("");
  const [cardJson, setCardJson] = useState(`{
  "type": "AdaptiveCard",
  "version": "1.5",
  "body": [
    {
      "type": "TextBlock",
      "text": "Welcome!",
      "size": "Large",
      "weight": "Bolder"
    },
    {
      "type": "TextBlock",
      "text": "This is an adaptive card example",
      "wrap": true
    }
  ],
  "actions": [
    {
      "type": "Action.Submit",
      "title": "Get Started"
    }
  ]
}`);

  const [outputSchema, setOutputSchema] = useState(`{
  "type": "object",
  "properties": {
    "action": {
      "type": "string"
    }
  }
}`);

  const templateCards = [
    {
      id: "welcome",
      name: "Welcome Card",
      description: "Greeting card for new users",
      preview: "👋 Welcome message with action button",
    },
    {
      id: "ticket-creation",
      name: "Ticket Creation",
      description: "Create support ticket form",
      preview: "🎫 Form to create new support tickets",
    },
    {
      id: "ticket-confirmation",
      name: "Ticket Confirmation",
      description: "Ticket creation confirmation",
      preview: "✅ Confirmation with ticket details",
    },
    {
      id: "user-profile",
      name: "User Profile",
      description: "Display user information",
      preview: "👤 User profile with avatar and details",
    },
    {
      id: "flight-booking",
      name: "Flight Booking",
      description: "Flight booking confirmation",
      preview: "✈️ Flight details and booking info",
    },
    {
      id: "raise-request",
      name: "Raise Request",
      description: "General request form",
      preview: "📝 Form to submit requests",
    },
    {
      id: "feedback",
      name: "Feedback Card",
      description: "Collect user feedback",
      preview: "⭐ Rating and feedback form",
    },
    {
      id: "menu",
      name: "Menu Card",
      description: "Interactive menu options",
      preview: "📋 Menu with multiple options",
    },
    {
      id: "incident",
      name: "Incident Alert",
      description: "Critical incident notification",
      preview: "🚨 Incident details with priority badge",
    },
    {
      id: "approval",
      name: "Approval Request",
      description: "Request approval with actions",
      preview: "✅ Approval form with approve/reject",
    },
    {
      id: "status",
      name: "Status Update",
      description: "Progress and status information",
      preview: "📊 Status with progress bar",
    },
  ];

  const [myCards, setMyCards] = useState([
    {
      id: "custom-1",
      name: "Custom Support Card",
      description: "My custom support ticket card",
      preview: "🎫 Custom ticket form",
      lastModified: "2 days ago",
    },
    {
      id: "custom-2",
      name: "Custom Feedback",
      description: "Modified feedback card",
      preview: "⭐ Custom feedback form",
      lastModified: "1 week ago",
    },
  ]);

  const handleCreateCard = () => {
    if (newCardName.trim()) {
      setShowCreateDialog(false);
      setShowDesigner(true);
    }
  };

  const handleEditCard = (cardId: string) => {
    setSelectedCard(cardId);
    setShowDesigner(true);
  };

  const handleSaveCard = () => {
    if (newCardName.trim()) {
      const newCard = {
        id: `custom-${Date.now()}`,
        name: newCardName,
        description: newCardDescription,
        preview: "📝 Custom card",
        lastModified: "Just now",
      };
      setMyCards([...myCards, newCard]);
    }
    setShowDesigner(false);
    setNewCardName("");
    setNewCardDescription("");
    setActiveTab("my-cards");
  };

  const handleBackToList = () => {
    setShowDesigner(false);
    setNewCardName("");
    setNewCardDescription("");
  };

  // Card Designer View
  if (showDesigner) {
    return (
      <div className="h-screen flex flex-col bg-background">
        {/* Header */}
        <div className="border-b p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleBackToList}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Cards
            </Button>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-xl font-semibold">
              {newCardName || "Adaptive Card Designer"}
            </h1>
          </div>
          <Button onClick={handleSaveCard}>Save Card</Button>
        </div>

        {/* Designer Content */}
        <div className="flex-1 overflow-hidden">
          <ResizablePanelGroup direction="horizontal" className="h-full">
            {/* Left Panel - JSON Editor */}
            <ResizablePanel defaultSize={50} minSize={30}>
              <div className="h-full flex flex-col p-4">
                <ResizablePanelGroup direction="vertical" className="flex-1">
                  <ResizablePanel defaultSize={60} minSize={30}>
                    <div className="h-full flex flex-col">
                      <div className="flex items-center justify-between mb-2">
                        <Label className="text-sm font-medium">Card JSON</Label>
                        <Button variant="outline" size="sm">
                          Format
                        </Button>
                      </div>
                      <Textarea
                        value={cardJson}
                        onChange={(e) => setCardJson(e.target.value)}
                        className="font-mono text-sm flex-1 resize-none"
                      />
                    </div>
                  </ResizablePanel>

                  <ResizableHandle withHandle />

                  <ResizablePanel defaultSize={40} minSize={20}>
                    <div className="h-full flex flex-col pt-4">
                      <Label className="text-sm font-medium mb-2">
                        Output Schema (Optional)
                      </Label>
                      <Textarea
                        value={outputSchema}
                        onChange={(e) => setOutputSchema(e.target.value)}
                        placeholder="Define output schema..."
                        className="font-mono text-sm flex-1 resize-none"
                      />
                    </div>
                  </ResizablePanel>
                </ResizablePanelGroup>
              </div>
            </ResizablePanel>

            <ResizableHandle withHandle />

            {/* Right Panel - Preview */}
            <ResizablePanel defaultSize={50} minSize={30}>
              <div className="h-full flex flex-col p-4">
                <div className="flex items-center justify-between mb-4">
                  <Label className="text-sm font-medium">Preview</Label>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Smartphone className="h-4 w-4 mr-2" />
                      Mobile
                    </Button>
                    <Button variant="outline" size="sm">
                      Desktop
                    </Button>
                  </div>
                </div>

                <Card className="flex-1 p-6 bg-muted/30 overflow-auto">
                  <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
                    <div className="space-y-4">
                      <h2 className="text-2xl font-bold">Welcome!</h2>
                      <p className="text-muted-foreground">
                        This is an adaptive card example
                      </p>
                      <Button className="w-full">Get Started</Button>
                    </div>
                  </div>
                </Card>

                <div className="text-sm text-muted-foreground text-center mt-4">
                  Preview updates automatically as you edit the JSON
                </div>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>
    );
  }

  // Card List View
  const cards = activeTab === "templates" ? templateCards : myCards;

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Adaptive Cards</h1>
          <p className="text-muted-foreground">
            Design and preview Microsoft Adaptive Cards for your agents
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="my-cards">My Cards</TabsTrigger>
          </TabsList>
        </Tabs>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Card
        </Button>
      </div>

      {/* Create Card Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create New Card</DialogTitle>
            <DialogDescription>
              Enter card details to start designing your adaptive card
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="card-name">Card Name</Label>
              <Input
                id="card-name"
                placeholder="Enter card name"
                value={newCardName}
                onChange={(e) => setNewCardName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="card-description">Description</Label>
              <Textarea
                id="card-description"
                placeholder="Describe what this card does"
                value={newCardDescription}
                onChange={(e) => setNewCardDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateCard} disabled={!newCardName.trim()}>
              Continue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Card
            key={card.id}
            className="overflow-hidden cursor-pointer transition-all hover:shadow-md"
            onClick={() => handleEditCard(card.id)}
          >
            {/* Card Preview */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 border-b">
              <div className="bg-white rounded-lg shadow-sm p-3 min-h-[120px] flex items-center justify-center">
                <div className="text-center space-y-2">
                  <div className="text-3xl">{card.preview.split(" ")[0]}</div>
                  <div className="text-xs text-muted-foreground">{card.preview.substring(2)}</div>
                </div>
              </div>
            </div>
            
            {/* Card Info */}
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium">{card.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {card.description}
                  </p>
                  {"lastModified" in card && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Modified {String(card.lastModified)}
                    </p>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEditCard(card.id);
                  }}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}