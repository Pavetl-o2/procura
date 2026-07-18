import { useLang } from '../context/LangContext';
import { usePastHero } from '../hooks/usePastHero';
import { BRAND_NAME } from '../data/content';
import styles from './Header.module.css';

export function Header() {
  const { lang, setLang } = useLang();
  const pastHero = usePastHero();
  const es = lang === 'es';

  return (
    <header className={styles.header}>
      <a
        href="#inicio"
        className={styles.logo}
        style={{ color: pastHero ? '#FFFFFF' : 'var(--color-accent)' }}
      >
        {BRAND_NAME}
      </a>
      <div className={styles.langToggle}>
        <button
          type="button"
          className={styles.langButton}
          data-active={es}
          onClick={() => setLang('es')}
        >
          ES
        </button>
        <span className={styles.divider}>/</span>
        <button
          type="button"
          className={styles.langButton}
          data-active={!es}
          onClick={() => setLang('en')}
        >
          EN
        </button>
      </div>
    </header>
  );
}
