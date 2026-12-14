import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import heroKvVideo from '../../../assets/images/hero-kv-video.mp4';
import mainAbout1 from '../../../assets/images/main-about-1.jpg';
import mainAbout2 from '../../../assets/images/main-about-2.jpg';
import mainAbout3 from '../../../assets/images/main-about-3.jpg';
import mainProductIvory from '../../../assets/images/main-product-ivory.png';
import mainProductSlateblue from '../../../assets/images/main-product-slateblue.png';
import mainProductStonetaupe from '../../../assets/images/main-product-stonetaupe.png';
import mainProductGraphite from '../../../assets/images/graphite-black.png';
import mainIvoryFold from '../../../assets/images/main-ivory-fold.png';
import mainSonexDriver from '../../../assets/images/main-sonex-driver.png';
import mainSonexHalf from '../../../assets/images/main-sonex-half.png';
import leftIcon from '../../../assets/images/icon/left-icon.svg';
import rightIcon from '../../../assets/images/icon/right-icon.svg';
import rightUpIcon from '../../../assets/images/icon/right-up-icon.svg';
import { initHomeAnimations } from './Home.animations';
import styles from './Home.module.css';

const ABOUT_IMAGES = [
  { src: mainAbout1, alt: 'SONEX design and acoustic engineering' },
  { src: mainAbout2, alt: 'SONEX minimalist headphone detail' },
  { src: mainAbout3, alt: 'SONEX immersive listening experience' },
];

const PRODUCT_ITEMS = [
  { name: 'Ivory Rose', image: mainProductIvory },
  { name: 'Stone Taupe', image: mainProductStonetaupe },
  { name: 'Graphite Black', image: mainProductGraphite },
  { name: 'Slate Blue', image: mainProductSlateblue },
];

