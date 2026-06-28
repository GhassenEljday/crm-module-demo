import { Opportunity, isOverdue, isStagnant } from "@/lib/types";
import { FC } from "react";

interface ProblemBadgeProps {
  opportunity: Opportunity;
}

/**
 * 
 * @param opportunity
 * @returns Info Card
 */
const ProblemBadge: FC<ProblemBadgeProps> = ({ opportunity }) => {
  if (isOverdue(opportunity)) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
        Overdue
      </span>
    );
  }

  if (isStagnant(opportunity)) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-700">
        Stagnant
      </span>
    );
  }

  return null;
};

export default ProblemBadge;
