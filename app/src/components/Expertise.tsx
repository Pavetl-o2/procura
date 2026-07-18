import { useLang } from '../context/LangContext';
import type { ExpertiseItem } from '../data/content';
import styles from './Expertise.module.css';

function ExpertiseSection({ item }: { item: ExpertiseItem }) {
  return (
    <section
      className={styles.section}
      style={{ background: item.bg }}
      data-screen-label={item.label}
    >
      <div className={styles.imageWrap} style={{ background: item.imgBg }}>
        <div
          className={styles.image}
          style={{ backgroundImage: `url('/images/${item.imgFile}')` }}
        />
      </div>
      <div className={styles.textCol}>
        <div className={styles.heading}>
          <span className={styles.num}>{item.num}</span>
          <h2 className={styles.title}>{item.title}</h2>
        </div>
        <p className={styles.body}>{item.body}</p>
        <ul className={styles.points}>
          {item.points.map((pt) => (
            <li key={pt} className={styles.point}>
              <span className={styles.dash} />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Expertise() {
  const { t } = useLang();

  return (
    <div id="expertise" className={styles.wrapper}>
      {t.expertise.map((item) => (
        <ExpertiseSection item={item} key={item.num} />
      ))}
    </div>
  );
}
