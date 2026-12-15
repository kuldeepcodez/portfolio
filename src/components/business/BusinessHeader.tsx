import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { business } from "@/lib/business";
import styles from "./business.module.css";

export function BusinessHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <Link href="/" className={styles.brand} aria-label={business.name}>
          <LogoMark size={32} />
          <span>
            kuldeep<span className={styles.brandLight}>codez</span>
          </span>
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/#services" className={styles.navOptional}>Services</Link>
          <Link href="/#work" className={styles.navOptional}>Types of work</Link>
          <Link href="/#process" className={styles.navOptional}>How it works</Link>
          <Link href="/#contact" className={styles.navContact}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
