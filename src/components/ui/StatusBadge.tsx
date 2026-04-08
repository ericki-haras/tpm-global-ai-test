type StatusVariant =
  | "pending-approval"
  | "pending-claim"
  | "approved"
  | "in-flight"
  | "proposed"
  | "completed"
  | "end-early"
  | "draft"
  | "confirmed"
  | "unmatched";

const styles: Record<StatusVariant, string> = {
  "pending-approval": "bg-[#fff0ec] text-[#9c230a] border-[#ffd9cc]",
  "pending-claim":    "bg-[#fff8e6] text-[#7a4f00] border-[#ffe0a0]",
  approved:           "bg-[#e7f8ed] text-[#174300] border-[#c3efd2]",
  "in-flight":        "bg-[#e7f8ed] text-[#174300] border-[#c3efd2]",
  proposed:           "bg-[#f8f0ff] text-[#210542] border-[#e4c9ff]",
  completed:          "bg-[#ecf3fe] text-[#002ac4] border-[#c5d9fc]",
  "end-early":        "bg-[#ecf3fe] text-[#002ac4] border-[#c5d9fc]",
  draft:              "bg-[#eef0f2] text-[#565a5f] border-[#dadce0]",
  confirmed:          "bg-[#e7f8ed] text-[#174300] border-[#c3efd2]",
  unmatched:          "bg-[#eef0f2] text-[#565a5f] border-[#dadce0]",
};

const labels: Record<StatusVariant, string> = {
  "pending-approval": "Pending Approval",
  "pending-claim":    "Pending Claim",
  approved:           "Approved",
  "in-flight":        "In-Flight",
  proposed:           "Proposed",
  completed:          "Completed",
  "end-early":        "End Early",
  draft:              "Draft",
  confirmed:          "Confirmed",
  unmatched:          "Unmatched",
};

interface StatusBadgeProps {
  status: StatusVariant;
  className?: string;
}

export default function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center px-2 py-[3px] rounded-[50px] border text-[12px] leading-[16px] whitespace-nowrap ${styles[status]} ${className}`}
    >
      {labels[status]}
    </span>
  );
}

export type { StatusVariant };
