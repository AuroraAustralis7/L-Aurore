import Link from "next/link";
import styles from "/src/app/styles/Navbar.module.css";

export default function Navbar() {
  return (
    <>
      <div className={styles.big_div}>
        <h1 className={styles.title}>L'Aurore</h1>
        <nav className={styles.navbar}>
          <ul className={styles.nav_list}>
            <Link href="/">Home</Link>
            <Link href="/products">Product Recs</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Games</Link>
            <Link href="/about">About</Link>
            <Link href="/games">Contact</Link>
          </ul>
        </nav>
      </div>
    </>
  );
}
