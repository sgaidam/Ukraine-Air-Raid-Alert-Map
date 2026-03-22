import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface GetStartedButtonProps {
  label?: string;
  href?: string;
}

export function GetStartedButton({ label = "Get Started", href }: GetStartedButtonProps) {
  const inner = (
    <Button
      className="group relative overflow-hidden border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15 hover:border-white/30"
      size="lg"
      type="button"
    >
      <span className="mr-8 transition-opacity duration-500 group-hover:opacity-0">
        {label}
      </span>
      <i className="absolute right-1 top-1 bottom-1 rounded-sm z-10 grid w-1/4 place-items-center transition-all duration-500 bg-white/15 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95 text-white">
        <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
      </i>
    </Button>
  );

  if (href) {
    return <Link href={href}>{inner}</Link>;
  }

  return inner;
}
