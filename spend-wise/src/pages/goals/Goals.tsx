import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiTarget,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiCheck,
  FiStar,
  FiGift,
  FiHome,
  FiTruck,
  FiBook,
  FiHeart,
} from "react-icons/fi";
import { useCurrency } from "../../utils/currency";
import "./goals.scss";

interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  icon: string;
  color: string;
  deadline: string;
  priority: "high" | "medium" | "low";
  monthlyContribution: number;
}

const iconMap: { [key: string]: React.ReactNode } = {
  star: <FiStar />,
  gift: <FiGift />,
  home: <FiHome />,
  truck: <FiTruck />,
  book: <FiBook />,
  heart: <FiHeart />,
  target: <FiTarget />,
};

const defaultGoals: SavingsGoal[] = [
  {
    id: "1",
    name: "Dream Home Down Payment",
    targetAmount: 50000,
    currentAmount: 18500,
    icon: "home",
    color: "#10b981",
    deadline: "2027-12-01",
    priority: "high",
    monthlyContribution: 1500,
  },
  {
    id: "2",
    name: "New Car Fund",
    targetAmount: 25000,
    currentAmount: 8200,
    icon: "truck",
    color: "#6366f1",
    deadline: "2026-08-01",
    priority: "medium",
    monthlyContribution: 800,
  },
  {
    id: "3",
    name: "Education Fund",
    targetAmount: 15000,
    currentAmount: 3500,
    icon: "book",
    color: "#f59e0b",
    deadline: "2027-06-01",
    priority: "medium",
    monthlyContribution: 400,
  },
  {
    id: "4",
    name: "Wedding Fund",
    targetAmount: 20000,
    currentAmount: 12000,
    icon: "heart",
    color: "#ec4899",
    deadline: "2026-05-01",
    priority: "high",
    monthlyContribution: 1200,
  },
  {
    id: "5",
    name: "Retirement Boost",
    targetAmount: 100000,
    currentAmount: 25000,
    icon: "star",
    color: "#8b5cf6",
    deadline: "2035-01-01",
    priority: "low",
    monthlyContribution: 500,
  },
];

const Goals: React.FC = () => {
  const { format } = useCurrency();
  const [goals, setGoals] = useState<SavingsGoal[]>(defaultGoals);
  const [filter, setFilter] = useState<"all" | "high" | "medium" | "low">(
    "all",
  );
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredGoals =
    filter === "all" ? goals : goals.filter((g) => g.priority === filter);

  const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const overallProgress = (totalSaved / totalTarget) * 100;

  const calculateDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const priorityColors = {
    high: "#ef4444",
    medium: "#f59e0b",
    low: "#10b981",
  };

  return (
    <div className="goals-page">
      <div className="goals-page__header">
        <div className="goals-page__title">
          <h1>Savings Goals</h1>
          <p>Track your financial dreams and milestones</p>
        </div>
        <button
          className="goals-page__add-btn"
          onClick={() => setShowAddModal(true)}
        >
          <FiPlus />
          <span>New Goal</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="goals-overview">
        <motion.div
          className="overview-card overview-card--primary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="overview-card__content">
            <span className="label">Total Saved</span>
            <span className="value">{format(totalSaved)}</span>
            <span className="target">of {format(totalTarget)} target</span>
          </div>
          <div className="overview-card__progress">
            <svg viewBox="0 0 36 36" className="circular-progress">
              <path
                className="bg"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <motion.path
                className="fill"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                initial={{ strokeDasharray: "0, 100" }}
                animate={{ strokeDasharray: `${overallProgress}, 100` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <span className="percentage">{overallProgress.toFixed(1)}%</span>
          </div>
        </motion.div>

        <motion.div
          className="overview-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="label">Active Goals</span>
          <span className="value">{goals.length}</span>
        </motion.div>

        <motion.div
          className="overview-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="label">Monthly Contributions</span>
          <span className="value">
            {format(goals.reduce((sum, g) => sum + g.monthlyContribution, 0))}
          </span>
        </motion.div>

        <motion.div
          className="overview-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <span className="label">Remaining to Save</span>
          <span className="value">{format(totalTarget - totalSaved)}</span>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="goals-filters">
        <span className="goals-filters__label">Filter by Priority:</span>
        <div className="goals-filters__buttons">
          {["all", "high", "medium", "low"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f as typeof filter)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Goals Grid */}
      <div className="goals-grid">
        <AnimatePresence mode="popLayout">
          {filteredGoals.map((goal, index) => {
            const progress = calculateProgress(
              goal.currentAmount,
              goal.targetAmount,
            );
            const daysRemaining = calculateDaysRemaining(goal.deadline);

            return (
              <motion.div
                key={goal.id}
                className="goal-card-large"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="goal-card-large__header">
                  <div
                    className="goal-card-large__icon"
                    style={{
                      backgroundColor: `${goal.color}20`,
                      color: goal.color,
                    }}
                  >
                    {iconMap[goal.icon] || <FiTarget />}
                  </div>
                  <div className="goal-card-large__info">
                    <h3>{goal.name}</h3>
                    <span
                      className="priority-badge"
                      style={{
                        backgroundColor: `${priorityColors[goal.priority]}20`,
                        color: priorityColors[goal.priority],
                      }}
                    >
                      {goal.priority} priority
                    </span>
                  </div>
                  <div className="goal-card-large__actions">
                    <button>
                      <FiEdit2 />
                    </button>
                    <button>
                      <FiTrash2 />
                    </button>
                  </div>
                </div>

                <div className="goal-card-large__progress">
                  <div className="amounts">
                    <span className="current">
                      {format(goal.currentAmount)}
                    </span>
                    <span className="target">
                      / {format(goal.targetAmount)}
                    </span>
                  </div>
                  <div className="progress-bar-large">
                    <motion.div
                      className="fill"
                      style={{ backgroundColor: goal.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                  <div className="stats">
                    <span>{progress.toFixed(1)}% complete</span>
                    <span className={daysRemaining < 60 ? "urgent" : ""}>
                      {daysRemaining > 0
                        ? `${daysRemaining} days left`
                        : "Deadline passed"}
                    </span>
                  </div>
                </div>

                <div className="goal-card-large__footer">
                  <div className="contribution">
                    <span className="label">Monthly contribution</span>
                    <span className="value">
                      {format(goal.monthlyContribution)}
                    </span>
                  </div>
                  <button className="contribute-btn">
                    <FiPlus /> Add Funds
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Goals;
