import styles from "../styles/About.module.css";

export default function About() {
  return (
    <div className={styles.main_div}>
      <h1 className={styles.header}>About Me</h1>
      <div className={styles.main_text}>
        <p>Hello! My name is AuroraAustralis7.</p>
        <p>This is my personal website, "L'Aurore".</p>
        <p>Am I French? No, I am a larper.</p>
        <p>Do I write for newspapers? No, I am a larper.</p>
        <p>
          Here is a list of things I like, that i currently still have an
          interest in:{" "}
        </p>
        <ul className={styles.hobby_list}>
          <li>1. Web development</li>
          <li>2. History</li>
          <li>3. Politics</li>
        </ul>
      </div>
    </div>
  );
}
