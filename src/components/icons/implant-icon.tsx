import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function ImplantIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5v.5h9v-.5A4.5 4.5 0 0 0 12 2Z" />
      <path d="m10.2 11.3 1.8 1.8 1.8-1.8" />
      <path d="M12 13.1V22" />
      <path d="M18.7 8.3a13.4 13.4 0 0 0-1.2-2.3" />
      <path d="M5.3 8.3a13.4 13.4 0 0 1 1.2-2.3" />
      <path d="M12 22h-4v-3" />
      <path d="M16 19v3h4" />
    </svg>
  );
}
