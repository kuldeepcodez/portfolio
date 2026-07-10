"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { personal } from "@/lib/data";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Match the slate-50 background of the bento theme (RGB: 248, 250, 252)
  const headerBg = useTransform(
    scrollY,
    [0, 80],
    ["rgba(248, 250, 252, 0)", "rgba(248, 250, 252, 0.95)"]
  );
  const headerBorder = useTransform(
    scrollY,
    [0, 80],
    ["rgba(226, 232, 240, 0)", "rgba(226, 232, 240, 1)"]
  );

  return (
    <motion.header
      style={{
        backgroundColor: headerBg,
        borderBottomColor: headerBorder,
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-sm transition-shadow duration-300"
    >
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Styled Premium Logo */}
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.9rem",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "var(--fg)",
            }}
            aria-label="Home"
          >
            <div
              style={{
                width: "1.75rem",
                height: "1.75rem",
                borderRadius: "6px",
                background: "var(--fg)",
                color: "var(--bg-card)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: "0.8rem",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              K
            </div>
            <span>
              kuldeep<span style={{ color: "var(--accent)" }}>.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm transition-colors duration-200"
                style={{ color: "var(--fg-secondary)", fontWeight: 600 }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--fg)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--fg-secondary)")
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Available badge */}
          {personal.availableForWork && (
            <div className="hidden md:flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "#10b981" }}
                aria-hidden="true"
              />
              <span
                className="font-mono text-xs"
                style={{ color: "var(--fg-muted)" }}
              >
                Available
              </span>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: "var(--fg)",
                transform: menuOpen ? "translateY(4px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: "var(--fg)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: "var(--fg)",
                transform: menuOpen ? "translateY(-4px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pb-6 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm py-1"
                  style={{ color: "var(--fg-secondary)", fontWeight: 600 }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
