import { useLang } from '../context/LangContext';
import styles from './About.module.css';

export function About() {
  const { t } = useLang();

  return (
    <section id="nosotros" className={styles.about}>
      <div className={styles.grid}>
        <div className={styles.heading}>
          <p className={styles.kicker}>{t.aboutKicker}</p>
          <h2 className={styles.title}>{t.aboutTitle}</h2>
        </div>
        <div className={styles.body}>
          <p style={{ margin: 0 }}>{t.aboutP1}</p>
          <p style={{ margin: 0 }}>{t.aboutP2}</p>
          <div className={styles.stats}>
            {t.stats.map((s) => (
              <div className={styles.stat} key={s.label}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
