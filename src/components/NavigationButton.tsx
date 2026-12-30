import type { ReactNode } from "react";

interface NavigationButtonProps {
  icon?: ReactNode;
  label: string;
  onClick: () => void;
  onIntent?: () => void;
}

export function NavigationButton({ icon, label, onClick, onIntent }: NavigationButtonProps) {
  return (
    <button
      type="button"
      onPointerEnter={onIntent}
      onTouchStart={onIntent}
      onFocus={onIntent}
      onClick={onClick}
      className="karam-nav-pill karam-no-sheen font-ui flex h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 px-6 text-center text-[14.5px] leading-tight font-semibold tracking-[0.01em] text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-[48px] sm:text-[15px]"
    >
      {icon && (
        <span
          aria-hidden="true"
          className="flex h-4 w-4 shrink-0 items-center justify-center text-[#111111]"
        >
          {icon}
        </span>
      )}
      <span className="truncate">{label}</span>
    </button>
  );
}
