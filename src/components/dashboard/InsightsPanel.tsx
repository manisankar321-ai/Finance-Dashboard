import { useDashboard } from "@/context/DashboardContext";
import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, TrendingDown, BarChart3 } from "lucide-react";

const InsightsPanel = () => {
  const { transactions } = useDashboard();

  const expenses = transactions.filter(t => t.type === "expense");
  const incomes = transactions.filter(t => t.type === "income");

  const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);
  const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);

  // Highest spending category
  const byCategory = expenses.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});
  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  // Monthly comparison
  const byMonth = transactions.reduce<Record<string, { income: number; expense: number }>>((acc, t) => {
    const m = t.date.slice(0, 7);
    if (!acc[m]) acc[m] = { income: 0, expense: 0 };
    acc[m][t.type] += t.amount;
    return acc;
  }, {});
  const months = Object.keys(byMonth).sort();
  const latestMonth = months[months.length - 1];
  const prevMonth = months[months.length - 2];

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : "0";

  const insights = [
    {
      icon: TrendingDown,
      title: "Highest Spending",
      value: topCategory ? `${topCategory[0]} — $${topCategory[1].toLocaleString()}` : "No data",
      color: "text-expense",
    },
    {
      icon: BarChart3,
      title: "Savings Rate",
      value: `${savingsRate}% of income saved`,
      color: "text-income",
    },
    {
      icon: TrendingUp,
      title: "Monthly Comparison",
      value: latestMonth && prevMonth
        ? `${latestMonth}: $${byMonth[latestMonth].expense.toLocaleString()} expenses vs ${prevMonth}: $${byMonth[prevMonth].expense.toLocaleString()}`
        : "Not enough data",
      color: "text-chart-2",
    },
    {
      icon: Lightbulb,
      title: "Observation",
      value: totalExpense > totalIncome * 0.7
        ? "Spending exceeds 70% of income. Consider reviewing discretionary spending."
        : "Great job! Your spending is well within budget.",
      color: "text-chart-4",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass-card p-5 lg:p-6"
    >
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Insights</h3>
      <p className="text-lg font-bold mb-5">Key Observations</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {insights.map((insight, i) => (
          <div key={i} className="p-4 rounded-lg bg-secondary/50 border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <insight.icon className={`w-4 h-4 ${insight.color}`} />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{insight.title}</span>
            </div>
            <p className="text-sm text-foreground leading-relaxed">{insight.value}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default InsightsPanel;
