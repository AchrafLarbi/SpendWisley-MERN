import React from "react";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
  FiCreditCard,
  FiPieChart,
  FiCalendar,
} from "react-icons/fi";
import { useCurrency } from "../../../utils/currency";
import "./quickStats.scss";

interface StatItem {
  label: string;
  value: number;
  change?: number;
  icon: React.ReactNode;
  color: string;
  isPercentage?: boolean;
}

interface QuickStatsProps {
  totalBalance?: number;
  monthlyIncome?: number;
  monthlyExpenses?: number;
  savingsRate?: number;
  topCategory?: string;
  transactionCount?: number;
}

const QuickStats: React.FC<QuickStatsProps> = ({
  totalBalance = 25420,
  monthlyIncome = 8500,
  monthlyExpenses = 5200,
  savingsRate = 38.8,
  topCategory = "Food & Dining",
  transactionCount = 47,
}) => {
  const { format } = useCurrency();

  const stats: StatItem[] = [
    {
      label: "Total Balance",
      value: totalBalance,
      change: 12.5,
      icon: <FiDollarSign />,
      color: "#10b981",
    },
    {
      label: "Monthly Income",
      value: monthlyIncome,
      change: 8.2,
      icon: <FiTrendingUp />,
      color: "#6366f1",
    },
    {
      label: "Monthly Expenses",
      value: monthlyExpenses,
      change: -3.4,
      icon: <FiCreditCard />,
      color: "#f59e0b",
    },
    {
      label: "Savings Rate",
      value: savingsRate,
      icon: <FiPieChart />,
      color: "#8b5cf6",
      isPercentage: true,
    },
  ];

  return (
    <div className="quick-stats">
      <div className="quick-stats__header">
        <h3>Quick Stats</h3>
        <span className="quick-stats__period">
          <FiCalendar />
          This Month
        </span>
      </div>

      <div className="quick-stats__grid">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="stat-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <div
              className="stat-card__icon"
              style={{ backgroundColor: `${stat.color}15` }}
            >
              <span style={{ color: stat.color }}>{stat.icon}</span>
            </div>
            <div className="stat-card__content">
              <span className="stat-card__label">{stat.label}</span>
              <div className="stat-card__value-row">
                <span className="stat-card__value">
                  {stat.isPercentage ? `${stat.value}%` : format(stat.value)}
                </span>
                {stat.change && (
                  <span
                    className={`stat-card__change ${stat.change >= 0 ? "positive" : "negative"}`}
                  >
                    {stat.change >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
                    {Math.abs(stat.change)}%
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="quick-stats__footer">
        <div className="quick-stats__insight">
          <span className="label">Top Spending Category</span>
          <span className="value">{topCategory}</span>
        </div>
        <div className="quick-stats__insight">
          <span className="label">Total Transactions</span>
          <span className="value">{transactionCount}</span>
        </div>
      </div>
    </div>
  );
};

export default QuickStats;
