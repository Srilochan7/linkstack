"use client"

import { MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

// TypeScript declaration for Blackbox widget
declare global {
  interface Window {
    Blackbox?: {
      openFeedback: () => void;
    };
  }
}

export default function FeedbackButton() {
  const handleFeedback = () => {
    if (typeof window !== 'undefined' && window.Blackbox) {
      window.Blackbox.openFeedback();
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleFeedback}
      className="gap-2 text-muted-foreground hover:text-foreground bg-transparent text-xs sm:text-sm"
    >
      <MessageSquare className="w-4 h-4" />
      <span className="hidden sm:inline">Feedback</span>
    </Button>
  );
}
