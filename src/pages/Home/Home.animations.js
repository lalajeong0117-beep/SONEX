import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Home 페이지 GSAP ScrollTrigger 및 스크롤 애니메이션 초기화.
 * - ABOUT US / OUR PRODUCT / Beyond The Sound 섹션 스크롤 등장 효과
 * - Precision in Every Curve / The Heart of Sound 섹션 핀 고정 및 콘텐츠 전환
 */
export function initHomeAnimations({
  container,
  foldSection,
  foldFirst,
  foldSecond,
  onFoldStepChange,
  styles,
}) {
  if (!container || !foldSection || !foldFirst || !foldSecond || !onFoldStepChange) {
    return () => {};
  }

  gsap.set(foldFirst, { opacity: 1, y: 0, pointerEvents: 'auto', visibility: 'visible' });
  gsap.set(foldSecond, { opacity: 0, y: 36, pointerEvents: 'none', visibility: 'visible' });

  const clamp = (value) => Math.max(0, Math.min(1, value));
  let lastFoldStep = 0;

  const foldFirstMedia = styles ? foldFirst.querySelector(`.${styles.foldMedia}`) : null;
  const foldFirstText = styles ? foldFirst.querySelector(`.${styles.foldContent}`) : null;
  const foldSecondMedia = styles ? foldSecond.querySelector(`.${styles.foldMedia}`) : null;
  const foldSecondText = styles ? foldSecond.querySelector(`.${styles.foldContent}`) : null;

  const updateFold = () => {
    const rect = foldSection.getBoundingClientRect();
    const pinDistance = 900;
    const progress = clamp(-rect.top / pinDistance);

    const firstOpacity = 1 - clamp((progress - 0.18) / 0.38);
    const secondOpacity = clamp((progress - 0.38) / 0.42);
    const nextFoldStep = secondOpacity > 0.5 ? 1 : 0;

    gsap.set(foldFirst, {
      opacity: firstOpacity,
      y: -24 * (1 - firstOpacity),
      pointerEvents: secondOpacity < 0.5 ? 'auto' : 'none',
    });

    gsap.set(foldSecond, {
      opacity: secondOpacity,
      y: 36 * (1 - secondOpacity),
      pointerEvents: secondOpacity > 0.5 ? 'auto' : 'none',
    });

    if (nextFoldStep === 1 && lastFoldStep !== 1 && (foldSecondMedia || foldSecondText)) {
      const secondTargets = [
        foldSecondMedia,
        ...(foldSecondText ? Array.from(foldSecondText.children) : []),
      ].filter(Boolean);

      gsap.fromTo(
        secondTargets,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          overwrite: 'auto',
        }
      );
    }

    lastFoldStep = nextFoldStep;
    onFoldStepChange(nextFoldStep);
  };

  window.addEventListener('scroll', updateFold, { passive: true });
  window.addEventListener('resize', updateFold);
  updateFold();

  const ctx = gsap.context(() => {
    if (!styles) return;

    const firstTargets = [
      foldFirstMedia,
      ...(foldFirstText ? Array.from(foldFirstText.children) : []),
    ].filter(Boolean);

    if (firstTargets.length > 0) {
      gsap.fromTo(
        firstTargets,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: foldSection,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }

    const aboutSection = container.querySelector(`.${styles.aboutSection}`);
    const aboutTitle = container.querySelector(`.${styles.aboutTitle}`);
    const aboutTexts = container.querySelectorAll(
      `.${styles.aboutTextKo}, .${styles.aboutTextEn}`
    );
    const aboutImages = container.querySelectorAll(`.${styles.aboutImageItem}`);

    if (aboutSection && aboutTitle) {
      gsap.fromTo(
        [aboutTitle, ...aboutTexts],
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutSection,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }

    if (aboutImages.length > 0) {
      gsap.fromTo(
        aboutImages,
        { opacity: 0, y: 32, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutImages[0],
            start: 'top 84%',
            once: true,
          },
        }
      );
    }

    const productSection = container.querySelector(`.${styles.productSection}`);
    const productTitle = container.querySelector(`.${styles.productTitle}`);
    const productDesc = container.querySelector(`.${styles.productDesc}`);
    const productShowcase = container.querySelector(`.${styles.productShowcase}`);
    const productLeftBox = container.querySelector(`.${styles.productSideBoxLeft}`);
    const productRightBox = container.querySelector(`.${styles.productSideBoxRight}`);
    const productMedia = container.querySelector(`.${styles.productMedia}`);

    if (productSection && productTitle) {
      gsap.fromTo(
        [productTitle, productDesc].filter(Boolean),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: productSection,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }

    if (productShowcase) {
      const showcaseTl = gsap.timeline({
        scrollTrigger: {
          trigger: productShowcase,
          start: 'top 80%',
          once: true,
        },
      });

      if (productMedia) {
        showcaseTl.fromTo(
          productMedia,
          { opacity: 0, y: 24, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' }
        );
      }
      if (productLeftBox) {
        showcaseTl.fromTo(
          productLeftBox,
          { opacity: 0, x: -40 },
          { opacity: 1, x: 0, duration: 0.85, ease: 'power3.out' },
          '-=0.65'
        );
      }
      if (productRightBox) {
        showcaseTl.fromTo(
          productRightBox,
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 0.85, ease: 'power3.out' },
          '<'
        );
      }
    }

    const contactSection = container.querySelector(`.${styles.contactSection}`);
    const contactTitle = container.querySelector(`.${styles.contactTitle}`);
    const contactDesc = container.querySelector(`.${styles.contactDesc}`);
    const contactFields = container.querySelectorAll(`.${styles.contactField}`);
    const contactCircleBtn = container.querySelector(`.${styles.contactCircleBtn}`);
    const contactHalfImage = container.querySelector(`.${styles.contactHalfImage}`);

    if (contactTitle) {
      gsap.fromTo(
        [contactTitle, contactDesc].filter(Boolean),
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contactTitle,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }

    if (contactFields.length > 0) {
      gsap.fromTo(
        [...contactFields, contactCircleBtn].filter(Boolean),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contactFields[0],
            start: 'top 84%',
            once: true,
          },
        }
      );
    }

    if (contactHalfImage) {
      gsap.fromTo(
        contactHalfImage,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contactSection,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }
  }, container);

  return () => {
    ctx.revert();
    window.removeEventListener('scroll', updateFold);
    window.removeEventListener('resize', updateFold);
  };
}
