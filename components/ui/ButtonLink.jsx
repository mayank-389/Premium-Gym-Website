import Link from "next/link";

export function ButtonLink({ href, children, variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold uppercase tracking-wide transition duration-300";
  const styles =
    variant === "secondary"
      ? "border border-white/40 text-white hover:border-[var(--accent)] hover:text-[var(--accent)]"
      : "bg-[var(--accent)] text-black hover:brightness-110";

  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className={`${base} ${styles} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}
