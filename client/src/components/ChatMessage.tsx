import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Bot, User } from "lucide-react";
import { motion } from "framer-motion";

interface ChatMessageProps {
  role: "user" | "bot";
  content: string;
  createdAt: string | Date | null;
}

export function ChatMessage({ role, content, createdAt }: ChatMessageProps) {
  const isBot = role === "bot";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex w-full gap-3 md:gap-4 mb-6",
        isBot ? "flex-row" : "flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full border shadow-sm",
          isBot
            ? "bg-primary text-primary-foreground border-primary"
            : "bg-secondary text-secondary-foreground border-secondary-foreground/10"
        )}
      >
        {isBot ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
      </div>

      {/* Message Bubble */}
      <div
        className={cn(
          "flex max-w-[85%] flex-col gap-1 md:max-w-[75%]",
          !isBot && "items-end"
        )}
      >
        <div
          className={cn(
            "relative rounded-2xl px-5 py-3.5 text-sm shadow-sm md:text-base",
            isBot
              ? "bg-white border border-border/50 text-foreground rounded-tl-none"
              : "bg-primary text-primary-foreground rounded-tr-none shadow-md shadow-primary/20"
          )}
        >
          <div className="whitespace-pre-wrap leading-relaxed">
            {content}
          </div>
        </div>
        
        {/* Timestamp */}
        {createdAt && (
          <span className="text-[10px] text-muted-foreground px-1 font-medium">
            {format(new Date(createdAt), "h:mm a")}
          </span>
        )}
      </div>
    </motion.div>
  );
}
