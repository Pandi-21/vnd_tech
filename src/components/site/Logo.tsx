import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display font-black tracking-tight", className)}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
        <img
          src="/logo.png"
          alt="VND Tech Logo"
          width={40}
          height={40}
          className="h-full w-full object-contain drop-shadow-[0_0_12px_rgba(255,26,26,0.45)]"
        />
      </span>
      <span className="text-xl tracking-tight">VND TECH</span>
    </span>
  );
}
