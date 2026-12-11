import sec02Image1 from '../../../assets/images/esg-sec02-image1.jpg';
import sec02Image2 from '../../../assets/images/esg-sec02-image2.jpg';
import sec02Image3 from '../../../assets/images/esg-sec02-image3.jpg';
import sec02Image4 from '../../../assets/images/esg-sec02-image4.jpg';
import sec03Image1 from '../../../assets/images/esg-sec03-image1.jpg';
import sec03Image2 from '../../../assets/images/esg-sec03-image2.jpg';
import sec03Image3 from '../../../assets/images/esg-sec03-image3.jpg';
import leafIcon from '../../../assets/images/icon/leaf-icon.svg';
import scaleIcon from '../../../assets/images/icon/esg-scale-icon.svg';
import shieldIcon from '../../../assets/images/icon/shield-icon.svg';
import downloadIcon from '../../../assets/images/icon/download-icon.svg';
import policyPdf from '../../../assets/pdf/SONEX 지속 가능 경영 방침 (2026 ESG Report).pdf';
import environmentPdf from '../../../assets/pdf/SONEX 환경 관리 가이드라인.pdf';
import maintenancePdf from '../../../assets/pdf/SONEX 제품 유지보수 가이드.pdf';
import styles from './ESG.module.css';

const extraPdfs = import.meta.glob('../../../assets/pdf/*포장*.pdf', {
  eager: true,
  import: 'default',
});
const packagingPdf = Object.values(extraPdfs)[0] || '';

const POLICY_CARDS = [
  {
    id: 'environmental-policy',
    image: sec02Image2,
    icon: leafIcon,
    title: 'Environmental Policy',
    subtitle: '환경 관리 원칙',
    description: '제품과 자원에 미치는 영향을 지속적으로 고민합니다.',
  },
  {
    id: 'ethical-management',
    image: sec02Image3,
    icon: scaleIcon,
    title: 'Ethical Management',
    subtitle: '윤리적 경영',
    description: '공정하고 책임 있는 운영을 위한 기준을 세웁니다.',
  },
  {
    id: 'responsible-governance',
    image: sec02Image4,
    icon: shieldIcon,
    title: 'Responsible Governance',
    subtitle: '책임감 있는 운영',
    description: '투명한 의사결정과 고객 신뢰를 중요시 생각합니다.',
  },
];

const LIFECYCLE_ROWS = [
  {
    id: 'product-collection',
    image: sec03Image1,
    alt: 'SONEX Product Collection packaging',
    title: 'Product Collection',
    description:
      '수명이 다했거나 사용하지 않는 SONEX 제품을 수거하여 정밀한 진단과 엄격한 부품 재자원화 과정을 거칩니다. 불필요한 폐기물을 줄이고 가치 있는 자원으로 순환시키는 지속 가능한 내일을 위한 여정에 함께해 주세요.',
    reverse: false,
  },
  {
    id: 'product-care',
    image: sec03Image2,
    alt: 'SONEX Product Care maintenance',
    title: 'Product Care',
    description:
      '천연 가죽 이어쿠션과 아노다이징 메탈 프레임이 본연의 깊이와 촉감을 오래 유지할 수 있도록 전용 케어 가이드를 제공합니다. 정기적인 클리닝과 소모품 교체를 통해 시간의 흐름에도 변치 않는 최상의 착용감과 음향 컨디션을 경험해 보세요.',
    reverse: true,
  },
  {
    id: 'circulation-loop',
    image: sec03Image3,
    alt: 'SONEX Circulation Loop materials',
    title: 'Circulation Loop',
    description:
      '회수된 제품의 가죽, 패브릭, 알루미늄 등 핵심 소재를 세밀하게 분해하고 분류하여 새로운 자원으로 재가공합니다. 소재 본연의 질감과 내구성을 면밀히 연구해 차세대 제품 설계와 패키지, 액세서리에 다시 적용하며 끊임없는 자원 순환의 고리를 완성합니다.',
    reverse: false,
  },
];

const ESG_RESOURCES = [
  {
    id: 'sustainability-policy',
    title: 'SONEX 지속 가능 경영 방침',
    subtitle: '2026 ESG 리포트 및 핵심 목표',
    pdf: policyPdf,
    fileName: 'SONEX 지속 가능 경영 방침 (2026 ESG Report).pdf',
  },
  {
    id: 'environmental-guideline',
    title: '환경 관리 가이드 라인',
    subtitle: '친환경 소재 및 탄소 저감 기준',
    pdf: environmentPdf,
    fileName: 'SONEX 환경 관리 가이드라인.pdf',
  },
  {
    id: 'maintenance-guide',
    title: '제품 유지보수 가이드',
    subtitle: '물품 관리법 및 부품 교체 안내',
    pdf: maintenancePdf,
    fileName: 'SONEX 제품 유지보수 가이드.pdf',
  },
  {
    id: 'packaging-standard',
    title: '제품 포장 및 소재 관리 기준',
    subtitle: '패키징 및 폐기물 올바른 분리 배출',
    pdf: packagingPdf,
    fileName: 'SONEX 제품 포장 및 소재 관리 기준.pdf',
  },
];

