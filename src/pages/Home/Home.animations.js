import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Home 페이지 GSAP ScrollTrigger 애니메이션 초기화.
 * OUR PRODUCT 섹션을 스크롤에 맞춰 핀 고정하고 색상 목록을 순차 선택합니다.
 */
export function initHomeAnimations({
  container,
  productSection,
  colorCount,
  onActiveColorChange,
}) {
  if (!container || !productSection || !colorCount) {
    return () => {};
  }

  let currentIndex = 0;

  const updateActiveByProgress = (progress) => {
    const nextIndex = Math.min(colorCount - 1, Math.floor(progress * colorCount));
    if (nextIndex !== currentIndex) {
      currentIndex = nextIndex;
      onActiveColorChange(nextIndex);
    }
  };

  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      ScrollTrigger.create({
        trigger: productSection,
        start: 'center center',
        end: '+=1200',
        pin: true,
        anticipatePin: 1,
        scrub: true,
        onUpdate: (self) => updateActiveByProgress(self.progress),
      });
    });

    mm.add('(max-width: 767px)', () => {
      ScrollTrigger.create({
        trigger: productSection,
        start: 'top 96px',
        end: '+=800',
        pin: true,
        anticipatePin: 1,
        scrub: true,
        onUpdate: (self) => updateActiveByProgress(self.progress),
      });
    });
  }, container);

  return () => ctx.revert();
}
