import type { ReactNode } from "react";

interface NavigationButtonProps {
  icon: ReactNode;
  label: string;
  onClick: () => void;
}

export function NavigationButton({ icon, label, onClick }: NavigationButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="karam-nav-pill group flex min-h-[46px] w-full items-center gap-3 px-4 py-2 text-center active:scale-[0.97] sm:min-h-[50px] sm:gap-3.5 sm:px-5"
    >
      <span
        aria-hidden="true"
        className="flex h-5 w-5 shrink-0 items-center justify-center text-[#1a1204] transition-transform duration-100 group-hover:scale-105 sm:h-[22px] sm:w-[22px]"
      >
        {icon}
      </span>
      <span className="font-body-serif min-w-0 flex-1 text-center text-[15px] leading-tight font-bold tracking-[0.01em] text-[#1a1204] sm:text-[17px]">
        {label}
      </span>
      <span aria-hidden="true" className="h-5 w-5 shrink-0 sm:h-[22px] sm:w-[22px]" />
    </button>
  );
}
