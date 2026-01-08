import { useState, useRef, useEffect } from "react";
import { useChatHistory, useSendMessage, useClearChat } from "@/hooks/use-chat";
import { ChatMessage } from "@/components/ChatMessage";
import { SuggestedQuestions } from "@/components/SuggestedQuestions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, Trash2, GraduationCap, Sparkles, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const { data: history, isLoading: isHistoryLoading } = useChatHistory();
  const { mutate: sendMessage, isPending: isSending } = useSendMessage();
  const { mutate: clearChat, isPending: isClearing } = useClearChat();

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isSending]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    sendMessage(inputValue);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background flex items-center justify-center p-4 md:p-6 lg:p-8">
      
      <Card className="w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden border-border/60 shadow-xl shadow-black/5 rounded-2xl bg-white/80 backdrop-blur-sm">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-white/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2.5 rounded-xl">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">
                Institute Assistant
              </h1>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Online & Ready to Help
              </p>
            </div>
          </div>

          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => clearChat()}
            disabled={isClearing || !history?.length}
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            title="Clear conversation"
          >
            {isClearing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
          </Button>
        </div>

        {/* Chat Area */}
        <div 
          className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 bg-slate-50/50 relative"
          ref={scrollRef}
        >
          {isHistoryLoading ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-primary/50" />
              <p className="text-sm font-medium">Loading conversation history...</p>
            </div>
          ) : history?.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-0 animate-in fade-in zoom-in duration-500">
              <div className="bg-gradient-to-tr from-primary/10 to-accent/20 p-6 rounded-full mb-6 ring-1 ring-primary/5 shadow-inner">
                <Sparkles className="w-12 h-12 text-primary/80" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Welcome to the Institute!</h2>
              <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">
                I'm your virtual assistant. I can help you with information about courses, fees, timings, and campus facilities. Ask me anything!
              </p>
              <div className="w-full max-w-lg">
                <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Suggested Questions</p>
                <SuggestedQuestions 
                  onSelect={(q) => {
                    sendMessage(q);
                  }}
                  disabled={isSending}
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-end min-h-full">
              {history?.map((msg) => (
                <ChatMessage 
                  key={msg.id}
                  role={msg.role as "user" | "bot"}
                  content={msg.content}
                  createdAt={msg.createdAt}
                />
              ))}
              
              {isSending && (
                <div className="flex gap-4 items-center animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div className="bg-white border px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                    <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t">
          {history && history.length > 0 && (
            <div className="mb-3 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-none">
              <SuggestedQuestions 
                onSelect={(q) => sendMessage(q)} 
                disabled={isSending}
              />
            </div>
          )}
          
          <div className="relative flex items-center gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your question here..."
              disabled={isSending}
              className="pr-12 py-6 text-base rounded-xl border-border/60 bg-secondary/20 focus-visible:ring-primary/20 focus-visible:border-primary transition-all shadow-sm"
            />
            <Button 
              size="icon" 
              onClick={handleSend}
              disabled={!inputValue.trim() || isSending}
              className="absolute right-1.5 h-9 w-9 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
            >
              {isSending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>
          <div className="mt-2 text-center">
             <p className="text-[10px] text-muted-foreground/60">
               AI responses may vary. For official inquiries, please contact administration.
             </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Helper icon component since it was missing in imports
function Bot({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  );
}
