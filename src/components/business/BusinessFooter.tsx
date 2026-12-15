import Link from "next/link";
import { business } from "@/lib/business";
import styles from "./business.module.css";

export function BusinessFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <address className={styles.legal}>
          <strong>{business.name}</strong>
          <span>Proprietor: {business.proprietor}</span>
          <span>{business.address ?? business.region}</span>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          {business.phone && (
            <a href={`tel:${business.phone.replace(/[^+\d]/g, "")}`}>
              {business.phone}
            </a>
          )}
          {business.udyamNumber && (
            <span>Udyam registration: {business.udyamNumber}</span>
          )}
        </address>
        <div className={styles.footerMeta}>
          <Link href="/privacy">Privacy policy</Link>
          <span>
            © {new Date().getFullYear()} {business.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
