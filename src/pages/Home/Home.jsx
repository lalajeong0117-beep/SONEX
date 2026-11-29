import { useEffect, useRef, useState } from 'react';
import starIcon from '../../assets/images/icon/star-icon.svg';
import mainAbout1 from '../../assets/images/main-about-1.jpg';
import mainAbout2 from '../../assets/images/main-about-2.jpg';
import mainAbout3 from '../../assets/images/main-about-3.jpg';
import { initHomeAnimations } from './Home.animations';
import styles from './Home.module.css';

const STAR_COUNT = 5;

const ABOUT_IMAGES = [
  { src: mainAbout1, alt: 'SONEX design and acoustic engineering' },
  { src: mainAbout2, alt: 'SONEX minimalist headphone detail' },
  { src: mainAbout3, alt: 'SONEX immersive listening experience' },
];

const PRODUCT_COLORS = [
  'Deep Blue',
  'Soft Sliver',
  'Sage Green',
  'Midnight Black',
];

function StarRating() {
  return (
    <div className={styles.stars} aria-label="5 out of 5 stars">
      {Array.from({ length: STAR_COUNT }, (_, index) => (
        <img
          key={index}
          src={starIcon}
          alt=""
          aria-hidden="true"
          className={styles.starIcon}
          width={15}
          height={14}
        />
      ))}
    </div>
  );
}

function Home() {
  const pageRef = useRef(null);
  const productSectionRef = useRef(null);
  const [activeColorIndex, setActiveColorIndex] = useState(0);

  useEffect(() => {
    const cleanup = initHomeAnimations({
      container: pageRef.current,
      productSection: productSectionRef.current,
      colorCount: PRODUCT_COLORS.length,
      onActiveColorChange: setActiveColorIndex,
    });
    return cleanup;
  }, []);

  return (
    <div ref={pageRef} className={styles.page}>
      <section className={styles.kvSection} aria-label="SONEX Main Visual">
        <div className={styles.kvUpper}>
          <div className={styles.kvUpperInner}>
            <div className={styles.quoteUpper}>
              <p className={styles.quoteText}>
                “ Lose yourself in every note.
                <br />
                Feel the depth of every beat.
                <br />
                Discover a sound that brings
                <br />
                every moment to life ”
              </p>
              <StarRating />
            </div>

            <h1 className={styles.visualTitleTop}>SONEX</h1>
          </div>
        </div>

        <div className={styles.kvLowerBand}>
          <div className={styles.kvLowerInner}>
            <span className={styles.visualTitleBottom} aria-hidden="true">
              SONEX
            </span>

            <div className={styles.quoteLower}>
              <p className={styles.quoteText}>
                “ We believe sound is more
                <br />
                than something you hear.
                <br />
                It&apos;s something you feel,
                <br />
                remember, and live ”
              </p>
              <StarRating />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.aboutSection} aria-labelledby="home-about-title">
        <div className={styles.aboutInner}>
          <h2 id="home-about-title" className={styles.aboutTitle}>
            ABOUT US
          </h2>

          <div className={styles.aboutGrid}>
            <p className={styles.aboutTextKo}>
              SONEX는 좋은 소리가 세심한 설계와 깊은 고민에서 시작된<br className={styles.desktopBreak} />
              다고 믿습니다. 정밀한 음향 기술과 사용자 중심의 설계를 바<br className={styles.desktopBreak} />
              탕으로, 일상 속 작은 소리까지 섬세하게 전달하며 누구나 자<br className={styles.desktopBreak} />
              연스럽고 편안하게 몰입할 수 있는 새로운 청취 경험을 만들어<br className={styles.desktopBreak} />
              갑니다.
            </p>
            <p className={styles.aboutTextEn}>
              SONEX believes great sound begins with thoughtful <br className={styles.desktopBreak} />
              design. We bring together precise audio technology and <br className={styles.desktopBreak} />
              human-centered engineering to create listening <br className={styles.desktopBreak} />
              experiences that feel natural, comfortable, and deeply <br className={styles.desktopBreak} />
              immersive.
            </p>
          </div>
        </div>

        <div className={styles.aboutGallery}>
          <div className={styles.aboutImageGrid}>
            {ABOUT_IMAGES.map((image) => (
              <div key={image.alt} className={styles.aboutImageItem}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className={styles.aboutImage}
                  width={517}
                  height={237}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={productSectionRef}
        className={styles.productSection}
        aria-labelledby="home-product-title"
      >
        <div className={styles.productInner}>
          <div className={styles.productContent}>
            <h2 id="home-product-title" className={styles.productTitle}>
              OUR
              <br />
              PRODUCT
            </h2>

            <p className={styles.productDesc}>
              SONEX는 정밀한 음향 기술과 편안한 착용감, 직관적<br className={styles.desktopBreak} />
              인 디자인을 하나의 헤드폰에 담았습니다. 일상의 모든 <br className={styles.desktopBreak} />
              순간에 자연스럽게 스며드는 사운드를 경험해 보세요.
            </p>
          </div>

          <ul className={styles.productColorList} aria-label="SONEX Product Colors">
            {PRODUCT_COLORS.map((colorName, index) => {
              const isActive = index === activeColorIndex;
              return (
                <li
                  key={colorName}
                  className={`${styles.productColorItem} ${isActive ? styles.productColorItemActive : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span className={styles.productColorText}>{colorName}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Home;
