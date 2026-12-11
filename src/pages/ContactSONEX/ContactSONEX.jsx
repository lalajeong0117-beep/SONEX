import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import contactUnderIcon from '../../../assets/images/icon/contact-under-icon.svg';
import contactRightSideIcon from '../../../assets/images/icon/contact-right-side-icon.svg';
import contactFaqDownIcon from '../../../assets/images/icon/contact-faq-down-icon.svg';
import styles from './ContactSONEX.module.css';

gsap.registerPlugin(ScrollTrigger);

const PHONE_PREFIXES = ['010', '011', '016', '017', '018', '019'];
const EMAIL_DOMAINS = ['naver.com', 'gmail.com', 'daum.net', 'kakao.com', '직접 입력'];

const FAQ_CATEGORIES = [
  {
    id: 'collaboration',
    label: 'Collaboration',
    items: [
      {
        question: '브랜드 또는 아티스트 콜라보레이션은 어떤 범위까지 진행 가능한가요?',
        answer:
          '외관 컬러 및 소재(스톤 토프·로즈골드 등) 커스터마이징부터 전용 사운드 프리셋 튜닝, 리미티드 에디션 패키지 디자인까지 브랜드 정체성에 맞춘 공동 프로젝트를 기획합니다.',
      },
      {
        question: '협업 제안 후 검토 및 프로젝트 착수까지 기간은 얼마나 소요되나요?',
        answer:
          '상단 제안 폼을 통해 기획안(PDF)을 접수해 주시면 전담 디렉터 검토 후 영업일 기준 2~3일 이내에 1차 미팅 일정을 안내해 드립니다.',
      },
      {
        question: '팝업 스토어나 갤러리 전시를 위한 단기 협찬·협업도 가능한가요?',
        answer:
          '네. SONEX의 미니멀 오브제 감도와 결을 같이하는 전시, 건축·디자인 페어, 팝업 프로젝트에 한해 제품 디스플레이 및 청음 존 협업을 적극 검토합니다.',
      },
      {
        question: '공식 기획안이 아직 완성되지 않은 초기 아이디어 단계에서도 문의할 수 있나요?',
        answer:
          '가능합니다. 프로젝트의 방향성과 희망 일정, 레퍼런스 무드보드 정도만 간단히 작성해 주시면 파트너십 팀과 함께 구체적인 협업 형태를 논의하실 수 있습니다.',
      },
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise & B2B',
    items: [
      {
        question: '기업 간(B2B) 대량 구매의 최소 주문 수량(MOQ)은 얼마인가요?',
        answer:
          '임직원 기프트, VIP 클라이언트 증정 및 기업 프로젝트 목적의 B2B 오더는 최소 30유닛부터 가능하며, 수량 구간별 전용 기업 단가표가 적용됩니다.',
      },
      {
        question: '헤드폰 본체나 패키지에 기업 로고 각인(커스터마이징)을 추가할 수 있나요?',
        answer:
          '50유닛 이상 오더 시 헤드밴드 내측 또는 이어컵 하우징의 미세 레이저 각인과 기업 전용 메시지 카드·슬리브 패키지 제작 옵션을 지원합니다.',
      },
      {
        question: '공식 리테일 및 해외 유통 파트너십 검토 기준은 무엇인가요?',
        answer:
          '하이엔드 라이프스타일 편집숍, 디자인 셀렉트 스토어 및 프리미엄 오디오 전문점을 우선으로 검토합니다. 회사 소개서와 매장 포트폴리오를 첨부해 주시면 담당자가 회신드립니다.',
      },
      {
        question: '구매 전 기업 내부 검토용 테스트 샘플(데모 유닛)을 받아볼 수 있나요?',
        answer:
          '법인 사업자 및 공식 제휴 검토 기업에 한해 1~2유닛의 데모 샘플 대여 프로그램을 운영하고 있으며, B2B 문의 접수 시 샘플 발송 절차를 안내해 드립니다.',
      },
    ],
  },
  {
    id: 'space-press',
    label: 'Space & Press',
    items: [
      {
        question: '호텔, 프라이빗 라운지, 쇼룸에 SONEX 청음 존을 도입할 수 있나요?',
        answer:
          '네. 호스피탈리티 및 하이엔드 상업 공간을 위한 전용 아카이브 거치대 세팅과 공간 음향 컨설팅 패키지를 B2B 전담 팀에서 맞춤 설계해 드립니다.',
      },
      {
        question: '공간 디자인 스튜디오나 인테리어 설계사와의 B2B 프로젝트 협업도 가능한가요?',
        answer:
          '가능합니다. 설계 초기 단계부터 공간의 마감재 톤앤매너에 맞춘 컬러 매칭과 전용 디스플레이 하드웨어 사양서를 제공해 드립니다.',
      },
      {
        question: '공식 브랜드 로고, 고해상도 제품 컷 등 프레스 킷(Press Kit)을 바로 받을 수 있나요?',
        answer:
          '프레스 및 큐레이터 인증이 완료된 담당자께는 4K 고해상도 스튜디오 아카이브 이미지, 디자인 스토리 문서, 브랜드 가이드라인이 포함된 디지털 프레스 킷 링크를 발급해 드립니다.',
      },
      {
        question: '브랜드 공식 이미지나 사운드 아카이브 자료를 전시·출판물에 인용할 수 있나요?',
        answer:
          '비영리 전시, 디자인 아카이브 출판, 공식 미디어 보도에 한해 출처 표기(© SONEX Acoustic Lab) 조건으로 승인을 도와드리고 있습니다.',
      },
    ],
  },
];

function ContactSONEX() {
  const pageRef = useRef(null);
  const kvTitleRef = useRef(null);
  const faqSectionRef = useRef(null);

  const [name, setName] = useState('');
  const [phonePrefix, setPhonePrefix] = useState('010');
  const [phoneMid, setPhoneMid] = useState('');
  const [phoneLast, setPhoneLast] = useState('');
  const [emailLocal, setEmailLocal] = useState('');
  const [emailDomain, setEmailDomain] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [mapMode, setMapMode] = useState('map');
  const [mapZoom, setMapZoom] = useState(1);
  const [activeFaqCategoryIndex, setActiveFaqCategoryIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(-1);

  const activeFaqCategory = FAQ_CATEGORIES[activeFaqCategoryIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (kvTitleRef.current) {
        gsap.fromTo(
          kvTitleRef.current,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }
        );
      }

      if (faqSectionRef.current) {
        gsap.fromTo(
          faqSectionRef.current,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: faqSectionRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleDomainSelect = (e) => {
    const val = e.target.value;
    setSelectedDomain(val);
    if (val && val !== '직접 입력') {
      setEmailDomain(val);
    } else if (val === '직접 입력') {
      setEmailDomain('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div ref={pageRef} className={styles.page}>
      <section
        className={styles.kvSection}
        aria-label="Contact SONEX Visual"
      >
        <h1 ref={kvTitleRef} className={`${styles.kvTitle} montserrat-hero-kv`}>
          CONTACT SONEX
        </h1>
      </section>

      <section className={styles.touchSection} aria-labelledby="contact-touch-title">
        <div className={styles.touchInner}>
          <div className={styles.formCol}>
            <div className={styles.touchHeader}>
              <h2 id="contact-touch-title" className={`${styles.touchTitle} montserrat-h1`}>
                Get in Touch
              </h2>
              <p className={`${styles.touchSub} roboto-section-label`}>INFORMATION</p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.fieldGroup}>
                <label htmlFor="contact-name" className={styles.fieldLabel}>
                  이름
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className={styles.underlineInput}
                  placeholder="이름을 입력해주세요."
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                />
              </div>

              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>연락처</span>
                <div className={styles.phoneRow}>
                  <div className={styles.selectWrap}>
                    <select
                      aria-label="연락처 앞자리"
                      className={styles.selectInput}
                      value={phonePrefix}
                      onChange={(e) => {
                        setPhonePrefix(e.target.value);
                        setSubmitted(false);
                      }}
                    >
                      {PHONE_PREFIXES.map((prefix) => (
                        <option key={prefix} value={prefix}>
                          {prefix}
                        </option>
                      ))}
                    </select>
                    <img
                      src={contactUnderIcon}
                      alt=""
                      className={styles.selectChevron}
                      width={8}
                      height={4}
                      aria-hidden="true"
                    />
                  </div>
                  <span className={styles.symbol}>-</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={4}
                    aria-label="연락처 중간자리"
                    className={`${styles.underlineInput} ${styles.phoneInput}`}
                    placeholder="0000"
                    value={phoneMid}
                    onChange={(e) => {
                      setPhoneMid(e.target.value.replace(/\D/g, '').slice(0, 4));
                      setSubmitted(false);
                    }}
                  />
                  <span className={styles.symbol}>-</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={4}
                    aria-label="연락처 끝자리"
                    className={`${styles.underlineInput} ${styles.phoneInput}`}
                    placeholder="0000"
                    value={phoneLast}
                    onChange={(e) => {
                      setPhoneLast(e.target.value.replace(/\D/g, '').slice(0, 4));
                      setSubmitted(false);
                    }}
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="contact-email-local" className={styles.fieldLabel}>
                  이메일
                </label>
                <div className={styles.emailRow}>
                  <input
                    id="contact-email-local"
                    type="text"
                    className={`${styles.underlineInput} ${styles.emailLocal}`}
                    value={emailLocal}
                    onChange={(e) => {
                      setEmailLocal(e.target.value);
                      setSubmitted(false);
                    }}
                  />
                  <span className={styles.symbol}>@</span>
                  <div className={styles.emailDomainWrap}>
                    {selectedDomain === '직접 입력' ? (
                      <input
                        type="text"
                        aria-label="이메일 도메인"
                        className={styles.underlineInput}
                        placeholder="domain.com"
                        value={emailDomain}
                        onChange={(e) => {
                          setEmailDomain(e.target.value);
                          setSubmitted(false);
                        }}
                      />
                    ) : (
                      <div className={styles.selectWrapFull}>
                        <select
                          aria-label="이메일 도메인 선택"
                          className={`${styles.selectInput} ${
                            !selectedDomain ? styles.selectPlaceholder : ''
                          }`}
                          value={selectedDomain}
                          onChange={handleDomainSelect}
                        >
                          <option value="" disabled>
                            선택해주세요
                          </option>
                          {EMAIL_DOMAINS.map((domain) => (
                            <option key={domain} value={domain}>
                              {domain}
                            </option>
                          ))}
                        </select>
                        <img
                          src={contactUnderIcon}
                          alt=""
                          className={styles.selectChevron}
                          width={8}
                          height={4}
                          aria-hidden="true"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="contact-message" className={styles.fieldLabel}>
                  문의내용
                </label>
                <textarea
                  id="contact-message"
                  className={styles.underlineTextarea}
                  placeholder="문의 내용을 자유롭게 입력해주세요."
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                />
              </div>

              <div className={styles.submitRow}>
                <button type="submit" className={`${styles.submitBtn} roboto-gnb-button`}>
                  <span>CONTACT WITH US</span>
                  <img
                    src={contactRightSideIcon}
                    alt=""
                    className={styles.submitIcon}
                    width={16}
                    height={14}
                    aria-hidden="true"
                  />
                </button>
                {submitted && (
                  <p className={styles.submitNotice} role="status">
                    문의가 정상적으로 접수되었습니다. 빠르게 답변드리겠습니다.
                  </p>
                )}
              </div>
            </form>
          </div>

          <div className={styles.mapCol}>
            <div
              className={`${styles.mapCard} ${mapMode === 'satellite' ? styles.mapCardSatellite : ''}`}
              aria-label="SONEX Seoul Location Map"
            >
              <div className={styles.mapControlsTop}>
                <button
                  type="button"
                  className={`${styles.mapModeBtn} ${mapMode === 'map' ? styles.mapModeBtnActive : ''}`}
                  onClick={() => setMapMode('map')}
                >
                  Map
                </button>
                <button
                  type="button"
                  className={`${styles.mapModeBtn} ${
                    mapMode === 'satellite' ? styles.mapModeBtnActive : ''
                  }`}
                  onClick={() => setMapMode('satellite')}
                >
                  Satellite
                </button>
              </div>

              <div className={styles.mapZoomControls}>
                <button
                  type="button"
                  className={styles.mapZoomBtn}
                  onClick={() => setMapZoom((z) => Math.min(1.3, Number((z + 0.1).toFixed(1))))}
                  aria-label="지도 확대"
                >
                  +
                </button>
                <button
                  type="button"
                  className={styles.mapZoomBtn}
                  onClick={() => setMapZoom((z) => Math.max(0.9, Number((z - 0.1).toFixed(1))))}
                  aria-label="지도 축소"
                >
                  −
                </button>
              </div>

              <div
                className={styles.mapCanvas}
                style={{ transform: `scale(${mapZoom})` }}
              >
                <svg
                  className={styles.mapSvg}
                  viewBox="0 0 628 500"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="628" height="500" fill={mapMode === 'satellite' ? '#3a3d40' : '#f1f1ef'} />
                  <path
                    d="M0 110 C 180 95, 420 55, 628 75 L 628 0 L 0 0 Z"
                    fill={mapMode === 'satellite' ? '#2c3035' : '#e6e8ea'}
                  />
                  <g
                    stroke={mapMode === 'satellite' ? '#55595e' : '#ffffff'}
                    strokeWidth="6"
                    fill="none"
                  >
                    <path d="M-20 185 L 650 115" />
                    <path d="M-20 275 L 650 215" />
                    <path d="M-20 370 L 650 315" />
                    <path d="M120 80 L 210 510" />
                    <path d="M295 65 L 380 510" />
                    <path d="M475 55 L 540 510" />
                  </g>
                  <g
                    stroke={mapMode === 'satellite' ? '#484c50' : '#fafafa'}
                    strokeWidth="2.5"
                    fill="none"
                  >
                    <path d="M40 160 L 110 490" />
                    <path d="M210 130 L 285 490" />
                    <path d="M380 110 L 455 490" />
                    <path d="M0 320 L 628 265" />
                    <path d="M0 420 L 628 365" />
                  </g>
                </svg>

                <div className={styles.mapPinWrap}>
                  <svg
                    width="34"
                    height="44"
                    viewBox="0 0 34 44"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M17 0C7.611 0 0 7.611 0 17C0 29.75 17 44 17 44C17 44 34 29.75 34 17C34 7.611 26.389 0 17 0Z"
                      fill="#2C2C2C"
                    />
                    <circle cx="17" cy="17" r="6" fill="#FAFAFA" />
                  </svg>
                  <span className={styles.mapPinLabel}>SONEX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={faqSectionRef}
        className={styles.faqSection}
        aria-labelledby="contact-faq-title"
      >
        <div className={styles.faqInner}>
          <div className={styles.faqHeader}>
            <h2 id="contact-faq-title" className={`${styles.faqTitle} montserrat-h1`}>
              FAQ
            </h2>
            <p className={`${styles.faqSubtitle} pretendard-acent-body-kr`}>
              협업 프로세스부터 기업 제휴까지, 파트너십에 관한 주요 기준을 안내합니다.
            </p>
          </div>

          <div className={styles.faqBody}>
            <div className={styles.faqTabs} role="tablist" aria-label="FAQ Categories">
              {FAQ_CATEGORIES.map((category, index) => {
                const isActive = index === activeFaqCategoryIndex;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.faqTabBtn} roboto-gnb-button ${
                      isActive ? styles.faqTabBtnActive : ''
                    }`}
                    onClick={() => {
                      setActiveFaqCategoryIndex(index);
                      setOpenFaqIndex(-1);
                    }}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div className={styles.faqList} role="tabpanel" aria-label={activeFaqCategory.label}>
              {activeFaqCategory.items.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={`${activeFaqCategory.id}-${item.question}`}
                    className={styles.faqItem}
                  >
                    <button
                      type="button"
                      className={styles.faqQuestionBtn}
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span className={`${styles.faqQuestionText} pretendard-body-point`}>
                        {item.question}
                      </span>
                      <img
                        src={contactFaqDownIcon}
                        alt=""
                        className={`${styles.faqChevron} ${
                          isOpen ? styles.faqChevronOpen : ''
                        }`}
                        width={8}
                        height={5}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={`${styles.faqAnswerWrap} ${
                        isOpen ? styles.faqAnswerWrapOpen : ''
                      }`}
                    >
                      <div className={styles.faqAnswerInner}>
                        <p className={`${styles.faqAnswerText} pretendard-body-kr`}>
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactSONEX;
