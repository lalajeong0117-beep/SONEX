import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../../data/navigation';
import shopIcon from '../../assets/images/icon/shop-icon.svg';
import MegaMenu from '../MegaMenu/MegaMenu';
import styles from './Header.module.css';

function Header() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setIsMegaMenuOpen(false);
    setIsMobileMenuOpen(false);
    setActiveMenuId(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMegaMenuOpen && !isMobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMegaMenuOpen(false);
        setIsMobileMenuOpen(false);
        setActiveMenuId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMegaMenuOpen, isMobileMenuOpen]);

  const handleOpenMenu = (menuId) => {
    setIsMegaMenuOpen(true);
    setActiveMenuId(menuId);
  };

  const handleCloseMenu = () => {
    setIsMegaMenuOpen(false);
    setActiveMenuId(null);
  };

  const handleCloseAllMenus = () => {
    handleCloseMenu();
    setIsMobileMenuOpen(false);
  };

  return (
    <div
      className={styles.headerWrapper}
      onMouseLeave={handleCloseMenu}
    >
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link to="/" className={styles.logo} onClick={handleCloseAllMenus}>
            SONEX
          </Link>

          <nav
            className={styles.gnb}
            aria-label="Global Navigation"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
          >
            <ul className={styles.gnbList}>
              {NAVIGATION_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className={styles.gnbItem}
                  onMouseEnter={() => handleOpenMenu(item.id)}
                >
                  <button
                    type="button"
                    className={styles.gnbButton}
                    aria-expanded={isMegaMenuOpen}
                    aria-controls="sonex-mega-menu"
                    onFocus={() => handleOpenMenu(item.id)}
                    onClick={() => handleOpenMenu(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.utility}>
            <button type="button" className={styles.utilityButton}>
              <span className={styles.utilityLabel}>Shop</span>
              <img
                src={shopIcon}
                alt=""
                aria-hidden="true"
                className={styles.shopIcon}
                width={25}
                height={28}
              />
            </button>

            <button
              type="button"
              className={`${styles.mobileMenuButton} ${isMobileMenuOpen ? styles.mobileMenuButtonOpen : ''}`}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="sonex-mobile-menu"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              <span className={styles.mobileMenuLine} />
              <span className={styles.mobileMenuLine} />
            </button>
          </div>
        </div>
      </header>

      <MegaMenu
        isOpen={isMegaMenuOpen}
        activeMenuId={activeMenuId}
        onNavigate={handleCloseMenu}
      />

      <nav
        id="sonex-mobile-menu"
        aria-label="Mobile Navigation"
        aria-hidden={!isMobileMenuOpen}
        className={`${styles.mobileDrawer} ${isMobileMenuOpen ? styles.mobileDrawerOpen : ''}`}
      >
        <ul className={styles.mobileGroupList}>
          {NAVIGATION_ITEMS.map((group) => (
            <li key={group.id} className={styles.mobileGroup}>
              <span className={styles.mobileGroupTitle}>{group.label}</span>
              <ul className={styles.mobileSubList}>
                {group.subItems.map((subItem) => (
                  <li key={subItem.path}>
                    <Link
                      to={subItem.path}
                      className={styles.mobileSubLink}
                      tabIndex={isMobileMenuOpen ? 0 : -1}
                      onClick={handleCloseAllMenus}
                    >
                      {subItem.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default Header;
