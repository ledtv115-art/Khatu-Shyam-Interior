import React from "react";

interface KSIMonogramProps {
  className?: string;
  size?: number;
  variant?: "light" | "dark";
}

/**
 * Bespoke geometric architectural monogram for KHATU SHYAM INTERIOR (KSI).
 * Precision hairline frame with interlocking K / S / I geometry and a burnt copper accent node.
 */
export function KSIMonogram({
  className = "",
  size = 44,
  variant = "light",
}: KSIMonogramProps) {
  const strokeColor = variant === "light" ? "#E9E6E0" : "#17283B";
  const accentColor = "#B8734E";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer architectural mitered frame */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        stroke={accentColor}
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      <rect
        x="6.5"
        y="6.5"
        width="51"
        height="51"
        stroke={strokeColor}
        strokeWidth="0.75"
        strokeOpacity="0.28"
      />

      {/* K */}
      <path
        d="M15 20V44M15 32.5L26 20M18.8 28.4L26.5 44"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Copper hairline vertical divider */}
      <line
        x1="31"
        y1="17"
        x2="31"
        y2="47"
        stroke={accentColor}
        strokeWidth="1"
        strokeOpacity="0.7"
      />

      {/* S */}
      <path
        d="M42.5 23.2C42.5 21.1 40.6 19.7 38.4 19.7C36.1 19.7 34.4 21.2 34.4 23.3C34.4 25.5 36.1 26.8 38.6 28.2C41.2 29.6 43 31.3 43 34.2C43 37.2 40.7 39.3 38 39.3C35.5 39.3 33.8 37.8 33.8 35.6"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="square"
      />

      {/* I */}
      <path
        d="M49 20V44M46.5 20H51.5M46.5 44H51.5"
        stroke={strokeColor}
        strokeWidth="1.65"
        strokeLinecap="square"
      />

      {/* Copper keystone accent */}
      <rect x="35.6" y="42.2" width="5.2" height="2" fill={accentColor} />
    </svg>
  );
}
