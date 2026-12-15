import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import sec02Image1 from '../../../assets/images/thearchive-sec02-image1.jpg';
import sec02Image2 from '../../../assets/images/thearchive-sec02-image2.jpg';
import sec02Image3 from '../../../assets/images/thearchive-sec02-image3.jpg';
import sec03IvoryRose from '../../../assets/images/thearchive-sec03-ivory-rose.png';
import sec03StoneTaupe from '../../../assets/images/thearchive-sec03-stone-taupe.png';
import sec03SlateBlue from '../../../assets/images/thearchive-sec03-slate-blue.png';
import sec03GraphiteBlack from '../../../assets/images/thearchive-sec03-graphite-black.png';
import sec04Image1 from '../../../assets/images/thearchive-sec04-image1.jpg';
import sec04Image2 from '../../../assets/images/thearchive-sec04-image2.jpg';
import sec04Image3 from '../../../assets/images/thearchive-sec04-image3.jpg';
import sec04Image4 from '../../../assets/images/thearchive-sec04-image4.jpg';
import styles from './Product.module.css';

gsap.registerPlugin(ScrollTrigger);

const OBJECT_IMAGES = [
  { src: sec04Image1, alt: 'SONEX Object 1' },
  { src: sec04Image2, alt: 'SONEX Object 2' },
  { src: sec04Image3, alt: 'SONEX Object 3' },
  { src: sec04Image4, alt: 'SONEX Object 4' },
];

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
  const kvTitleRef = useRef(null);
  const detailsSectionRef = useRef(null);
  const detailsHeaderRef = useRef(null);
  const detailsListRef = useRef(null);
  const detailRowRefs = useRef([]);
  const colorSectionRef = useRef(null);
  const colorHeaderRef = useRef(null);
  const colorListRef = useRef(null);
  const colorMediaRef = useRef(null);
  const colorDotsRef = useRef(null);
  const objectHeaderRef = useRef(null);
  const objectGridRef = useRef(null);
  const objectCardRefs = useRef([]);
  const [activeColorIndex, setActiveColorIndex] = useState(0);

  useEffect(() => {
    const sectionEl = detailsSectionRef.current;
    const headerEl = detailsHeaderRef.current;
    const listEl = detailsListRef.current;
    const rows = detailRowRefs.current.filter(Boolean);
    if (!sectionEl) return undefined;

    const ctx = gsap.context(() => {
      if (kvTitleRef.current) {
        gsap.fromTo(
          kvTitleRef.current,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }
        );
      }

      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      if (headerEl) {
        masterTl.fromTo(
          headerEl.children,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
          }
        );
      }

      rows.forEach((rowEl) => {
        const imageEl = rowEl.querySelector('[data-detail-image]');
        const textEl = rowEl.querySelector('[data-detail-text]');

        if (imageEl) {
          masterTl.fromTo(
            imageEl,
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
            '-=0.25'
          );
        }

        if (textEl) {
          masterTl.fromTo(
            textEl.children,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: 'power3.out',
            },
            '-=0.5'
          );
        }
      });

      if (colorSectionRef.current) {
        const colorTl = gsap.timeline({
          scrollTrigger: {
            trigger: colorSectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        if (colorHeaderRef.current) {
          colorTl.fromTo(
            colorHeaderRef.current.children,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.14,
              ease: 'power3.out',
            }
          );
        }

        if (colorListRef.current) {
          colorTl.fromTo(
            colorListRef.current.children,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power3.out',
            },
            '-=0.45'
          );
        }

        const colorMediaTargets = [colorMediaRef.current, colorDotsRef.current].filter(Boolean);
        if (colorMediaTargets.length > 0) {
          colorTl.fromTo(
            colorMediaTargets,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power3.out',
            },
            '-=0.55'
          );
        }
      }

      if (objectHeaderRef.current) {
        gsap.fromTo(
          objectHeaderRef.current.children,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: objectHeaderRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      const objectCards = objectCardRefs.current.filter(Boolean);
      if (objectGridRef.current && objectCards.length > 0) {
        gsap.fromTo(
          objectCards,
          { opacity: 0, y: 32, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: objectGridRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className={styles.page}>
      <section className={styles.kvSection} aria-label="The Archive Visual">
        <h1 ref={kvTitleRef} className={`${styles.kvTitle} montserrat-hero-kv`}>THE ARCHIVE</h1>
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

          <div ref={detailsListRef} className={styles.detailsList}>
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

      <section
        ref={colorSectionRef}
        className={styles.colorSection}
        aria-labelledby="archive-color-title"
      >
        <div className={styles.colorInner}>
          <div className={styles.colorLeft}>
            <div ref={colorHeaderRef} className={styles.colorHeader}>
              <h2 id="archive-color-title" className={`${styles.colorTitle} montserrat-h1`}>
                Color Archive
              </h2>
              <p className={`${styles.colorSubtitle} pretendard-acent-body-kr`}>
                당신만의 색상을 선택해보세요.
              </p>
            </div>

            <div
              ref={colorListRef}
              className={styles.colorList}
              role="tablist"
              aria-label="Color Archive Options"
            >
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
            <div ref={colorMediaRef} className={styles.colorMedia}>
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

            <div ref={colorDotsRef} className={styles.colorDots} aria-hidden="true">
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

      <section className={styles.objectSection} aria-labelledby="archive-object-title">
        <div className={styles.objectInner}>
          <div ref={objectHeaderRef} className={styles.objectHeader}>
            <h2 id="archive-object-title" className={`${styles.objectTitle} montserrat-h1`}>
              THE OBJECT
            </h2>
            <p className={`${styles.objectSubtitle} pretendard-acent-body-kr`}>
              단 하나의 완결된 소장품으로 채워지는 SONEX의 전체 구성을 아카이브합니다.
            </p>
          </div>

          <div ref={objectGridRef} className={styles.objectGrid}>
            {OBJECT_IMAGES.map((item, index) => (
              <div
                key={item.alt}
                ref={(el) => {
                  objectCardRefs.current[index] = el;
                }}
                className={styles.objectCard}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className={styles.objectImage}
                  width={302}
                  height={277}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.bannerSection} aria-labelledby="archive-banner-title">
        <div className={styles.bannerInner}>
          <div className={styles.bannerText}>
            <h2 id="archive-banner-title" className={`${styles.bannerTitle} montserrat-h1`}>
              Form Follows Pure Sound
            </h2>
            <p className={`${styles.bannerSubtitle} pretendard-acent-body-kr`}>
              정교한 설계의 기록이 완성한 SONEX만의 순수한 울림을 직접 마주하세요.
            </p>
          </div>

          <Link to="/the-sound" className={`${styles.bannerButton} roboto-gnb-button`}>
            <span>DISCOVER THE SOUND</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className={styles.bannerIcon}
            >
              <path
                d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Product;
