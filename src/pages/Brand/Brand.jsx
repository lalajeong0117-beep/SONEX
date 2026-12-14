import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import brandSec02Headphone from '../../../assets/images/brand-sec02-headphone.png';
import brandSec02Headphone2 from '../../../assets/images/brand-sec02-headphone2.png';
import brandSec02Headphone3 from '../../../assets/images/brand-sec02-headphone3.png';
import brandSec02Headphone4 from '../../../assets/images/brand-sec02-headphone4.png';
import brandSec03Image1 from '../../../assets/images/brand-sec03-image1.jpg';
import brandSec03Image2 from '../../../assets/images/brand-sec03-image2.jpg';
import brandSec03Image3 from '../../../assets/images/brand-sec03-image3.jpg';
import sliverMetal from '../../../assets/images/sliver-metal.png';
import goldMetal from '../../../assets/images/gold-metal.png';
import gunMetal from '../../../assets/images/gun-metal.png';
import roseGoldMetal from '../../../assets/images/rose-gold-metal.png';
import brandSec06Image1 from '../../../assets/images/brand-sec06-image1.jpg';
import brandSec06Image2 from '../../../assets/images/brand-sec06-image2.jpg';
import brandSec06Image3 from '../../../assets/images/brand-sec06-image3.jpg';
import brandSec06Image4 from '../../../assets/images/brand-sec06-image4.jpg';
import styles from './Brand.module.css';

gsap.registerPlugin(ScrollTrigger);

const METAL_SWATCHES = [
  { name: 'Gun Metal', image: gunMetal, headphone: brandSec02Headphone },
  { name: 'Silver Metal', image: sliverMetal, headphone: brandSec02Headphone2 },
  { name: 'Gold Metal', image: goldMetal, headphone: brandSec02Headphone3 },
  { name: 'Rose Gold Metal', image: roseGoldMetal, headphone: brandSec02Headphone4 },
];

const DESIGN_CARDS = [
  {
    title: 'Design Concept',
    description: '편안함과 심미성의 균형에서 시작한 디자인',
    image: brandSec03Image1,
  },
  {
    title: 'Form Study',
    description: '부드러운 곡선으로 완성한 균형 잡힌 형태',
    image: brandSec03Image2,
  },
  {
    title: 'Detail Refinement',
    description: '작은 디테일까지 고려한 섬세한 설계',
    image: brandSec03Image3,
  },
];

const RESONANCE_CARDS = [
  {
    title: 'Timeless Design',
    description: '시간이 지나도 변하지 않는 가치',
    image: brandSec06Image1,
    size: 'wideTall',
  },
  {
    title: 'Adaptive Sound',
    description: '일상에 맞춰 진화하는 사운드',
    image: brandSec06Image2,
    size: 'narrowTall',
  },
  {
    title: 'Circular Future',
    description: '제품의 사용 이후까지 생각하다',
    image: brandSec06Image3,
    size: 'narrowShort',
  },
  {
    title: 'Sound for Everyone',
    description: '누구나 편안하게 누리는 소리',
    image: brandSec06Image4,
    size: 'wideShort',
  },
];

const STORY_ITEMS = [
  {
    title: 'The beginning',
    description:
      '일상 속 소리를 더욱 깊이 경험할 수 있도록, SONEX는 새로운 청취 경험에 대한 고민에서 시작되었습니다',
  },
  {
    title: 'Our Evolution',
    description:
      '정교한 음향 설계와 편안한 착용감, 미니멀한 디자인을 하나의 경험으로 연결하며 SONEX만의 방향성을 구체화했습니다.',
  },
  {
    title: 'What’s Next?',
    description:
      'SONEX는 끊임없는 탐구와 새로운 시도를 통해 일상 속 청취 경험의 다음 기준을 만들어갑니다',
  },
];

