import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import RequestInput from "@/components/RequestInput";
import LoadingPipeline from "@/components/LoadingPipeline";
import DashboardCards from "@/components/DashboardCards";
import ParticleBackground from "@/components/ParticleBackground";
import { BrainCircuit } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

const API_URL = "https://reflective-leatha-unspectacularly.ngrok-free.dev/webhook-test/analyze-test";

const Index = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (request: string) => {
    setStatus("loading");
    setError(null);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ request }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const json = await res.json();
      setData(json);
      setStatus("success");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setStatus("error");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <ParticleBackground />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-16 sm:py-24">
        <motion.header
          className="text-center mb-14"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <BrainCircuit className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              AI Decision Agent
            </h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Transform complex queries into structured, actionable business intelligence.
          </p>
        </motion.header>

        <AnimatePresence mode="wait">
          {status === "idle" && (
            <motion.div key="input" exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}>
              <RequestInput onSubmit={handleSubmit} disabled={false} />
            </motion.div>
          )}

          {status === "loading" && (
            <motion.div key="loading" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
              <LoadingPipeline />
            </motion.div>
          )}

          {status === "success" && data && (
            <motion.div key="dashboard">
              <DashboardCards data={data} />
              <div className="flex justify-center mt-10">
                <button
                  onClick={handleReset}
                  className="text-sm text-muted-foreground hover:text-foreground transition-all duration-200 
                    px-5 py-2.5 rounded-xl glass-card hover:border-primary/20"
                >
                  ← New analysis
                </button>
              </div>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              key="error"
              className="text-center space-y-4 max-w-md mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="glass-card rounded-2xl p-8">
                <p className="text-sm text-destructive mb-4">{error}</p>
                <button
                  onClick={handleReset}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  ← Try again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
