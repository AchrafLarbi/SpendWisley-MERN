import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiTarget,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiTrendingUp,
} from "react-icons/fi";
import { useCurrency } from "../../../utils/currency";
import "./budgetGoals.scss";

interface BudgetGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  category: string;
  deadline: string;
  color: string;
}

interface BudgetGoalsProps {
  goals?: BudgetGoal[];
  onAddGoal?: () => void;
  onEditGoal?: (goal: BudgetGoal) => void;
  onDeleteGoal?: (id: string) => void;
}

const defaultGoals: BudgetGoal[] = [
  {
    id: "1",
    name: "Emergency Fund",
    targetAmount: 10000,
    currentAmount: 6500,
    category: "Savings",
    deadline: "2026-06-01",
    color: "#10b981",
  },
  {
    id: "2",
    name: "New Laptop",
    targetAmount: 2000,
    currentAmount: 800,
    category: "Electronics",
    deadline: "2026-03-01",
    color: "#6366f1",
  },
  {
    id: "3",
    name: "Vacation Fund",
    targetAmount: 5000,
    currentAmount: 1200,
    category: "Travel",
    deadline: "2026-08-01",
    color: "#f59e0b",
  },
];

const BudgetGoals: React.FC<BudgetGoalsProps> = ({
  goals = defaultGoals,
  onAddGoal,
  onEditGoal,
  onDeleteGoal,
}) => {
  const { format } = useCurrency();
  const [localGoals, setLocalGoals] = useState<BudgetGoal[]>(goals);

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="budget-goals">
      <div className="budget-goals__header">
        <div className="budget-goals__title">
          <FiTarget className="icon" />
          <h3>Budget Goals</h3>
        </div>
        <button className="budget-goals__add-btn" onClick={onAddGoal}>
          <FiPlus />
          <span>Add Goal</span>
        </button>
      </div>

      <div className="budget-goals__list">
        <AnimatePresence>
          {localGoals.map((goal, index) => {
            const progress = calculateProgress(
              goal.currentAmount,
              goal.targetAmount,
            );
            const daysRemaining = getDaysRemaining(goal.deadline);

            return (
              <motion.div
                key={goal.id}
                className="goal-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="goal-card__header">
                  <div className="goal-card__info">
                    <span
                      className="goal-card__category"
                      style={{
                        backgroundColor: `${goal.color}20`,
                        color: goal.color,
                      }}
                    >
                      {goal.category}
                    </span>
                    <h4 className="goal-card__name">{goal.name}</h4>
                  </div>
                  <div className="goal-card__actions">
                    <button onClick={() => onEditGoal?.(goal)}>
                      <FiEdit2 />
                    </button>
                    <button onClick={() => onDeleteGoal?.(goal.id)}>
                      <FiTrash2 />
                    </button>
                  </div>
                </div>

                <div className="goal-card__progress">
                  <div className="goal-card__amounts">
                    <span className="current">
                      {format(goal.currentAmount)}
                    </span>
                    <span className="target">
                      of {format(goal.targetAmount)}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-bar__fill"
                      style={{ backgroundColor: goal.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                  <div className="goal-card__stats">
                    <span className="percentage">
                      {progress.toFixed(1)}% complete
                    </span>
                    <span
                      className={`days-remaining ${daysRemaining < 30 ? "urgent" : ""}`}
                    >
                      {daysRemaining > 0
                        ? `${daysRemaining} days left`
                        : "Overdue!"}
                    </span>
                  </div>
                </div>

                <div className="goal-card__footer">
                  <div className="monthly-needed">
                    <FiTrendingUp />
                    <span>
                      {format(
                        (goal.targetAmount - goal.currentAmount) /
                          Math.max(1, Math.ceil(daysRemaining / 30)),
                      )}
                      /mo needed
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BudgetGoals;
