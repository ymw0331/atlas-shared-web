"use client";

import { Link } from "@heroui/react";

export interface NavbarLogoBrandProps {
  /** Link href when clicking the logo */
  href?: string;
  /** Logo width in pixels */
  width?: number;
  /** Logo height in pixels */
  height?: number;
}

export default function NavbarLogoBrand({
  href = "/",
  width = 140,
  height = 32,
}: NavbarLogoBrandProps) {
  return (
    <Link href={href} aria-label="Atlas Logo">
      <div
        style={{
          width: `${width}px`,
          height: `${height}px`,
          cursor: "pointer",
        }}
      >
        <AtlasLogo className="h-full w-full dark:hidden" color="#1f2937" />
        <AtlasLogo className="hidden h-full w-full dark:block" color="#ffffff" />
      </div>
    </Link>
  );
}

/**
 * Mock placeholder logo for the Atlas project.
 * Generic wordmark + "A" mark — not a real brand asset.
 */
const AtlasLogo = ({
  className,
  color,
}: {
  className?: string;
  color: string;
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 150 40"
    className={className}
    role="img"
    aria-label="Atlas"
  >
    {/* "A" mark */}
    <path
      d="M20 6 L34 34 L6 34 Z"
      fill="none"
      stroke={color}
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <line
      x1="12.5"
      y1="26"
      x2="27.5"
      y2="26"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    {/* Wordmark */}
    <text
      x="46"
      y="29"
      fontFamily="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      fontSize="24"
      fontWeight="700"
      letterSpacing="2"
      fill={color}
    >
      ATLAS
    </text>
  </svg>
);
