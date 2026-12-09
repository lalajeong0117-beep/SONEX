import youtubeIcon from '../../assets/images/icon/youtube-icon.svg';
import xIcon from '../../assets/images/icon/x-icon.svg';
import instagramIcon from '../../assets/images/icon/instagram-icon.svg';
import threadIcon from '../../assets/images/icon/thread-icon.svg';
import tiktokIcon from '../../assets/images/icon/tiktok-icon.svg';
import styles from './Footer.module.css';

const SOCIAL_LINKS = [
  { name: 'YouTube', icon: youtubeIcon, href: '#youtube' },
  { name: 'X', icon: xIcon, href: '#x' },
  { name: 'Instagram', icon: instagramIcon, href: '#instagram' },
  { name: 'Threads', icon: threadIcon, href: '#threads' },
  { name: 'TikTok', icon: tiktokIcon, href: '#tiktok' },
];

const POLICY_LINKS = [
  { label: '개인정보처리방침', isBold: true, href: '#privacy' },
  { label: '이용약관', isBold: false, href: '#terms' },
  { label: '고객센터', isBold: false, href: '#support' },
  { label: '문의하기', isBold: false, href: '#contact' },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <span className={`${styles.brandTitle} montserrat-h2`}>SONEX</span>
          <span className={styles.brandSubtitle}>THE BEST OF SOUND</span>
        </div>

        <div className={styles.infoBlock}>
          <div className={styles.infoRow}>
            <span className={`${styles.infoLabel} roboto-gnb-button`}>E.</span>
            <a href="mailto:contact@sonex.example.com" className={`${styles.infoValue} roboto-body-en`}>
              contact@sonex.example.com
            </a>
          </div>
          <div className={styles.infoRow}>
            <span className={`${styles.infoLabel} roboto-gnb-button`}>T.</span>
            <a href="tel:02-123-456" className={`${styles.infoValue} roboto-body-en`}>
              02-123-456
            </a>
          </div>
          <p className={styles.copyright}>© 2026 SONEX. All Rights Reserved.</p>
        </div>

        <div className={styles.rightBlock}>
          <ul className={styles.socialList} aria-label="SONEX Social Media">
            {SOCIAL_LINKS.map((item) => (
              <li key={item.name} className={styles.socialItem}>
                <a
                  href={item.href}
                  aria-label={item.name}
                  className={styles.socialLink}
                >
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className={styles.socialIcon}
                  />
                </a>
              </li>
            ))}
          </ul>

          <ul className={styles.policyList} aria-label="Footer Policies">
            {POLICY_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`${styles.policyLink} pretendard-spec-dec ${
                    item.isBold ? styles.policyLinkBold : ''
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
