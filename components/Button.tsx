import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
  className?: string;
}

export function Button({ href, children, primary = true, className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2 focus:ring-offset-[var(--color-bg)]";
  const styles = primary
    ? "bg-gradient-accent text-white shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
    : "border-2 border-white/80 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:border-white";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}
