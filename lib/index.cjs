'use strict';

// src/lib/config.ts
var API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8001";
var IDENTITY_API_BASE = process.env.NEXT_PUBLIC_IDENTITY_API_BASE || "http://localhost:8001";
var NETWORK_API_BASE = process.env.NEXT_PUBLIC_NETWORK_API_BASE || "http://localhost:8002";

// src/lib/colors.ts
var BADGE_BASE_CLASS = "px-2 py-0.5 rounded text-md font-medium";
var BADGE_DEFAULT_COLOR = "bg-gray-100 text-gray-500";
var BADGE_STATUS_COLORS = {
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
  ASSIGNED: "bg-gray-100 text-gray-600"
};
function getStatusStyle(status) {
  return `${BADGE_BASE_CLASS} ${BADGE_STATUS_COLORS[status.toUpperCase().replace(" ", "_")] || BADGE_DEFAULT_COLOR}`;
}

exports.IDENTITY_API_BASE = IDENTITY_API_BASE;
exports.API_BASE = API_BASE;
exports.BADGE_BASE_CLASS = BADGE_BASE_CLASS;
exports.BADGE_DEFAULT_COLOR = BADGE_DEFAULT_COLOR;
exports.BADGE_STATUS_COLORS = BADGE_STATUS_COLORS;
exports.NETWORK_API_BASE = NETWORK_API_BASE;
exports.getStatusStyle = getStatusStyle;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map