import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import sec02Image1 from '../../../assets/images/thearchive-sec02-image1.jpg';
import sec02Image2 from '../../../assets/images/thearchive-sec02-image2.jpg';
import sec02Image3 from '../../../assets/images/thearchive-sec02-image3.jpg';
import sec03IvoryRose from '../../../assets/images/thearchive-sec03-ivory-rose.png';
import sec03StoneTaupe from '../../../assets/images/thearchive-sec03-stone-taupe.png';
import sec03SlateBlue from '../../../assets/images/thearchive-sec03-slate-blue.png';
import sec03GraphiteBlack from '../../../assets/images/thearchive-sec03-graphite-black.png';
import styles from './Product.module.css';

gsap.registerPlugin(ScrollTrigger);

const COLOR_ARCHIVE_ITEMS = [
  { name: 'Ivory Rose', image: sec03IvoryRose },
  { name: 'Stone Taupe', image: sec03StoneTaupe },
  { name: 'Slate Blue', image: sec03SlateBlue },
  { name: 'Graphite Black', image: sec03GraphiteBlack },
];

const DETAIL_ITEMS = [
  {
    image: sec02Image1,
    alt: '아노다이징 메탈 실루엣',
    reverse: false,
    titleLines: ['이음새 없이 흐르는', '아노다이징 메탈 실루엣'],
    description:
      '정밀 가공된 메탈릭 사이드 암은 두상의 각도에 맞춰 부드럽게 회전하며 견고한 지지력을 유지합니다. 빛의 각도에 따라 은은하게 변하는 무광 금속의 결이 단정한 조형미를 완성합니다.',
  },
  {
    image: sec02Image2,
    alt: '고밀도 소프트 쿠션',
    reverse: true,
    titleLines: ['귀의 윤곽을 감싸는', '고밀도 소프트 쿠션'],
    description:
      '피부에 닿는 순간 자연스럽게 밀착되는 매트 텍스처 소재는 장시간 착용에도 압박감을 남기지 않습니다. 외부의 소음을 고요하게 차단해 오직 사운드의 밀도에만 온전히 몰입할 수 있는 환경을 만듭니다.',
  },
  {
    image: sec02Image3,
    alt: '마이크로 어쿠스틱 패턴',
    reverse: false,
    titleLines: ['소리의 흐름을 다듬는', '마이크로 어쿠스틱 패턴'],
    description:
      '이어컵 표면을 따라 정교하게 배열된 미세 타공 라인은 내부 공기압과 음향의 균형을 섬세하게 조율합니다. 장식을 배제한 기능적 패턴이 SONEX만의 절제된 시그니처가 됩니다.',
  },
];

function Product() {
  const pageRef = useRef(null);
  const detailsSectionRef = useRef(null);
  const detailsHeaderRef = useRef(null);
  const detailRowRefs = useRef([]);
  const [activeColorIndex, setActiveColorIndex] = useState(0);

  useEffect(() => {
    const sectionEl = detailsSectionRef.current;
    const headerEl = detailsHeaderRef.current;
    const rows = detailRowRefs.current.filter(Boolean);
    if (!sectionEl) return undefined;

    const ctx = gsap.context(() => {
      const masterTl = gsap.timeline({ paused: true });
      let lastDirection = 0;

      if (headerEl) {
        masterTl.fromTo(
          headerEl.children,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
          }
        );
      }

      rows.forEach((rowEl, index) => {
        const imageEl = rowEl.querySelector('[data-detail-image]');
        const textEl = rowEl.querySelector('[data-detail-text]');
        const isReverse = DETAIL_ITEMS[index]?.reverse;

        if (imageEl) {
          masterTl.fromTo(
            imageEl,
            { opacity: 0, x: isReverse ? 32 : -32, scale: 1.04 },
            { opacity: 1, x: 0, scale: 1, duration: 0.8, ease: 'power3.out' },
            '-=0.2'
          );
        }

        if (textEl) {
          masterTl.fromTo(
            textEl.children,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power3.out',
            },
            '-=0.55'
          );
        }
      });

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 80%',
        end: 'bottom 20%',
        onEnter: () => {
          lastDirection = 1;
          masterTl.play();
        },
        onLeaveBack: () => {
          lastDirection = -1;
          masterTl.reverse();
        },
        onUpdate: (self) => {
          if (self.direction !== lastDirection) {
            lastDirection = self.direction;
            if (self.direction === 1) {
              masterTl.play();
            } else if (self.direction === -1) {
              masterTl.reverse();
            }
          }
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className={styles.page}>
      <section className={styles.kvSection} aria-label="The Archive Visual">
        <h1 className={`${styles.kvTitle} montserrat-hero-kv`}>THE ARCHIVE</h1>
      </section>

      <section
        ref={detailsSectionRef}
        className={styles.detailsSection}
        aria-labelledby="archive-details-title"
      >
        <div className={styles.detailsInner}>
          <div ref={detailsHeaderRef} className={styles.detailsHeader}>
            <h2 id="archive-details-title" className={`${styles.detailsTitle} montserrat-h1`}>
              The Details
            </h2>
            <p className={`${styles.detailsSubtitle} pretendard-acent-body-kr`}>
              감각을 깨우는 정밀한 마감을 완성합니다.
            </p>
          </div>

          <div className={styles.detailsList}>
            {DETAIL_ITEMS.map((item, index) => (
              <article
                key={item.alt}
                ref={(el) => {
                  detailRowRefs.current[index] = el;
                }}
                className={`${styles.detailRow} ${
                  item.reverse ? styles.detailRowReverse : ''
                }`}
              >
                <div data-detail-image className={styles.detailImageWrap}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    className={styles.detailImage}
                    width={738}
                    height={380}
                  />
                </div>

                <div data-detail-text className={styles.detailText}>
                  <h3 className={`${styles.detailTitle} pretendard-sec-title-kr`}>
                    {item.titleLines[0]}
                    <br />
                    {item.titleLines[1]}
                  </h3>
                  <p className={`${styles.detailDesc} pretendard-body-kr`}>
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.colorSection} aria-labelledby="archive-color-title">
        <div className={styles.colorInner}>
          <div className={styles.colorLeft}>
            <div className={styles.colorHeader}>
              <h2 id="archive-color-title" className={`${styles.colorTitle} montserrat-h1`}>
                Color Archive
              </h2>
              <p className={`${styles.colorSubtitle} pretendard-acent-body-kr`}>
                당신만의 색상을 선택해보세요.
              </p>
            </div>

            <div className={styles.colorList} role="tablist" aria-label="Color Archive Options">
              {COLOR_ARCHIVE_ITEMS.map((item, index) => {
                const isActive = index === activeColorIndex;
                return (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.colorItem} ${
                      isActive ? styles.colorItemActive : ''
                    }`}
                    onClick={() => setActiveColorIndex(index)}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.colorRight}>
            <div className={styles.colorMedia}>
              {COLOR_ARCHIVE_ITEMS.map((item, index) => {
                const isActive = index === activeColorIndex;
                return (
                  <img
                    key={item.name}
                    src={item.image}
                    alt={`SONEX ${item.name}`}
                    aria-hidden={!isActive}
                    width={407}
                    height={640}
                    className={`${styles.colorImage} ${
                      isActive ? styles.colorImageActive : ''
                    }`}
                  />
                );
              })}
            </div>

            <div className={styles.colorDots} aria-hidden="true">
              {COLOR_ARCHIVE_ITEMS.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  tabIndex={-1}
                  className={`${styles.colorDot} ${
                    index === activeColorIndex ? styles.colorDotActive : ''
                  }`}
                  onClick={() => setActiveColorIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Product;
