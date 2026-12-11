import gsap from 'gsap';

/**
 * Home 페이지 GSAP ScrollTrigger 애니메이션 초기화.
 * Precision in Every Curve / The Heart of Sound 섹션을 핀 고정하고 스크롤에 따라 콘텐츠를 전환합니다.
 */
export function initHomeAnimations({
  container,
  foldSection,
  foldFirst,
  foldSecond,
  onFoldStepChange,
}) {
  if (!container || !foldSection || !foldFirst || !foldSecond || !onFoldStepChange) {
    return () => {};
  }

  gsap.set(foldFirst, { opacity: 1, y: 0, pointerEvents: 'auto', visibility: 'visible' });
  gsap.set(foldSecond, { opacity: 0, y: 36, pointerEvents: 'none', visibility: 'visible' });

  const clamp = (value) => Math.max(0, Math.min(1, value));

  const updateFold = () => {
    const rect = foldSection.getBoundingClientRect();
    const pinDistance = 900;
    const progress = clamp(-rect.top / pinDistance);

    const firstOpacity = 1 - clamp((progress - 0.18) / 0.38);
    const secondOpacity = clamp((progress - 0.38) / 0.42);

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

    onFoldStepChange(secondOpacity > 0.5 ? 1 : 0);
  };

  window.addEventListener('scroll', updateFold, { passive: true });
  window.addEventListener('resize', updateFold);
  updateFold();

  return () => {
    window.removeEventListener('scroll', updateFold);
    window.removeEventListener('resize', updateFold);
  };
}
