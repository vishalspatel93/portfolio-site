export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-8 transition-colors duration-300">
      <div className="mx-auto flex max-w-[var(--max-content)] flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-8">
        <p className="text-sm text-[var(--color-text-muted)]">
          © {year} Vishal Patel
        </p>
        <a
          href="https://www.linkedin.com/in/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[var(--color-text-muted)] transition-colors duration-300 hover:text-[var(--color-accent)]"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
