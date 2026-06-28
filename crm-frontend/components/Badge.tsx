import { Opportunity } from "@/lib/types";
import { FC } from "react";

interface BadgeProps {
  opportunity: Opportunity;
}

const stageColors: Record<string, string> = {
  LEAD: "bg-gray-100 text-gray-600",
  QUALIFIED: "bg-blue-100 text-blue-700",
  PROPOSAL: "bg-purple-100 text-purple-700",
  NEGOTIATION: "bg-yellow-100 text-yellow-700",
  WON: "bg-green-100 text-green-700",
  LOST: "bg-red-100 text-red-700",
};

/**
 *
 * @param opportunity
 * @returns A ready to use badge
 */
const Badge: FC<BadgeProps> = ({ opportunity }) => {
  return (
    <div
      className={`text-xs px-2 py-0.5 rounded font-medium ${stageColors[opportunity.stage]}`}
    >
      {opportunity.stage.charAt(0) + opportunity.stage.slice(1).toLowerCase()}
    </div>
  );
};

export default Badge;
