import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Check, BrainCircuit } from "lucide-react";

const steps = [
  "Understanding the problem",
  "Searching relevant sources",
  "Evaluating suppliers and constraints",
  "Generating structured insights",
];

const LoadingPipeline = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    steps.forEach((_, i) => {
      if (i > 0) {
        timers.push(setTimeout(() => setActiveStep(i), i * 1800));
      }
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      className="max-w-lg mx-auto w-full py-10"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="glass-card rounded-2xl p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3 pb-2 border-b border-border/40">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center">
              <BrainCircuit className="w-4.5 h-4.5 text-primary" />
            </div>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-primary animate-pulse-glow" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">AI Agent is thinking...</p>
            <p className="text-xs text-muted-foreground">Analyzing your request</p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {steps.map((step, i) => {
            const isComplete = i < activeStep;
            const isActive = i === activeStep;
            const isPending = i > activeStep;

            return (
              <motion.div
                key={step}
                className="flex items-center gap-3.5"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: i * 0.2,
                  duration: 0.4,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                {/* Indicator */}
                <div className="w-6 h-6 flex items-center justify-center shrink-0">
                  {isComplete ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center"
                    >
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </motion.div>
                  ) : isActive ? (
                    <span className="relative flex items-center justify-center w-6 h-6">
                      <span className="absolute w-5 h-5 rounded-full bg-primary/10 animate-ping" style={{ animationDuration: '2s' }} />
                      <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse-glow" />
                    </span>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/20" />
                  )}
                </div>

                {/* Label */}
                <span
                  className={`text-sm transition-colors duration-300 ${
                    isComplete
                      ? "text-muted-foreground"
                      : isActive
                        ? "text-foreground font-medium"
                        : isPending
                          ? "text-muted-foreground/50"
                          : ""
                  }`}
                >
                  {step}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="pt-2">
          <div className="h-1 rounded-full bg-muted/50 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "var(--gradient-primary)" }}
              initial={{ width: "5%" }}
              animate={{ width: `${Math.min(((activeStep + 1) / steps.length) * 100, 95)}%` }}
              transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingPipeline;
