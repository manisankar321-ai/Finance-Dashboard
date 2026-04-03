import { useDashboard } from "@/context/DashboardContext";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { motion } from "framer-motion";

const COLORS = [
  "hsl(160, 60%, 45%)",
  "hsl(200, 70%, 50%)",
  "hsl(280, 60%, 55%)",
  "hsl(35, 80%, 55%)",
  "hsl(340, 65%, 55%)",
  "hsl(180, 50%, 45%)",
  "hsl(50, 70%, 50%)",
  "hsl(220, 60%, 55%)",
];

const SpendingBreakdown = () => {
  const { transactions } = useDashboard();

  const expenses = transactions.filter(t => t.type === "expense");
  const byCategory = expenses.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});

  const data = Object.entries(byCategory)
    .map(([name, value]) => ({ name, value: +value.toFixed(2) }))
    .sort((a, b) => b.value - a.value);

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-5 lg:p-6"
    >
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Spending Breakdown</h3>
      <p className="text-lg font-bold mb-4">By Category</p>

      <div className="h-[200px] mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={2} strokeWidth={0}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "hsl(220, 18%, 12%)",
                border: "1px solid hsl(220, 14%, 18%)",
                borderRadius: "0.75rem",
                fontSize: "13px",
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-2 max-h-[120px] overflow-y-auto">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
              <span className="text-secondary-foreground">{d.name}</span>
            </div>
            <span className="font-mono text-muted-foreground">{((d.value / total) * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SpendingBreakdown;
