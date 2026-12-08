import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Home 페이지 GSAP ScrollTrigger 애니메이션 초기화.
 * Precision in Every Curve / The Heart of Sound 섹션을 핀 고정하고 스크롤에 따라 콘텐츠를 전환합니다.
 */
export function initHomeAnimations({
  container,
  foldSection,
  onFoldStepChange,
}) {
  if (!container || !foldSection || !onFoldStepChange) {
    return () => {};
  }

  let currentStep = 0;

  const updateStepByProgress = (progress) => {
    const nextStep = progress >= 0.5 ? 1 : 0;
    if (nextStep !== currentStep) {
      currentStep = nextStep;
      onFoldStepChange(nextStep);
    }
  };

  const ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: foldSection,
      start: 'top top',
      end: '+=900',
      pin: true,
      anticipatePin: 1,
      scrub: true,
      onUpdate: (self) => updateStepByProgress(self.progress),
    });
  }, container);

  return () => ctx.revert();
}
