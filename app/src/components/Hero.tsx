import { useLang } from '../context/LangContext';
import styles from './Hero.module.css';

export function Hero() {
  const { t } = useLang();

  return (
    <section id="inicio" className={styles.hero}>
      <p className={styles.kicker}>{t.heroKicker}</p>
      <h1 className={styles.title}>{t.heroTitle}</h1>
      <p className={styles.subtitle}>{t.heroSub}</p>
      <div className={styles.scrollHint}>
        <span className={styles.scrollLine} />
        <span>{t.scroll}</span>
      </div>
    </section>
  );
}
