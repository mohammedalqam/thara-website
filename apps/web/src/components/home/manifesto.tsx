import { homeStory } from "@/content/home-ar";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import styles from "./home-story.module.css";

export function Manifesto() {
  const copy = homeStory.manifesto;
  return (
    <section
      id="about"
      className={`container ${styles.manifesto}`}
      aria-labelledby="manifesto-title"
      data-home-story="H02"
    >
      <p className={styles.definition}>{copy.definition}</p>
      <div className={styles.manifestoGrid}>
        <h2 id="manifesto-title" className={styles.manifestoTitle}>
          <span>{copy.title[0]}</span>{" "}
          <span className={styles.manifestoSecond}>{copy.title[1]}</span>
        </h2>
        <div className={styles.manifestoCopy}>
          <p>{copy.body}</p>
          <Link className={styles.storyLink} href="#place" prefetch={false}>
            {copy.link} <Icon name="arrow" />
          </Link>
        </div>
      </div>
      <div className={styles.rule} data-story-rule aria-hidden="true" />
    </section>
  );
}