function Home() {
  const pageRef = useRef(null);
  const foldSectionRef = useRef(null);
  const foldFirstRef = useRef(null);
  const foldSecondRef = useRef(null);
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [activeFoldStep, setActiveFoldStep] = useState(0);
  const [productDragX, setProductDragX] = useState(0);
  const [isProductDragging, setIsProductDragging] = useState(false);
  const productDragRef = useRef({ active: false, pointerId: null, startX: 0 });
  const activeProduct = PRODUCT_ITEMS[activeProductIndex];
  const prevProduct =
    PRODUCT_ITEMS[(activeProductIndex - 1 + PRODUCT_ITEMS.length) % PRODUCT_ITEMS.length];
  const nextProduct = PRODUCT_ITEMS[(activeProductIndex + 1) % PRODUCT_ITEMS.length];

  useEffect(() => {
    const cleanup = initHomeAnimations({
      container: pageRef.current,
      foldSection: foldSectionRef.current,
      onFoldStepChange: setActiveFoldStep,
      foldFirst: foldFirstRef.current,
      foldSecond: foldSecondRef.current,
      styles,
    });
    return cleanup;
  }, []);

  const handlePrevProduct = () => {
    setActiveProductIndex(
      (prev) => (prev - 1 + PRODUCT_ITEMS.length) % PRODUCT_ITEMS.length
    );
  };

  const handleNextProduct = () => {
    setActiveProductIndex((prev) => (prev + 1) % PRODUCT_ITEMS.length);
  };

  const handleSelectProduct = (index) => {
    if (index === activeProductIndex) return;
    setActiveProductIndex(index);
  };

  const handleProductPointerDown = (e) => {
    if (window.innerWidth > 767) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    productDragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
    };
    setIsProductDragging(true);
    setProductDragX(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleProductPointerMove = (e) => {
    const drag = productDragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    setProductDragX(e.clientX - drag.startX);
  };

  const handleProductPointerEnd = (e) => {
    const drag = productDragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const deltaX = e.clientX - drag.startX;
    drag.active = false;
    setIsProductDragging(false);
    setProductDragX(0);

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (deltaX <= -40) {
      handleNextProduct();
    } else if (deltaX >= 40) {
      handlePrevProduct();
    }
  };

  return (
    <div ref={pageRef} className={styles.page}>
      <section className={styles.kvSection} aria-label="SONEX Main Visual">
        <video
          className={styles.kvVideo}
          src={heroKvVideo}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      </section>

      <section className={styles.aboutSection} aria-labelledby="home-about-title">
        <div className={styles.aboutInner}>
          <h2 id="home-about-title" className={`${styles.aboutTitle} montserrat-h1`}>
            ABOUT US
          </h2>

          <div className={styles.aboutGrid}>
            <p className={`${styles.aboutTextKo} pretendard-body-ko`}>
              SONEX는 좋은 소리가 세심한 설계와 깊은 고민에서 비롯된다고 믿습니다.{' '}
              <br className={styles.desktopBreak} />
              정밀한 음향 기술과 사용자 중심의 디자인을 바탕으로, 일상의 작은 울림까지 섬세하게{' '}
              <br className={styles.desktopBreak} />
              전달하며 누구나 자연스럽고 깊이 몰입할 수 있는 새로운 청취의 기준을 만들어갑니다.
            </p>
            <p className={`${styles.aboutTextEn} roboto-body-en`}>
              SONEX believes great sound begins with thoughtful design. By uniting{' '}
              <br className={styles.desktopBreak} />
              precise acoustic engineering with human-centered form, we deliver{' '}
              <br className={styles.desktopBreak} />
              subtle details and natural, deeply immersive listening experiences.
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
                  width={411}
                  height={320}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.productSection}
        aria-labelledby="home-product-title"
      >
        <div className={styles.productInner}>
          <h2 id="home-product-title" className={`${styles.productTitle} montserrat-h1`}>
            OUR PRODUCT
          </h2>

          <p className={`${styles.productDesc} pretendard-body-kr`}>
            절제된 실루엣 위에 섬세한 메탈과 매트한 질감을 더해 감각적인 무드를 완성했습니다.
            <br className={styles.desktopBreak} />
            일상의 모든 순간에 자연스러운 깊이를 더하는 네 가지 컬러의 조형을 만나보세요.
          </p>

          <div className={styles.productShowcase}>
            <div className={`${styles.productSideBox} ${styles.productSideBoxLeft}`}>
              <button
                type="button"
                className={`${styles.mainProductLeftBtn} roboto-gnb-button`}
                onClick={handlePrevProduct}
                aria-label="Previous product"
              >
                <span>LEFT</span>
                <img
                  src={leftIcon}
                  alt=""
                  aria-hidden="true"
                  className={styles.productSideIcon}
                />
              </button>
              <button
                type="button"
                className={styles.productSideImageBtn}
                onClick={handlePrevProduct}
                aria-label={`Select ${prevProduct.name}`}
              >
                <img
                  src={prevProduct.image}
                  alt={`SONEX ${prevProduct.name}`}
                  className={styles.productSideImage}
                />
              </button>
            </div>

            <div
              className={styles.productMedia}
              onPointerDown={handleProductPointerDown}
              onPointerMove={handleProductPointerMove}
              onPointerUp={handleProductPointerEnd}
              onPointerCancel={handleProductPointerEnd}
              style={
                isProductDragging
                  ? { transform: `translateX(${productDragX * 0.35}px)`, transition: 'none' }
                  : undefined
              }
            >
              <img
                key={`${activeProduct.name}-${activeProductIndex}`}
                src={activeProduct.image}
                alt={`SONEX ${activeProduct.name}`}
                className={`${styles.productImage} ${styles.productImageFadeUp}`}
                width={411}
                height={600}
                draggable={false}
              />
            </div>

            <div className={`${styles.productSideBox} ${styles.productSideBoxRight}`}>
              <button
                type="button"
                className={styles.productSideImageBtn}
                onClick={handleNextProduct}
                aria-label={`Select ${nextProduct.name}`}
              >
                <img
                  src={nextProduct.image}
                  alt={`SONEX ${nextProduct.name}`}
                  className={styles.productSideImage}
                />
              </button>
              <button
                type="button"
                className={`${styles.mainProductRightBtn} roboto-gnb-button`}
                onClick={handleNextProduct}
                aria-label="Next product"
              >
                <img
                  src={rightIcon}
                  alt=""
                  aria-hidden="true"
                  className={styles.productSideIcon}
                />
                <span>RIGHT</span>
              </button>
            </div>
          </div>

          <p className={`${styles.productLabel} roboto-section-label`}>
            {activeProduct.name}
          </p>

          <div className={styles.productDots} role="tablist" aria-label="SONEX Product Colors">
            {PRODUCT_ITEMS.map((item, index) => {
              const isActive = index === activeProductIndex;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={item.name}
                  className={`${styles.productDot} ${isActive ? styles.productDotActive : ''}`}
                  onClick={() => handleSelectProduct(index)}
                />
              );
            })}
          </div>
        </div>
      </section>

      <div ref={foldSectionRef} className={styles.foldPinWrap}>
        <section
          className={styles.foldSection}
          aria-labelledby="home-fold-title"
        >
          <div className={styles.foldBgText} aria-hidden="true">
            BEST
            <br />
            QUALITY
          </div>

          <div className={styles.foldInner}>
            <div
              ref={foldFirstRef}
              className={`${styles.foldSlide}`}
              aria-hidden={activeFoldStep !== 0}
            >
              <div className={styles.foldMedia}>
                <img
                  src={mainIvoryFold}
                  alt="SONEX folding architecture detail"
                  className={styles.foldImage}
                />
              </div>

              <div className={styles.foldContent}>
                <h2 id="home-fold-title" className={`${styles.foldTitle} montserrat-h1`}>
                  Precision in
                  <br />
                  Every Curve
                </h2>
                <p className={`${styles.foldDesc} pretendard-body-kr`}>
                  불필요한 유격 없이 하나의 선으로 맞물리는 폴딩 아키텍처. 착용 시에는 머리를
                  감싸는 최적의 장력을 유지하고, 접었을 때는 가장 콤팩트한 부피로 수납되는
                  인체공학적 설계를 구현했습니다.
                </p>
              </div>
            </div>

            <div
              className={`${styles.foldSlide} ${styles.foldSlideReversed}`}
              aria-hidden={activeFoldStep !== 1}
              ref={foldSecondRef}
            >
              <div className={styles.foldContent}>
                <h2 className={`${styles.foldTitle} montserrat-h1`}>
                  The Heart of
                  <br />
                  Sound
                </h2>
                <p className={`${styles.foldDesc} pretendard-body-kr`}>
                  모든 소리의 중심에는 정교하게 설계된 드라이버가 있습니다. SONEX는 진동판과
                  내부 음향 구조를 세밀하게 조율하여 작은 소리까지 섬세하게 표현하고,
                  선명한 고음부터 깊은 저음까지 균형 잡힌 사운드를 구현합니다.
                </p>
                <Link
                  to="/the-sound"
                  className={`${styles.foldButton} roboto-gnb-button`}
                  tabIndex={activeFoldStep === 1 ? 0 : -1}
                >
                  Explore The Sound
                </Link>
              </div>

              <div className={styles.foldMedia}>
                <img
                  src={mainSonexDriver}
                  alt="SONEX acoustic driver unit"
                  className={styles.foldDriverImage}
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.contactSection} aria-labelledby="home-contact-title">
        <div className={styles.contactInner}>
          <h2 id="home-contact-title" className={`${styles.contactTitle} montserrat-h1`}>
            Beyond The Sound
          </h2>
          <p className={`${styles.contactDesc} pretendard-body-kr`}>
            정교한 음향 공학이 빚어낸 순수한 울림,
            <br />
            지금 SONEX와 함께 온전한 사운드의 세계를 경험하세요.
          </p>

          <form
            className={styles.contactBody}
            onSubmit={(event) => event.preventDefault()}
          >
            <div className={styles.contactFormFields}>
              <div className={styles.contactField}>
                <label htmlFor="contact-name" className={`${styles.contactLabel} pretendard-body-kr`}>
                  이름
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="이름을 작성해주세요."
                  className={`${styles.contactInput} pretendard-spec-dec`}
                />
              </div>

              <div className={styles.contactField}>
                <label htmlFor="contact-phone" className={`${styles.contactLabel} pretendard-body-kr`}>
                  전화번호
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="전화번호를 작성해주세요."
                  className={`${styles.contactInput} pretendard-spec-dec`}
                />
              </div>

              <div className={styles.contactField}>
                <label htmlFor="contact-email-id" className={`${styles.contactLabel} pretendard-body-kr`}>
                  이메일
                </label>
                <div className={styles.contactEmailRow}>
                  <input
                    id="contact-email-id"
                    type="text"
                    aria-label="이메일 아이디"
                    className={`${styles.contactEmailLocal} pretendard-spec-dec`}
                  />
                  <span className={`${styles.contactEmailAt} pretendard-body-kr`}>@</span>
                  <input
                    type="text"
                    aria-label="이메일 도메인"
                    className={`${styles.contactEmailDomain} pretendard-spec-dec`}
                  />
                </div>
              </div>

              <div className={styles.contactField}>
                <label htmlFor="contact-message" className={`${styles.contactLabel} pretendard-body-kr`}>
                  문의내용
                </label>
                <textarea
                  id="contact-message"
                  placeholder="문의 내용을 자유롭게 입력해주세요."
                  className={`${styles.contactTextarea} pretendard-spec-dec`}
                />
              </div>
            </div>

            <button
              type="submit"
              className={`${styles.contactCircleBtn} roboto-gnb-button`}
            >
              <span>CONTACT WITH US</span>
              <img
                src={rightUpIcon}
                alt=""
                aria-hidden="true"
                className={styles.contactCircleIcon}
                width={13}
                height={13}
              />
            </button>
          </form>

          <img
            src={mainSonexHalf}
            alt="SONEX headphone side profile"
            className={styles.contactHalfImage}
            width={380}
            height={875}
          />
        </div>
      </section>
    </div>
  );
}

export default Home;
