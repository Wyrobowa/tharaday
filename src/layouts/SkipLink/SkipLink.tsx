import styles from './SkipLink.module.css';

/** First stop for the keyboard: jumps past the header and navigation. Shown only when focused. */
export const SkipLink = ({ targetId }: { targetId: string }) => (
  <a
    href={`#${targetId}`}
    className={styles.link}
    onClick={(event) => {
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault(); // leaves the address alone, for apps with hash routing
        target.focus();
      }
    }}
  >
    Skip to main content
  </a>
);
