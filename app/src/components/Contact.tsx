import { useLang } from '../context/LangContext';
import { BRAND_NAME, CONTACT_EMAIL, CONTACT_PHONE } from '../data/content';
import styles from './Contact.module.css';

export function Contact() {
  const { t } = useLang();

  return (
    <section id="contacto" className={styles.contact} data-screen-label="Contact">
      <div className={styles.grid}>
        <div className={styles.info}>
          <p className={styles.kicker}>{t.contactKicker}</p>
          <h2 className={styles.title}>{t.contactTitle}</h2>
          <div className={styles.infoList}>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.emailLink}>
              {CONTACT_EMAIL}
            </a>
            <span>{CONTACT_PHONE}</span>
            <span>{t.contactCity}</span>
          </div>
        </div>
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <input className={styles.field} placeholder={t.formName} />
          <input className={styles.field} placeholder={t.formEmail} type="email" />
          <textarea className={styles.field} placeholder={t.formMsg} rows={4} />
          <button type="submit" className={styles.submit}>
            {t.formSend}
          </button>
        </form>
      </div>
      <div className={styles.footer}>
        <span>
          {BRAND_NAME} — {t.footerTag}
        </span>
        <span>© 2026</span>
      </div>
    </section>
  );
}