function ESG() {
  return (
    <div className={styles.page}>
      <section className={styles.kvSection} aria-label="ESG Key Visual">
        <h1 className={`${styles.kvTitle} montserrat-hero-kv`}>Sound of Future</h1>
      </section>

      <section className={styles.governanceSection} aria-labelledby="esg-governance-title">
        <div className={styles.governanceInner}>
          <div className={styles.governanceTop}>
            <div className={styles.governanceText}>
              <h2 id="esg-governance-title" className={`${styles.governanceTitle} montserrat-h1`}>
                ESG Governance
                <br />
                &amp; Policies
              </h2>
              <p className={`${styles.governanceDesc} pretendard-body-kr`}>
                SONEX는 기업 활동 전반에 명확한 ESG 거버넌스 체계를 적용하여 지속 가능한 성장을 실천합니다. 탄소 저감 목표와 안전한 근무 환경 조성을 핵심 정책으로 삼고, 매년 투명한 성과 공개를 통해 사회적 책임을 다합니다.
              </p>
            </div>

            <div className={styles.governanceMedia}>
              <img
                src={sec02Image1}
                alt="SONEX ESG forest sustainability"
                className={styles.governanceImage}
                width={628}
                height={352}
              />
            </div>
          </div>

          <div className={styles.policyGrid}>
            {POLICY_CARDS.map((card) => (
              <article key={card.id} className={styles.policyCard}>
                <img
                  src={card.image}
                  alt=""
                  className={styles.policyBg}
                  width={411}
                  height={322}
                  aria-hidden="true"
                />
                <div className={styles.policyOverlay} aria-hidden="true" />
                <div className={styles.policyContent}>
                  <div className={styles.policyTop}>
                    <img
                      src={card.icon}
                      alt=""
                      className={styles.policyIcon}
                      width={32}
                      height={32}
                      aria-hidden="true"
                    />
                    <div className={styles.policyHeading}>
                      <h3 className={`${styles.policyTitle} roboto-spec-title`}>{card.title}</h3>
                      <p className={`${styles.policySub} pretendard-spec-dec`}>{card.subtitle}</p>
                    </div>
                  </div>
                  <p className={`${styles.policyDesc} pretendard-body-kr`}>{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.lifecycleSection} aria-labelledby="esg-lifecycle-title">
        <div className={styles.lifecycleInner}>
          <h2 id="esg-lifecycle-title" className={`${styles.lifecycleTitle} montserrat-h1`}>
            Circular Lifecycle
          </h2>

          <div className={styles.lifecycleRows}>
            {LIFECYCLE_ROWS.map((row) => (
              <div
                key={row.id}
                className={`${styles.lifecycleRow} ${
                  row.reverse ? styles.lifecycleRowReverse : ''
                }`}
              >
                <div className={styles.lifecycleMedia}>
                  <img
                    src={row.image}
                    alt={row.alt}
                    className={styles.lifecycleImage}
                    width={737}
                    height={411}
                  />
                </div>
                <div className={styles.lifecycleText}>
                  <h3 className={`${styles.lifecycleRowTitle} roboto-spec-title`}>
                    {row.title}
                  </h3>
                  <p className={`${styles.lifecycleRowDesc} pretendard-spec-dec`}>
                    {row.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.resourcesSection} aria-labelledby="esg-resources-title">
        <div className={styles.resourcesInner}>
          <div className={styles.resourcesHeader}>
            <h2 id="esg-resources-title" className={`${styles.resourcesTitle} montserrat-h1`}>
              ESG Resources
            </h2>
            <p className={`${styles.resourcesSubtitle} pretendard-acent-body-kr`}>
              SONEX의 지속 가능 경영 정책과 제품 관리 가이드를 확인해 보세요.
            </p>
          </div>

          <div className={styles.resourcesGrid}>
            {ESG_RESOURCES.map((item) =>
              item.pdf ? (
                <a
                  key={item.id}
                  href={item.pdf}
                  download={item.fileName}
                  className={styles.resourceCard}
                >
                  <div className={styles.resourceCardTop}>
                    <span className={`${styles.resourceTitle} pretendard-body-kr`}>
                      {item.title}
                    </span>
                    <img
                      src={downloadIcon}
                      alt=""
                      className={styles.resourceIcon}
                      width={20}
                      height={12}
                      aria-hidden="true"
                    />
                  </div>
                  <span className={`${styles.resourceSub} pretendard-spec-dec`}>
                    {item.subtitle}
                  </span>
                </a>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  className={styles.resourceCard}
                  onClick={() => window.alert('해당 PDF 파일이 준비 중입니다.')}
                >
                  <div className={styles.resourceCardTop}>
                    <span className={`${styles.resourceTitle} pretendard-body-kr`}>
                      {item.title}
                    </span>
                    <img
                      src={downloadIcon}
                      alt=""
                      className={styles.resourceIcon}
                      width={20}
                      height={12}
                      aria-hidden="true"
                    />
                  </div>
                  <span className={`${styles.resourceSub} pretendard-spec-dec`}>
                    {item.subtitle}
                  </span>
                </button>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ESG;
