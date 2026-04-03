import React, { createContext, useContext, useState, useMemo, useCallback } from "react";
import { transactions as initialTransactions, Transaction, Category, TransactionType } from "@/data/mockData";

export type Role = "admin" | "viewer";
export type SortField = "date" | "amount" | "category";
export type SortOrder = "asc" | "desc";

interface DashboardState {
  role: Role;
  setRole: (role: Role) => void;
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  filterType: TransactionType | "all";
  setFilterType: (t: TransactionType | "all") => void;
  filterCategory: Category | "all";
  setFilterCategory: (c: Category | "all") => void;
  sortField: SortField;
  setSortField: (f: SortField) => void;
  sortOrder: SortOrder;
  setSortOrder: (o: SortOrder) => void;
  filteredTransactions: Transaction[];
}

const DashboardContext = createContext<DashboardState | null>(null);

export const useDashboard = () => {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be within DashboardProvider");
  return ctx;
};

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>("admin");
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<TransactionType | "all">("all");
  const [filterCategory, setFilterCategory] = useState<Category | "all">("all");
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const addTransaction = useCallback((t: Omit<Transaction, "id">) => {
    setTransactions(prev => [{ ...t, id: crypto.randomUUID() }, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
    }

    if (filterType !== "all") {
      result = result.filter(t => t.type === filterType);
    }

    if (filterCategory !== "all") {
      result = result.filter(t => t.category === filterCategory);
    }

    result.sort((a, b) => {
      let cmp = 0;
      if (sortField === "date") cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      else if (sortField === "amount") cmp = a.amount - b.amount;
      else cmp = a.category.localeCompare(b.category);
      return sortOrder === "asc" ? cmp : -cmp;
    });

    return result;
  }, [transactions, searchQuery, filterType, filterCategory, sortField, sortOrder]);

  return (
    <DashboardContext.Provider value={{
      role, setRole, transactions, addTransaction, deleteTransaction,
      searchQuery, setSearchQuery, filterType, setFilterType,
      filterCategory, setFilterCategory, sortField, setSortField,
      sortOrder, setSortOrder, filteredTransactions,
    }}>
      {children}
    </DashboardContext.Provider>
  );
};
