import Link from "next/link";
import { Mark } from "@/components/brand/Mark";
import { business } from "@/lib/business";
import styles from "./business.module.css";

export function BusinessHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <Link href="/" className={styles.brand}>
          <Mark className={styles.mark} />
          {business.name}
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/#services" className={styles.navOptional}>Services</Link>
          <Link href="/#systems" className={styles.navOptional}>Systems</Link>
          <Link href="/#process" className={styles.navOptional}>How it works</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