function Brand() {
  const pageRef = useRef(null);
  const kvTitleRef = useRef(null);
  const storySectionRef = useRef(null);
  const heritageThumbRef = useRef(null);
  const designSectionRef = useRef(null);
  const designTitleRef = useRef(null);
  const designCardRefs = useRef([]);
  const quoteSectionRef = useRef(null);
  const quoteEnRef = useRef(null);
  const quoteKoRef = useRef(null);
  const quoteAuthorRef = useRef(null);
  const valueSectionRef = useRef(null);
  const valuePathRefs = useRef([]);
  const valueDotRefs = useRef([]);
  const valueLabelRefs = useRef([]);
  const resonanceTitleRef = useRef(null);
  const resonanceDescRef = useRef(null);
  const resonanceCardRefs = useRef([]);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [activeSwatchIndex, setActiveSwatchIndex] = useState(0);

  useEffect(() => {
    const storySection = storySectionRef.current;
    const thumb = heritageThumbRef.current;
    const quoteSection = quoteSectionRef.current;
    const quoteEn = quoteEnRef.current;
    const quoteKo = quoteKoRef.current;
    const quoteAuthor = quoteAuthorRef.current;
    if (!storySection || !thumb) return undefined;

    let currentStep = 0;

    const ctx = gsap.context(() => {
      if (kvTitleRef.current) {
        gsap.fromTo(
          kvTitleRef.current,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }
        );
      }

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        gsap.fromTo(
          thumb,
          { top: '0%' },
          {
            top: 'calc(100% - 80px)',
            ease: 'none',
            scrollTrigger: {
              trigger: storySection,
              start: 'top top',
              end: '+=1500',
              pin: true,
              anticipatePin: 1,
              scrub: true,
              onUpdate: (self) => {
                const nextStep = self.progress < 0.33 ? 0 : self.progress < 0.66 ? 1 : 2;
                if (nextStep !== currentStep) {
                  currentStep = nextStep;
                  setActiveStoryIndex(nextStep);
                }
              },
            },
          }
        );
      });

      const designSection = designSectionRef.current;
      const designTitle = designTitleRef.current;
      const designCards = designCardRefs.current.filter(Boolean);

      if (designSection && designTitle && designCards.length > 0) {
        const designImages = designCards.map((card) =>
          card.querySelector(`.${styles.designImage}`)
        );
        const designDividers = designCards.map((card) =>
          card.querySelector(`.${styles.designDivider}`)
        );
        const designTexts = designCards.map((card) =>
          card.querySelector(`.${styles.designCardText}`)
        );

        gsap.set(designTitle, { opacity: 0, y: 28 });
        gsap.set(designCards, { opacity: 0, y: 28 });
        gsap.set(designImages, { scale: 1.08 });
        gsap.set(designDividers, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(designTexts, { opacity: 0, y: 18 });

        const isDesktopPin = window.innerWidth >= 768;
        const designTl = gsap.timeline({
          scrollTrigger: isDesktopPin
            ? {
                trigger: designSection,
                start: 'top top',
                end: '+=1200',
                pin: true,
                anticipatePin: 1,
                toggleActions: 'play none none reverse',
              }
            : {
                trigger: designSection,
                start: 'top 78%',
                once: true,
              },
        });

        designTl
          .to(designTitle, {
            opacity: 1,
            y: 0,
            duration: 1.4,
            ease: 'power3.out',
          })
          .to(
            designCards,
            {
              opacity: 1,
              y: 0,
              duration: 1.5,
              stagger: 0.24,
              ease: 'power3.out',
            },
            '-=0.7'
          )
          .to(
            designImages,
            {
              scale: 1,
              duration: 1.65,
              stagger: 0.24,
              ease: 'power2.out',
            },
            '<'
          )
          .to(
            designDividers,
            {
              scaleX: 1,
              duration: 1.2,
              stagger: 0.24,
              ease: 'power2.out',
            },
            '-=0.9'
          )
          .to(
            designTexts,
            {
              opacity: 1,
              y: 0,
              duration: 1.15,
              stagger: 0.24,
              ease: 'power2.out',
            },
            '-=0.85'
          );
      }

      if (quoteSection && quoteEn && quoteKo && quoteAuthor) {
        gsap.set([quoteEn, quoteKo, quoteAuthor], { opacity: 0, y: 36 });

        const isDesktopPin = window.innerWidth >= 768;
        const quoteTl = gsap.timeline({
          scrollTrigger: isDesktopPin
            ? {
                trigger: quoteSection,
                start: 'top top',
                end: '+=500',
                pin: true,
                anticipatePin: 1,
                toggleActions: 'play none none reverse',
              }
            : {
                trigger: quoteSection,
                start: 'top 78%',
                once: true,
              },
        });

        quoteTl
          .to(quoteEn, {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: 'power2.out',
          })
          .to(
            [quoteKo, quoteAuthor],
            {
              opacity: 1,
              y: 0,
              duration: 1.0,
              ease: 'power2.out',
            },
            '+=0.1'
          );
      }

      const valueSection = valueSectionRef.current;
      const paths = valuePathRefs.current;
      const dots = valueDotRefs.current;
      const labels = valueLabelRefs.current;

      if (
        valueSection &&
        paths.length === 3 &&
        dots.length === 3 &&
        labels.length === 3 &&
        paths.every(Boolean) &&
        dots.every(Boolean) &&
        labels.every(Boolean)
      ) {
        const resonanceHeaderTargets = [
          resonanceTitleRef.current,
          resonanceDescRef.current,
        ].filter(Boolean);
        const resonanceCards = resonanceCardRefs.current.filter(Boolean);

        mm.add('(min-width: 1280px)', () => {
          const pathLengths = paths.map((pathEl) => pathEl.getTotalLength());

          paths.forEach((pathEl, index) => {
            const len = pathLengths[index];
            gsap.set(pathEl, {
              strokeDasharray: len,
              strokeDashoffset: len,
            });
            const startPt = pathEl.getPointAtLength(0);
            gsap.set(dots[index], {
              attr: { cx: startPt.x, cy: startPt.y },
              opacity: 0,
            });
          });

          gsap.set(labels, { opacity: 0, y: 24 });
          if (resonanceHeaderTargets.length > 0) {
            gsap.set(resonanceHeaderTargets, { opacity: 0, y: 28 });
          }
          if (resonanceCards.length > 0) {
            gsap.set(resonanceCards, { opacity: 0, y: 28 });
          }

          const valueTl = gsap.timeline({
            scrollTrigger: {
              trigger: valueSection,
              start: 'top 40%',
              once: true,
            },
          });

          [0, 1, 2].forEach((index) => {
            const pathEl = paths[index];
            const dotEl = dots[index];
            const labelEl = labels[index];
            const len = pathLengths[index];
            const state = { progress: 0 };
            const stepStart = index * 0.7;

            valueTl
              .to(dotEl, { opacity: 1, duration: 0.2, ease: 'power1.out' }, stepStart)
              .to(
                state,
                {
                  progress: 1,
                  duration: 1.2,
                  ease: 'power1.inOut',
                  onUpdate: () => {
                    const pt = pathEl.getPointAtLength(state.progress * len);
                    pathEl.style.strokeDashoffset = `${len * (1 - state.progress)}`;
                    dotEl.setAttribute('cx', String(pt.x));
                    dotEl.setAttribute('cy', String(pt.y));
                  },
                },
                stepStart + 0.15
              )
              .to(
                labelEl,
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  ease: 'power2.out',
                },
                stepStart + 1.0
              );
          });

          if (resonanceHeaderTargets.length > 0) {
            valueTl.to(resonanceHeaderTargets, {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.14,
              ease: 'power3.out',
            });
          }

          if (resonanceCards.length > 0) {
            valueTl.to(
              resonanceCards,
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: 'power3.out',
              },
              '-=0.2'
            );
          }
        });

        mm.add('(max-width: 1279px)', () => {
          gsap.set(labels, { opacity: 0, y: 24 });
          if (resonanceHeaderTargets.length > 0) {
            gsap.set(resonanceHeaderTargets, { opacity: 0, y: 28 });
          }
          if (resonanceCards.length > 0) {
            gsap.set(resonanceCards, { opacity: 0, y: 28 });
          }

          const valueTl = gsap.timeline({
            scrollTrigger: {
              trigger: valueSection,
              start: 'top 78%',
              once: true,
            },
          });

          valueTl.to(labels, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.18,
            ease: 'power3.out',
          });

          if (resonanceHeaderTargets.length > 0) {
            valueTl.to(resonanceHeaderTargets, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.12,
              ease: 'power3.out',
            });
          }

          if (resonanceCards.length > 0) {
            valueTl.to(resonanceCards, {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.12,
              ease: 'power3.out',
            });
          }
        });
      }

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className={styles.page}>
      <section className={styles.kvSection} aria-label="The SONEX Brand Visual">
        <h1 ref={kvTitleRef} className={styles.kvTitle}>The SONEX</h1>
      </section>

      <section
        ref={storySectionRef}
        className={styles.storySection}
        aria-labelledby="brand-story-title"
      >
        <div className={styles.storyInner}>
          <h2 id="brand-story-title" className={`${styles.storyTitle} montserrat-h1`}>
            Our Brand Story
          </h2>

          <div className={styles.storyTimeline}>
            <div className={styles.heritageBarContent} aria-hidden="true">
              <span className={styles.heritageDot} />
              <div className={styles.heritageTrack}>
                <span ref={heritageThumbRef} className={styles.heritageThumb} />
              </div>
              <span className={styles.heritageDot} />
            </div>

            {STORY_ITEMS.map((item, index) => {
              const isActive = index === activeStoryIndex;
              const isPassed = index < activeStoryIndex;
              return (
                <div
                  key={item.title}
                  className={`${styles.storyRow} ${
                    index === 0
                      ? styles.storyRowTop
                      : index === 1
                        ? styles.storyRowMiddle
                        : styles.storyRowBottom
                  } ${
                    isActive
                      ? styles.storyRowActive
                      : isPassed
                        ? styles.storyRowPassed
                        : styles.storyRowUpcoming
                  }`}
                >
                  <h3 className={`${styles.storyItemTitle} roboto-spec-title`}>
                    {item.title}
                  </h3>
                  <p className={`${styles.storyItemDesc} pretendard-body-kr`}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className={styles.storyRight}>
            <img
              key={METAL_SWATCHES[activeSwatchIndex].name}
              src={METAL_SWATCHES[activeSwatchIndex].headphone}
              alt={`SONEX ${METAL_SWATCHES[activeSwatchIndex].name} Headphone`}
              className={`${styles.storyHeadphoneImage} ${styles.storyHeadphoneFadeUp}`}
              width={510}
              height={619}
            />

            <div className={styles.storySwatches} role="tablist" aria-label="SONEX Metal Finishes">
              {METAL_SWATCHES.map((swatch, index) => {
                const isActive = index === activeSwatchIndex;
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={swatch.name}
                    className={`${styles.storySwatchBtn} ${isActive ? styles.storySwatchBtnActive : ''}`}
                    onClick={() => setActiveSwatchIndex(index)}
                  >
                    <img
                      src={swatch.image}
                      alt=""
                      aria-hidden="true"
                      className={styles.storySwatchImg}
                      width={29}
                      height={29}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        ref={designSectionRef}
        className={styles.designSection}
        aria-labelledby="brand-design-title"
      >
        <div className={styles.designInner}>
          <h2
            ref={designTitleRef}
            id="brand-design-title"
            className={`${styles.designTitle} montserrat-h1`}
          >
            Behind the Design
          </h2>

          <div className={styles.designGrid}>
            {DESIGN_CARDS.map((card, index) => (
              <article
                key={card.title}
                ref={(el) => {
                  designCardRefs.current[index] = el;
                }}
                className={styles.designCard}
              >
                <div className={styles.designImageWrap}>
                  <img
                    src={card.image}
                    alt={card.title}
                    className={styles.designImage}
                    width={411}
                    height={356}
                  />
                </div>
                <span className={styles.designDivider} aria-hidden="true" />
                <div className={styles.designCardText}>
                  <h3 className={`${styles.designCardTitle} roboto-spec-title`}>
                    {card.title}
                  </h3>
                  <p className={`${styles.designCardDesc} pretendard-spec-dec`}>
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={quoteSectionRef}
        className={styles.quoteSection}
        aria-label="Design Philosophy Quote"
      >
        <div className={styles.quoteInner}>
          <blockquote ref={quoteEnRef} className={styles.quoteEn}>
            &ldquo; Simplicity isn&apos;t just the absence of clutter. It&apos;s about bringing order to complexity &rdquo;
          </blockquote>
          <p ref={quoteKoRef} className={`${styles.quoteKo} pretendard-acent-body-kr`}>
            단순함이란 단순히 어수선함이 없는 상태가 아니다. 복잡함 속에 질서를 부여하는 것이다.
          </p>
          <p ref={quoteAuthorRef} className={`${styles.quoteAuthor} pretendard-acent-body-kr`}>
            Jony Ive  (조니 아이브) | 산업 디자이너
          </p>
        </div>
      </section>

      <section
        ref={valueSectionRef}
        className={styles.valueSection}
        aria-labelledby="brand-value-title"
      >
        <div className={styles.valueInner}>
          <h2 id="brand-value-title" className={`${styles.valueTitle} montserrat-h1`}>
            Our Core Value
          </h2>

          <div className={styles.valueDiagram}>
            <div
              ref={(el) => {
                valueLabelRefs.current[0] = el;
              }}
              className={`${styles.valueLabelGroup} ${styles.valueLabelTop}`}
            >
              <h3 className={`${styles.valueLabelTitle} roboto-section-label`}>Acoustics</h3>
              <p className={`${styles.valueLabelDesc} pretendard-body-kr`}>
                원음의 밀도를 해치지 않는 순수한 울림
              </p>
            </div>

            <svg
              className={styles.valueDiagramSvg}
              viewBox="0 0 820 794"
              fill="none"
              aria-hidden="true"
            >
              <path
                ref={(el) => {
                  valuePathRefs.current[0] = el;
                }}
                d="M 410,94.5 A 244.5,239.5 0 1,1 410,573.5 A 244.5,239.5 0 1,1 410,94.5"
                stroke="#2C2C2C"
                strokeWidth="1"
              />
              <path
                ref={(el) => {
                  valuePathRefs.current[1] = el;
                }}
                d="M 72.11,723.35 A 244.5,239.5 0 1,1 417.89,384.65 A 244.5,239.5 0 1,1 72.11,723.35"
                stroke="#2C2C2C"
                strokeWidth="1"
              />
              <path
                ref={(el) => {
                  valuePathRefs.current[2] = el;
                }}
                d="M 747.89,723.35 A 244.5,239.5 0 1,1 402.11,384.65 A 244.5,239.5 0 1,1 747.89,723.35"
                stroke="#2C2C2C"
                strokeWidth="1"
              />
              <circle
                ref={(el) => {
                  valueDotRefs.current[0] = el;
                }}
                cx="410"
                cy="94.5"
                r="8.5"
                fill="#2C2C2C"
              />
              <circle
                ref={(el) => {
                  valueDotRefs.current[1] = el;
                }}
                cx="72.11"
                cy="723.35"
                r="8.5"
                fill="#2C2C2C"
              />
              <circle
                ref={(el) => {
                  valueDotRefs.current[2] = el;
                }}
                cx="747.89"
                cy="723.35"
                r="8.5"
                fill="#2C2C2C"
              />
            </svg>

            <span className={styles.valueCenterBrand}>SONEX</span>

            <div
              ref={(el) => {
                valueLabelRefs.current[1] = el;
              }}
              className={`${styles.valueLabelGroup} ${styles.valueLabelLeft}`}
            >
              <h3 className={`${styles.valueLabelTitle} roboto-section-label`}>Aesthetics</h3>
              <p className={`${styles.valueLabelDesc} pretendard-body-kr`}>
                불필요한 장식을 덜어낸 유려한 조형미
              </p>
            </div>

            <div
              ref={(el) => {
                valueLabelRefs.current[2] = el;
              }}
              className={`${styles.valueLabelGroup} ${styles.valueLabelRight}`}
            >
              <h3 className={`${styles.valueLabelTitle} roboto-section-label`}>Ergonomic</h3>
              <p className={`${styles.valueLabelDesc} pretendard-body-kr`}>
                기기의 존재를 잊게 만드는 무의식적 편안함
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.resonanceSection} aria-labelledby="brand-resonance-title">
        <div className={styles.resonanceInner}>
          <h2
            ref={resonanceTitleRef}
            id="brand-resonance-title"
            className={`${styles.resonanceTitle} montserrat-h1`}
          >
            Resonance Beyond Time
          </h2>
          <p ref={resonanceDescRef} className={`${styles.resonanceDesc} pretendard-body-kr`}>
            SONEX는 단기적인 유행을 넘어 오래도록 곁에 머무는 사운드 오브제를 만들며,
            <br />
            지속 가능한 내일의 청취 문화를 선도합니다.
          </p>

          <div className={styles.resonanceGrid}>
            {RESONANCE_CARDS.map((card, index) => (
              <article
                key={card.title}
                ref={(el) => {
                  resonanceCardRefs.current[index] = el;
                }}
                className={`${styles.resonanceCard} ${styles[`resonanceCard_${card.size}`]}`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className={styles.resonanceImage}
                />
                <div className={styles.resonanceOverlay} aria-hidden="true" />
                <div className={styles.resonanceCardText}>
                  <h3 className={`${styles.resonanceCardTitle} roboto-spec-title`}>
                    {card.title}
                  </h3>
                  <p className={`${styles.resonanceCardDesc} pretendard-body-kr`}>
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Brand;
