export default function Footer({ name, github }: { name: string; github: string }) {
  return (
    <footer className="relative z-[1] flex flex-wrap items-center justify-between gap-3 border-t border-line px-8 py-7">
      <span className="font-mono text-xs text-dim">
        © {new Date().getFullYear()} · {name}
      </span>
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs text-dim transition-colors hover:text-fg"
        >
          github
        </a>
      )}
    </footer>
  );
}
