import { motion } from "framer-motion";
import { FileText, Lightbulb, Shield, ArrowRight } from "lucide-react";

interface DashboardData {
  summary?: string;
  key_insights?: string[] | string;
  risk_score?: number | string;
  recommendation?: string;
  [key: string]: unknown;
}

interface DashboardCardsProps {
  data: DashboardData;
}

const icons = {
  summary: FileText,
  insights: Lightbulb,
  risk: Shield,
  recommendation: ArrowRight,
};

const Card = ({ title, icon: Icon, children, index, className = "" }: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  index: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.12, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    className={`glass-card rounded-2xl p-6 ${className}`}
  >
    <div className="flex items-center gap-2.5 mb-4">
      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <h3 className="text-sm font-semibold tracking-wide text-foreground uppercase">{title}</h3>
    </div>
    {children}
  </motion.div>
);

const DashboardCards = ({ data }: DashboardCardsProps) => {
  const insights = Array.isArray(data.key_insights)
    ? data.key_insights
    : typeof data.key_insights === "string"
      ? data.key_insights.split("\n").filter(Boolean)
      : [];

  const riskScore = data.risk_score ?? "—";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto w-full">
      <Card title="Summary" icon={icons.summary} index={0} className="md:col-span-2">
        <p className="text-sm leading-relaxed text-secondary-foreground">
          {data.summary || "No summary available."}
        </p>
      </Card>

      <Card title="Risk Score" icon={icons.risk} index={1} className="md:col-span-1">
        <div className="flex flex-col items-center justify-center py-4">
          <span className="text-5xl font-bold tracking-tight tabular-nums text-foreground">
            {riskScore}
          </span>
          <span className="text-xs text-muted-foreground mt-2 font-medium">out of 100</span>
        </div>
      </Card>

      <Card title="Key Insights" icon={icons.insights} index={2} className="md:col-span-2">
        {insights.length > 0 ? (
          <ul className="space-y-3">
            {insights.map((insight, idx) => (
              <li key={idx} className="text-sm leading-relaxed text-secondary-foreground flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No insights available.</p>
        )}
      </Card>

      <Card title="Recommendation" icon={icons.recommendation} index={3} className="md:col-span-1">
        <p className="text-sm leading-relaxed text-secondary-foreground">
          {data.recommendation || "No recommendation available."}
        </p>
      </Card>
    </div>
  );
};

export default DashboardCards;
