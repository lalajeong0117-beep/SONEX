import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../data/navigation';
import MegaMenu from './MegaMenu';
import styles from './Header.module.css';

function Header() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [columnOffsets, setColumnOffsets] = useState([]);
  const headerInnerRef = useRef(null);
  const gnbItemRefs = useRef([]);
  const location = useLocation();
  const isLightHeader =
    location.pathname === '/brand' || location.pathname === '/collection';

  const updateColumnOffsets = useCallback(() => {
    const innerEl = headerInnerRef.current;
    if (!innerEl) return;

    const innerLeft = innerEl.getBoundingClientRect().left;
    const offsets = NAVIGATION_ITEMS.map((_, index) => {
      const itemEl = gnbItemRefs.current[index];
      if (!itemEl) return 0;
      return itemEl.getBoundingClientRect().left - innerLeft;
    });
    setColumnOffsets(offsets);
  }, []);

  useEffect(() => {
    updateColumnOffsets();
    window.addEventListener('resize', updateColumnOffsets);
    document.fonts?.ready?.then(updateColumnOffsets);
    return () => window.removeEventListener('resize', updateColumnOffsets);
  }, [updateColumnOffsets]);

  useEffect(() => {
    if (isMegaMenuOpen) {
      updateColumnOffsets();
    }
  }, [isMegaMenuOpen, updateColumnOffsets]);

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
      <header className={`${styles.header} ${isLightHeader ? styles.headerLight : ''}`}>
        <div ref={headerInnerRef} className={styles.inner}>
          <Link to="/" className={`${styles.logo} roboto-gnb-button`} onClick={handleCloseAllMenus}>
            SONEX
          </Link>

          <nav
            className={styles.gnb}
            aria-label="Global Navigation"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
          >
            <ul className={styles.gnbList}>
              {NAVIGATION_ITEMS.map((item, index) => (
                <li
                  key={item.id}
                  ref={(el) => {
                    gnbItemRefs.current[index] = el;
                  }}
                  className={styles.gnbItem}
                  onMouseEnter={() => handleOpenMenu(item.id)}
                >
                  <button
                    type="button"
                    className={`${styles.gnbButton} roboto-gnb-button`}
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
            <button type="button" className={`${styles.utilityButton} roboto-gnb-button`}>
              <span className={styles.utilityLabel}>Shop</span>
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
        columnOffsets={columnOffsets}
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
