import { useDashboard } from "@/context/DashboardContext";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";

const SummaryCards = () => {
  const { transactions } = useDashboard();

  const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  const cards = [
    {
      label: "Total Balance",
      value: balance,
      icon: Wallet,
      trend: "+12.5%",
      trendUp: true,
      accent: "gradient-primary",
    },
    {
      label: "Total Income",
      value: totalIncome,
      icon: TrendingUp,
      trend: "+8.2%",
      trendUp: true,
      accent: "bg-income/10",
    },
    {
      label: "Total Expenses",
      value: totalExpenses,
      icon: TrendingDown,
      trend: "-3.1%",
      trendUp: false,
      accent: "bg-expense/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={`glass-card p-5 lg:p-6 ${i === 0 ? "glow-primary" : ""}`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">{card.label}</span>
            <div className={`p-2 rounded-lg ${card.accent}`}>
              <card.icon className={`w-4 h-4 ${i === 0 ? "text-primary-foreground" : i === 1 ? "text-income" : "text-expense"}`} />
            </div>
          </div>
          <p className="text-2xl lg:text-3xl font-bold font-mono tracking-tight">
            ${card.value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <div className="flex items-center gap-1 mt-2">
            {card.trendUp ? (
              <ArrowUpRight className="w-3.5 h-3.5 text-income" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5 text-expense" />
            )}
            <span className={`text-xs font-medium ${card.trendUp ? "text-income" : "text-expense"}`}>
              {card.trend}
            </span>
            <span className="text-xs text-muted-foreground ml-1">vs last month</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default SummaryCards;
