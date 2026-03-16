import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface RequestInputProps {
  onSubmit: (request: string) => void;
  disabled: boolean;
}

const RequestInput = ({ onSubmit, disabled }: RequestInputProps) => {
  const [text, setText] = useState("");

  return (
    <motion.div
      className="max-w-2xl mx-auto w-full space-y-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="glass-card rounded-2xl p-1.5">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
          placeholder="Find aluminum automotive suppliers in Europe with delivery under 3 weeks."
          className="w-full min-h-[160px] p-5 rounded-xl bg-transparent
            input-glow border-0 outline-none text-[15px] leading-relaxed resize-none
            text-foreground placeholder:text-muted-foreground
            disabled:opacity-50"
        />
      </div>
      <Button
        variant="gradient"
        size="lg"
        onClick={() => onSubmit(text)}
        disabled={disabled || text.length <= 10}
        className="w-full"
      >
        <Sparkles className="w-4 h-4" />
        Analyze Request
      </Button>
    </motion.div>
  );
};

export default RequestInput;
