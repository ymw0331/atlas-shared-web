
// Badge style classes for Tailwind
export const BADGE_BASE_CLASS = "px-2 py-0.5 rounded text-md font-medium";
export const BADGE_DEFAULT_COLOR = "bg-gray-100 text-gray-500";

export const BADGE_STATUS_COLORS: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-600",
  SUBMITTED: "bg-blue-100 text-blue-600",
  PENDING_APPROVAL: "bg-orange-100 text-orange-600",
  PENDING_1ST_APPROVAL: "bg-amber-100 text-amber-600",
  PENDING_2ND_APPROVAL: "bg-yellow-100 text-yellow-600",
  PENDING_3RD_APPROVAL: "bg-orange-100 text-orange-600",
  PENDING_ATLAS_REVIEW: "bg-blue-100 text-blue-600",
  APPROVED: "bg-green-100 text-green-600",
  REJECTED: "bg-red-100 text-red-600",
  CLOSED: "bg-gray-100 text-gray-500",
  ACTIVE: "bg-green-100 text-green-600",
  INACTIVE: "bg-gray-100 text-gray-500",
  COMPLETED: "bg-green-100 text-green-600",
  IN_PROGRESS: "bg-orange-100 text-orange-600",
  ASSIGNED: "bg-gray-100 text-gray-600",
};

// Utility function to get color with fallback
export function getStatusStyle(status: string): string {
  return `${BADGE_BASE_CLASS} ${BADGE_STATUS_COLORS[status.toUpperCase().replace(" ", "_")] || BADGE_DEFAULT_COLOR}`;
}
