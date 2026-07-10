import { personal } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="container">
        <div className="flex items-center justify-center py-3">
          <p
            className="footer-text font-mono text-xs text-center"
            style={{ color: "var(--fg-muted)" }}
          >
            © {year} {personal.name}. Feel free to copy.
          </p>
        </div>
      </div>
    </footer>
  );
}
