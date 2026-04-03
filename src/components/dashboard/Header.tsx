import { useDashboard, Role } from "@/context/DashboardContext";
import { motion } from "framer-motion";
import { Shield, Eye, LayoutDashboard } from "lucide-react";

const Header = () => {
  const { role, setRole } = useDashboard();

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 lg:mb-8"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl gradient-primary">
          <LayoutDashboard className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-bold">Finance Dashboard</h1>
          <p className="text-sm text-muted-foreground">Track your financial activity</p>
        </div>
      </div>

      <div className="flex items-center gap-2 p-1 bg-secondary rounded-lg border border-border">
        {(["admin", "viewer"] as Role[]).map(r => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
              role === r
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {r === "admin" ? <Shield className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span className="capitalize">{r}</span>
          </button>
        ))}
      </div>
    </motion.header>
  );
};

export default Header;
