import { DashboardProvider } from "@/context/DashboardContext";
import Header from "@/components/dashboard/Header";
import SummaryCards from "@/components/dashboard/SummaryCards";
import BalanceTrendChart from "@/components/dashboard/BalanceTrendChart";
import SpendingBreakdown from "@/components/dashboard/SpendingBreakdown";
import TransactionsTable from "@/components/dashboard/TransactionsTable";
import InsightsPanel from "@/components/dashboard/InsightsPanel";

const Index = () => {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <Header />
          <SummaryCards />
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-6 mt-4 lg:mt-6">
            <div className="lg:col-span-3">
              <BalanceTrendChart />
            </div>
            <div className="lg:col-span-2">
              <SpendingBreakdown />
            </div>
          </div>
          <div className="mt-4 lg:mt-6">
            <TransactionsTable />
          </div>
          <div className="mt-4 lg:mt-6">
            <InsightsPanel />
          </div>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default Index;
