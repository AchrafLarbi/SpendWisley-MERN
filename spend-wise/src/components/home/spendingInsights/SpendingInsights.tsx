import React from "react";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiTrendingDown,
  FiAlertCircle,
  FiCheckCircle,
  FiInfo,
} from "react-icons/fi";
import "./spendingInsights.scss";

interface Insight {
  id: string;
  type: "positive" | "warning" | "neutral";
  title: string;
  description: string;
  metric?: string;
}

interface SpendingInsightsProps {
  insights?: Insight[];
}

const defaultInsights: Insight[] = [
  {
    id: "1",
    type: "positive",
    title: "Spending Down 12%",
    description:
      "You spent less this month compared to last month. Keep it up!",
    metric: "-$320",
  },
  {
    id: "2",
    type: "warning",
    title: "Food & Dining Alert",
    description: "You've spent 80% of your food budget with 10 days left.",
    metric: "$480/$600",
  },
  {
    id: "3",
    type: "neutral",
    title: "Savings Goal Progress",
    description: "You're on track to reach your Emergency Fund goal by June.",
    metric: "65%",
  },
  {
    id: "4",
    type: "positive",
    title: "Subscription Savings",
    description: "Canceling unused subscriptions saved you $45 this month.",
    metric: "+$45",
  },
];

const SpendingInsights: React.FC<SpendingInsightsProps> = ({
  insights = defaultInsights,
}) => {
  const getIcon = (type: Insight["type"]) => {
    switch (type) {
      case "positive":
        return <FiCheckCircle />;
      case "warning":
        return <FiAlertCircle />;
      default:
        return <FiInfo />;
    }
  };

  const getIconColor = (type: Insight["type"]) => {
    switch (type) {
      case "positive":
        return "#10b981";
      case "warning":
        return "#f59e0b";
      default:
        return "#6366f1";
    }
  };

  return (
    <div className="spending-insights">
      <div className="spending-insights__header">
        <h3>Smart Insights</h3>
        <span className="spending-insights__badge">AI Powered</span>
      </div>

      <div className="spending-insights__list">
        {insights.map((insight, index) => (
          <motion.div
            key={insight.id}
            className={`insight-card insight-card--${insight.type}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div
              className="insight-card__icon"
              style={{
                backgroundColor: `${getIconColor(insight.type)}15`,
                color: getIconColor(insight.type),
              }}
            >
              {getIcon(insight.type)}
            </div>
            <div className="insight-card__content">
              <div className="insight-card__header">
                <h4>{insight.title}</h4>
                {insight.metric && (
                  <span
                    className="insight-card__metric"
                    style={{ color: getIconColor(insight.type) }}
                  >
                    {insight.metric}
                  </span>
                )}
              </div>
              <p>{insight.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SpendingInsights;
