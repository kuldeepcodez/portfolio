import { Kalam } from "next/font/google";
import styles from "./StockPicture.module.css";

// Handwriting, used only for the entries in the register.
const hand = Kalam({ subsets: ["latin"], weight: "400", display: "swap" });

const items = [
  { name: "Cement bags", open: 120, in: 0, out: 35, slip: 95 },
  { name: "PVC pipe", open: 60, in: 40, out: 22 },
  { name: "Paint, 20 L", open: 18, in: 0, out: 14 },
  { name: "Wire rolls", open: 25, in: 10, out: 6 },
].map((item) => ({ ...item, left: item.open + item.in - item.out }));

const LOW = 5;

export function StockPicture() {
  return (
    <figure className={styles.figure}>
      <div
        className={styles.scene}
        role="img"
        aria-label="A handwritten stock register, and a phone app showing the same four items with a low stock warning for paint."
      >
        <div className={styles.register} aria-hidden="true">
          <div className={styles.page}>
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Opening</th>
                  <th>In</th>
                  <th>Out</th>
                  <th>Left</th>
                </tr>
              </thead>
              <tbody className={hand.className}>
                {items.map((item) => (
                  <tr key={item.name}>
                    <td>{item.name}</td>
                    <td>{item.open}</td>
                    <td>{item.in || ""}</td>
                    <td>{item.out}</td>
                    <td>
                      {item.slip && <s>{item.slip}</s>} {item.left}
                    </td>
                  </tr>
                ))}
                {[0, 1, 2, 3].map((row) => (
                  <tr key={row}>
                    <td /><td /><td /><td /><td />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.phone} aria-hidden="true">
          <div className={styles.screen}>
            <p className={styles.appTitle}>Stock</p>
            <ul>
              {items.map((item) => (
                <li key={item.name} data-low={item.left < LOW || undefined}>
                  <span>
                    {item.name}
                    {item.left < LOW && <small>Reorder soon</small>}
                  </span>
                  <b>{item.left}</b>
                </li>
              ))}
            </ul>
            <p className={styles.appButton}>Add entry</p>
          </div>
        </div>
      </div>
      <figcaption>An example: a shop&apos;s stock register and the app that replaces it.</figcaption>
    </figure>
  );
}
