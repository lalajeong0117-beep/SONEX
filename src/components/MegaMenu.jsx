import { Link } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../data/navigation';
import styles from './MegaMenu.module.css';

function MegaMenu({ isOpen, activeMenuId, columnOffsets = [], onNavigate }) {
  return (
    <div
      id="sonex-mega-menu"
      className={`${styles.megaMenu} ${isOpen ? styles.open : ''}`}
      aria-hidden={!isOpen}
    >
      <div className={styles.inner}>
        <div className={styles.columns}>
          {NAVIGATION_ITEMS.map((group, index) => (
            <div
              key={group.id}
              className={styles.column}
              data-active={activeMenuId === group.id}
              style={
                columnOffsets[index] !== undefined
                  ? { left: `${columnOffsets[index]}px` }
                  : undefined
              }
            >
              <ul className={styles.submenuList}>
                {group.subItems.map((subItem) => (
                  <li key={subItem.path} className={styles.submenuItem}>
                    <Link
                      to={subItem.path}
                      className={`${styles.submenuLink} roboto-gnb-button`}
                      tabIndex={isOpen ? 0 : -1}
                      onClick={onNavigate}
                    >
                      {subItem.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MegaMenu;
