import { motion } from "framer-motion";

interface SuggestedQuestionsProps {
  onSelect: (question: string) => void;
  disabled?: boolean;
}

const QUESTIONS = [
  "What are the institute timings?",
  "How much are the course fees?",
  "Who can I contact for admissions?",
  "Do you offer online classes?",
  "Is there a campus library?"
];

export function SuggestedQuestions({ onSelect, disabled }: SuggestedQuestionsProps) {
  return (
    <div className="flex flex-wrap gap-2 px-4 py-2">
      {QUESTIONS.map((q, i) => (
        <motion.button
          key={q}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => onSelect(q)}
          disabled={disabled}
          className="
            text-xs md:text-sm font-medium
            px-3 py-1.5 rounded-full
            bg-secondary/50 text-secondary-foreground/80
            border border-secondary
            hover:bg-primary/5 hover:text-primary hover:border-primary/20
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-200
          "
        >
          {q}
        </motion.button>
      ))}
    </div>
  );
}
