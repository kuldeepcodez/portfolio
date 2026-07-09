import { personal } from "@/lib/data";
import { ViewsCounter } from "@/components/ui/ViewsCounter";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-8">
          <p
            className="footer-text font-mono text-xs"
            style={{ color: "var(--fg-muted)" }}
          >
            © {year} {personal.name}. Feel free to copy.
          </p>

          <ViewsCounter />
        </div>
      </div>
    </footer>
  );
}
