import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../data/navigation';
import MegaMenu from './MegaMenu';
import styles from './Header.module.css';

function isDarkColor(bgColor) {
  const match = bgColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return null;
  const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
  if (alpha < 0.1) return null;
  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
  return luminance < 220;
}

function Header() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [columnOffsets, setColumnOffsets] = useState([]);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [isLightHeader, setIsLightHeader] = useState(false);
  const [isOverKv, setIsOverKv] = useState(true);
  const headerWrapperRef = useRef(null);
  const headerInnerRef = useRef(null);
  const gnbItemRefs = useRef([]);
  const lastScrollY = useRef(0);
  const wasInHomeKv = useRef(true);
  const location = useLocation();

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

  const detectHeaderContrast = useCallback(() => {
    const wrapperEl = headerWrapperRef.current;
    const x = Math.floor(window.innerWidth / 2);
    const y = 50;
    const elements = document.elementsFromPoint(x, y);

    for (const el of elements) {
      if (wrapperEl && wrapperEl.contains(el)) continue;
      const computed = window.getComputedStyle(el);

      if (computed.backgroundImage && computed.backgroundImage !== 'none') {
        const hasBrightKv =
          location.pathname === '/' ||
          location.pathname === '/the-sound' ||
          location.pathname === '/experiences';
        setIsLightHeader(!hasBrightKv);
        return;
      }

      const dark = isDarkColor(computed.backgroundColor);
      if (dark !== null) {
        setIsLightHeader(dark);
        return;
      }
    }

    setIsLightHeader(
      location.pathname !== '/' &&
        location.pathname !== '/the-sound' &&
        location.pathname !== '/experiences'
    );
  }, [location.pathname]);

  const isInKvSection = useCallback(() => {
    const kvEl = document.querySelector('main section');
    if (kvEl) {
      return kvEl.getBoundingClientRect().bottom > 60;
    }
    return window.scrollY < window.innerHeight - 60;
  }, []);

  const isInHomeKvSection = useCallback(() => {
    if (location.pathname !== '/') return false;
    return isInKvSection();
  }, [location.pathname, isInKvSection]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const inHomeKv = isInHomeKvSection();
    wasInHomeKv.current = inHomeKv;
    setIsHeaderHidden(inHomeKv);
    setIsOverKv(isInKvSection());
    detectHeaderContrast();
  }, [location.pathname, detectHeaderContrast, isInHomeKvSection, isInKvSection]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsOverKv(isInKvSection());

      if (location.pathname === '/') {
        const inHomeKv = isInHomeKvSection();

        if (isMegaMenuOpen || isMobileMenuOpen) {
          setIsHeaderHidden(false);
        } else if (inHomeKv) {
          setIsHeaderHidden(true);
        } else if (wasInHomeKv.current) {
          setIsHeaderHidden(false);
        } else if (currentY > lastScrollY.current + 4) {
          setIsHeaderHidden(true);
        } else if (currentY < lastScrollY.current - 4) {
          setIsHeaderHidden(false);
        }

        wasInHomeKv.current = inHomeKv;
      } else if (currentY <= 10 || isMegaMenuOpen || isMobileMenuOpen) {
        setIsHeaderHidden(false);
      } else if (currentY > lastScrollY.current + 4) {
        setIsHeaderHidden(true);
      } else if (currentY < lastScrollY.current - 4) {
        setIsHeaderHidden(false);
      }

      lastScrollY.current = currentY;
      detectHeaderContrast();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname, isMegaMenuOpen, isMobileMenuOpen, detectHeaderContrast, isInHomeKvSection, isInKvSection]);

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
      ref={headerWrapperRef}
      className={`${styles.headerWrapper} ${
        isHeaderHidden ? styles.headerWrapperHidden : ''
      }`}
      onMouseLeave={handleCloseMenu}
    >
      <header
        className={`${styles.header} ${
          !isOverKv || isMegaMenuOpen || isMobileMenuOpen
            ? styles.headerSolid
            : isLightHeader
              ? styles.headerLight
              : ''
        }`}
      >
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
