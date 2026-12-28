import { LayoutDashboard, Upload, List, PieChart, Wallet, Target, Sparkles, Repeat, FileText, Settings } from "lucide-react";
export const nav = [
  { slug: "", label: "Overview", icon: LayoutDashboard },
  { slug: "upload", label: "Upload Transactions", icon: Upload },
  { slug: "transactions", label: "Transactions", icon: List },
  { slug: "analytics", label: "Expense Analytics", icon: PieChart },
  { slug: "income", label: "Income & Savings", icon: Wallet },
  { slug: "budgets", label: "Budget Planner", icon: Target },
  { slug: "insights", label: "AI Insights", icon: Sparkles },
  { slug: "subscriptions", label: "Subscriptions", icon: Repeat },
  { slug: "reports", label: "Reports", icon: FileText },
  { slug: "settings", label: "Settings", icon: Settings },
];
