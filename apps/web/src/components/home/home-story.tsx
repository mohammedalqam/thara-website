import { Suspense } from "react";
import { Manifesto } from "./manifesto";
import { Place } from "./place";
import { StoryMotion } from "./story-motion";
import styles from "./home-story.module.css";

export function HomeStory() {
  return (
    <div className={styles.story}>
      <Manifesto />
      <Place />
      <Suspense>
        <StoryMotion />
      </Suspense>
    </div>
  );
}
