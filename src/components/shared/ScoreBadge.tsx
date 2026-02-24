interface ScoreBadgeProps {
  score: number
  size?: "sm" | "md" | "lg"
}

export function ScoreBadge({ score, size = "md" }: ScoreBadgeProps) {
  const r = size === "sm" ? 18 : size === "lg" ? 28 : 22
  const dim = (r + 6) * 2
  const cx = dim / 2
  const cy = dim / 2
  const circumference = 2 * Math.PI * r
  const strokeDashoffset = circumference * (1 - score / 100)

  const color =
    score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444"
  const trackColor =
    score >= 80 ? "#d1fae5" : score >= 60 ? "#fef3c7" : "#fee2e2"
  const textColor =
    score >= 80 ? "text-emerald-700" : score >= 60 ? "text-amber-700" : "text-red-700"

  const fontSize = size === "sm" ? "9" : size === "lg" ? "13" : "11"

  return (
    <div className="relative flex-shrink-0 flex flex-col items-center">
      <svg
        width={dim}
        height={dim}
        style={{ transform: "rotate(-90deg)" }}
        aria-hidden="true"
      >
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={size === "sm" ? 4 : 5}
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={size === "sm" ? 4 : 5}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ transform: "rotate(0deg)" }}
      >
        <span
          className={`font-bold leading-none ${textColor}`}
          style={{ fontSize: `${fontSize}px` }}
        >
          {score}%
        </span>
      </div>
    </div>
  )
}
