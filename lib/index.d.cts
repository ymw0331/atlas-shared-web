declare const API_BASE: string;
declare const IDENTITY_API_BASE: string;
declare const NETWORK_API_BASE: string;

declare const BADGE_BASE_CLASS = "px-2 py-0.5 rounded text-md font-medium";
declare const BADGE_DEFAULT_COLOR = "bg-gray-100 text-gray-500";
declare const BADGE_STATUS_COLORS: Record<string, string>;
declare function getStatusStyle(status: string): string;

export { IDENTITY_API_BASE, API_BASE, BADGE_BASE_CLASS, BADGE_DEFAULT_COLOR, BADGE_STATUS_COLORS, NETWORK_API_BASE, getStatusStyle };
