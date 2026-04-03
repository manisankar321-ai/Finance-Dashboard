export type TransactionType = "income" | "expense";

export type Category =
  | "Salary"
  | "Freelance"
  | "Investments"
  | "Food"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Bills"
  | "Healthcare"
  | "Education"
  | "Travel"
  | "Other";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
}

export const categories: Category[] = [
  "Salary", "Freelance", "Investments", "Food", "Transport",
  "Shopping", "Entertainment", "Bills", "Healthcare", "Education", "Travel", "Other",
];

export const incomeCategories: Category[] = ["Salary", "Freelance", "Investments"];
export const expenseCategories: Category[] = categories.filter(c => !incomeCategories.includes(c));

export const transactions: Transaction[] = [
  { id: "1", date: "2026-04-01", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: "2", date: "2026-04-01", description: "Grocery Store", amount: 85.50, category: "Food", type: "expense" },
  { id: "3", date: "2026-03-30", description: "Netflix Subscription", amount: 15.99, category: "Entertainment", type: "expense" },
  { id: "4", date: "2026-03-29", description: "Freelance Project", amount: 1200, category: "Freelance", type: "income" },
  { id: "5", date: "2026-03-28", description: "Electric Bill", amount: 120, category: "Bills", type: "expense" },
  { id: "6", date: "2026-03-27", description: "Uber Ride", amount: 24.50, category: "Transport", type: "expense" },
  { id: "7", date: "2026-03-26", description: "New Headphones", amount: 199.99, category: "Shopping", type: "expense" },
  { id: "8", date: "2026-03-25", description: "Dividend Payout", amount: 340, category: "Investments", type: "income" },
  { id: "9", date: "2026-03-24", description: "Restaurant Dinner", amount: 62.00, category: "Food", type: "expense" },
  { id: "10", date: "2026-03-23", description: "Gas Station", amount: 45.00, category: "Transport", type: "expense" },
  { id: "11", date: "2026-03-22", description: "Online Course", amount: 29.99, category: "Education", type: "expense" },
  { id: "12", date: "2026-03-20", description: "Freelance Design Work", amount: 800, category: "Freelance", type: "income" },
  { id: "13", date: "2026-03-19", description: "Pharmacy", amount: 35.00, category: "Healthcare", type: "expense" },
  { id: "14", date: "2026-03-18", description: "Coffee Shop", amount: 12.50, category: "Food", type: "expense" },
  { id: "15", date: "2026-03-17", description: "Internet Bill", amount: 59.99, category: "Bills", type: "expense" },
  { id: "16", date: "2026-03-15", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: "17", date: "2026-03-14", description: "Movie Tickets", amount: 28.00, category: "Entertainment", type: "expense" },
  { id: "18", date: "2026-03-12", description: "Flight Booking", amount: 350, category: "Travel", type: "expense" },
  { id: "19", date: "2026-03-10", description: "Gym Membership", amount: 49.99, category: "Healthcare", type: "expense" },
  { id: "20", date: "2026-03-08", description: "Clothing Store", amount: 145.00, category: "Shopping", type: "expense" },
  { id: "21", date: "2026-02-28", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: "22", date: "2026-02-25", description: "Freelance Writing", amount: 600, category: "Freelance", type: "income" },
  { id: "23", date: "2026-02-22", description: "Water Bill", amount: 40, category: "Bills", type: "expense" },
  { id: "24", date: "2026-02-20", description: "Supermarket", amount: 110, category: "Food", type: "expense" },
  { id: "25", date: "2026-02-18", description: "Spotify", amount: 9.99, category: "Entertainment", type: "expense" },
  { id: "26", date: "2026-02-15", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: "27", date: "2026-02-12", description: "Taxi", amount: 18.00, category: "Transport", type: "expense" },
  { id: "28", date: "2026-02-10", description: "Book Purchase", amount: 22.50, category: "Education", type: "expense" },
  { id: "29", date: "2026-02-05", description: "Dividend Payout", amount: 280, category: "Investments", type: "income" },
  { id: "30", date: "2026-02-01", description: "Rent", amount: 1500, category: "Bills", type: "expense" },
];

export const monthlyData = [
  { month: "Oct", income: 6800, expenses: 3200, balance: 3600 },
  { month: "Nov", income: 7100, expenses: 3800, balance: 3300 },
  { month: "Dec", income: 8200, expenses: 4500, balance: 3700 },
  { month: "Jan", income: 6400, expenses: 3100, balance: 3300 },
  { month: "Feb", income: 11280, expenses: 1700, balance: 9580 },
  { month: "Mar", income: 7540, expenses: 1242, balance: 6298 },
];
