import { useDashboard } from "@/context/DashboardContext";
import { categories, Category, TransactionType } from "@/data/mockData";
import { motion } from "framer-motion";
import { Search, ArrowUpDown, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import AddTransactionDialog from "./AddTransactionDialog";

const TransactionsTable = () => {
  const {
    role, filteredTransactions, searchQuery, setSearchQuery,
    filterType, setFilterType, filterCategory, setFilterCategory,
    sortField, setSortField, sortOrder, setSortOrder, deleteTransaction,
  } = useDashboard();

  const [showAdd, setShowAdd] = useState(false);

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortOrder("desc"); }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-card p-5 lg:p-6"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Transactions</h3>
          <p className="text-lg font-bold">Recent Activity</p>
        </div>
        {role === "admin" && (
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" /> Add Transaction
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <select
          value={filterType}
          onChange={e => setFilterType(e.target.value as TransactionType | "all")}
          className="px-3 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value as Category | "all")}
          className="px-3 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {(["date", "amount", "category"] as const).map(field => (
                <th key={field} className="text-left py-3 px-3 text-muted-foreground font-medium">
                  <button onClick={() => toggleSort(field)} className="flex items-center gap-1 hover:text-foreground transition-colors capitalize">
                    {field} <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
              ))}
              <th className="text-left py-3 px-3 text-muted-foreground font-medium">Description</th>
              <th className="text-left py-3 px-3 text-muted-foreground font-medium">Type</th>
              {role === "admin" && <th className="py-3 px-3" />}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={role === "admin" ? 6 : 5} className="py-12 text-center text-muted-foreground">
                  No transactions found.
                </td>
              </tr>
            ) : (
              filteredTransactions.map(t => (
                <tr key={t.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                  <td className="py-3 px-3 font-mono text-muted-foreground text-xs">{t.date}</td>
                  <td className={`py-3 px-3 font-mono font-medium ${t.type === "income" ? "text-income" : "text-expense"}`}>
                    {t.type === "income" ? "+" : "-"}${t.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-md bg-secondary text-xs text-secondary-foreground">{t.category}</span>
                  </td>
                  <td className="py-3 px-3 text-foreground">{t.description}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs font-medium uppercase ${t.type === "income" ? "text-income" : "text-expense"}`}>
                      {t.type}
                    </span>
                  </td>
                  {role === "admin" && (
                    <td className="py-3 px-3">
                      <button onClick={() => deleteTransaction(t.id)} className="p-1 text-muted-foreground hover:text-expense transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showAdd && <AddTransactionDialog onClose={() => setShowAdd(false)} />}
    </motion.div>
  );
};

export default TransactionsTable;
