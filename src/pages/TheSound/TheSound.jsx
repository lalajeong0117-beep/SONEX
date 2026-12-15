import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import sec02Driver from '../../../assets/images/thesound-sec02-driver.jpg';
import sec03Image1 from '../../../assets/images/thesound-sec03-image1.jpg';
import sec03Image2 from '../../../assets/images/thesound-sec03-image2.jpg';
import sec03Image3 from '../../../assets/images/thesound-sec03-image3.jpg';
import sec03Image4 from '../../../assets/images/thesound-sec03-image4.jpg';
import sec03Image5 from '../../../assets/images/thesound-sec03-image5.jpg';
import sec03Image6 from '../../../assets/images/thesound-sec03-image6.jpg';
import sec03Image7 from '../../../assets/images/thesound-sec03-image7.jpg';
import bannerImage1 from '../../../assets/images/thesound-banner-image1.jpg';
import bannerImage2 from '../../../assets/images/thesound-banner-image2.jpg';
import sec05Driver from '../../../assets/images/thesound-sec05-driver.png';
import sec07Image1 from '../../../assets/images/the sound-sec07-image1.jpg';
import sec07Image2 from '../../../assets/images/the sound-sec07-image2.jpg';
import sec07Image2Sub from '../../../assets/images/the sound-sec07-image2-1.jpg';
import sec07Image3 from '../../../assets/images/the sound-sec07-image3.jpg';
import sec08Headphone from '../../../assets/images/thesound-sec08-headphone.png';
import driverIcon from '../../../assets/images/icon/driver-icon.svg';
import batteryIcon from '../../../assets/images/icon/battery-icon.svg';
import frequencyIcon from '../../../assets/images/icon/frequency-icon.svg';
import chargeIcon from '../../../assets/images/icon/charge-icon.svg';
import bluetoothIcon from '../../../assets/images/icon/bluetooth-icon.svg';
import scaleIcon from '../../../assets/images/icon/scale-icon.svg';
import leftAnchorIcon from '../../../assets/images/icon/left- anchor.svg';
import rightAnchorIcon from '../../../assets/images/icon/right-anchor.svg';
import styles from './TheSound.module.css';

gsap.registerPlugin(ScrollTrigger);

const ANATOMY_SLIDES = [
  { src: sec03Image1, alt: 'SONEX acoustic anatomy 1', wide: true },
  { src: sec03Image2, alt: 'SONEX acoustic anatomy 2', wide: false },
  { src: sec03Image3, alt: 'SONEX acoustic anatomy 3', wide: false },
  { src: sec03Image4, alt: 'SONEX acoustic anatomy 4', wide: false },
  { src: sec03Image5, alt: 'SONEX acoustic anatomy 5', wide: false },
  { src: sec03Image6, alt: 'SONEX acoustic anatomy 6', wide: false },
  { src: sec03Image7, alt: 'SONEX acoustic anatomy 7', wide: true },
];

const SOUND_BANNERS = [
  {
    image: bannerImage1,
    alt: 'SONEX outdoor listening experience',
    titleLines: ['좋은 소리에는', '분명한 이유가 있습니다.'],
    subtitleLines: [
      'Every sound begins with intention.',
      'Engineered for clarity, balance, and depth.',
    ],
  },
  {
    image: bannerImage2,
    alt: 'SONEX deeper listening technology',
    titleLines: ['보이지 않는 기술이', '듣는 경험을 바꿉니다.'],
    subtitleLines: [
      'Unseen technology. A difference you can hear.',
      'Engineered for a deeper listening experience.',
    ],
  },
];

const FREQUENCY_TABS = [
  {
    id: 'resonance-core',
    label: 'Resonance Core',
    contentTitle: 'Resonance Core',
    image: sec05Driver,
    subtitle: '소리의 중심을 정밀하게 설계하다.',
    description:
      '드라이버의 움직임부터 내부 공기의 흐름까지, 균형 잡힌 사운드를 위한 정교한 음향 설계를 완성했습니다.',
  },
  {
    id: 'quiet-field',
    label: 'Quiet Field',
    contentTitle: 'Quiet Field',
    image: sec05Driver,
    subtitle: '소음은 줄이고, 몰입은 더 깊게',
    description:
      '주변 소음을 실시간으로 분석하고 정교하게 제어하여, 오직 듣고 싶은 소리에 집중할 수 있는 청취 환경을 제공합니다.',
  },
  {
    id: 'true-balance',
    label: 'True Balance',
    contentTitle: 'The Balance',
    image: sec05Driver,
    subtitle: '모든 주파수가 만드는 완벽한 균형',
    description:
      '저음의 깊이부터 고음의 선명함까지, 각 주파수를 세밀하게 조율하여 자연스럽고 균형 잡힌 사운드를 전달합니다.',
  },
];

const WAVE_PRESETS = [
  {
    amplitude: 34,
    frequency: 1.8,
    speed: 0.85,
    harmonicMix: 0.08,
    noiseCancelStrength: 0,
    extraLayerAlpha: 0,
    baseOpacity: 0.36,
  },
  {
    amplitude: 16,
    frequency: 9.5,
    speed: 1.8,
    harmonicMix: 0.28,
    noiseCancelStrength: 1,
    extraLayerAlpha: 0,
    baseOpacity: 0.32,
  },
  {
    amplitude: 22,
    frequency: 4.2,
    speed: 1.35,
    harmonicMix: 0.45,
    noiseCancelStrength: 0,
    extraLayerAlpha: 1,
    baseOpacity: 0.38,
  },
];

const TUNING_TABS = [
  {
    id: 'balanced',
    label: 'Balanced',
    ys: [140, 122, 124, 140, 124, 122, 140],
    dotX: 314,
    dotY: 140,
  },
  {
    id: 'deep',
    label: 'Deep',
    ys: [72, 78, 134, 140, 132, 134, 138],
    dotX: 52,
    dotY: 70,
  },
  {
    id: 'clear',
    label: 'Clear',
    ys: [144, 140, 128, 104, 76, 76, 130],
    dotX: 471,
    dotY: 71,
  },
];

const TUNING_XS = [0, 104.6, 209.3, 314, 418.6, 523.3, 628];

const SPECIFICATION_ITEMS = [
  {
    id: 'driver',
    icon: driverIcon,
    title: 'Driver',
    subtitle: '40mm 커스텀 다이내믹 드라이버',
    iconGap: 39,
  },
  {
    id: 'battery',
    icon: batteryIcon,
    title: 'Battery Life',
    subtitle: '최대 50시간 연속 재생 배터리',
    iconGap: 49,
  },
  {
    id: 'frequency',
    icon: frequencyIcon,
    title: 'Frequency Response',
    subtitle: '4Hz – 40kHz 초광대역 주파수 응답',
    iconGap: 39,
  },
  {
    id: 'charging',
    icon: chargeIcon,
    title: 'Charging Port',
    subtitle: 'USB-C 고속 충전 및 10분 급속 충전',
    iconGap: 39,
  },
  {
    id: 'bluetooth',
    icon: bluetoothIcon,
    title: 'Bluetooth',
    subtitle: '블루투스 5.4 및 무손실 코덱 지원',
    iconGap: 39,
  },
  {
    id: 'weight',
    icon: scaleIcon,
    title: 'Weight',
    subtitle: '장시간 착용이 편한 245g 초경량 무게',
    iconGap: 39,
  },
];

function buildTuningCurvePath(ys) {
  const pts = TUNING_XS.map((x, i) => ({ x, y: ys[i] }));
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[i === 0 ? i : i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function getPointOnPathAtX(pathEl, targetX) {
  const totalLen = pathEl.getTotalLength();
  let low = 0;
  let high = totalLen;
  let pt = pathEl.getPointAtLength(0);

  for (let i = 0; i < 18; i += 1) {
    const mid = (low + high) * 0.5;
    pt = pathEl.getPointAtLength(mid);
    if (pt.x < targetX) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return pt;
}

function TheSound() {
  const pageRef = useRef(null);
  const kvTitleRef = useRef(null);
  const engineeringSectionRef = useRef(null);
  const engineeringTextRef = useRef(null);
  const engineeringMediaRef = useRef(null);
  const anatomyHeaderRef = useRef(null);
  const anatomyViewportRef = useRef(null);
  const anatomyFooterRef = useRef(null);
  const anatomyControlsRef = useRef(null);
  const bannerSectionRef = useRef(null);
  const signalHeaderRef = useRef(null);
  const signalRowRefs = useRef([]);
  const specSectionRef = useRef(null);
  const specContentRef = useRef(null);
  const specMediaRef = useRef(null);
  const waveCanvasRef = useRef(null);
  const waveParamsRef = useRef({ ...WAVE_PRESETS[0] });
  const tuningPathRef = useRef(null);
  const tuningDotRef = useRef(null);
  const tuningStateRef = useRef({
    y0: TUNING_TABS[0].ys[0],
    y1: TUNING_TABS[0].ys[1],
    y2: TUNING_TABS[0].ys[2],
    y3: TUNING_TABS[0].ys[3],
    y4: TUNING_TABS[0].ys[4],
    y5: TUNING_TABS[0].ys[5],
    y6: TUNING_TABS[0].ys[6],
    dotX: TUNING_TABS[0].dotX,
    dotY: TUNING_TABS[0].dotY,
  });
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [trackOffset, setTrackOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);
  const [activeFreqTabIndex, setActiveFreqTabIndex] = useState(0);
  const [activeTuningTabIndex, setActiveTuningTabIndex] = useState(0);
  const slideRefs = useRef([]);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startOffset: 0,
    currentOffset: 0,
  });
  const activeFreqTab = FREQUENCY_TABS[activeFreqTabIndex];
  const activeTuningTab = TUNING_TABS[activeTuningTabIndex];

  useEffect(() => {
    const kvTitleEl = kvTitleRef.current;
    const engineeringEl = engineeringSectionRef.current;
    const engineeringTextEl = engineeringTextRef.current;
    const engineeringMediaEl = engineeringMediaRef.current;
    const anatomyHeaderEl = anatomyHeaderRef.current;
    const anatomyFooterEl = anatomyFooterRef.current;
    const bannerEl = bannerSectionRef.current;

    let currentIndex = 0;

    const ctx = gsap.context(() => {
      if (kvTitleEl) {
        gsap.fromTo(
          kvTitleEl,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }
        );
      }

      if (engineeringEl && engineeringTextEl && engineeringMediaEl) {
        const engTl = gsap.timeline({
          scrollTrigger: {
            trigger: engineeringEl,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });

        engTl
          .fromTo(
            engineeringTextEl.children,
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.85, stagger: 0.14, ease: 'power3.out' }
          )
          .fromTo(
            engineeringMediaEl,
            { opacity: 0, x: 28, scale: 1.04 },
            { opacity: 1, x: 0, scale: 1, duration: 0.95, ease: 'power3.out' },
            '-=0.6'
          );
      }

      if (anatomyHeaderEl) {
        gsap.fromTo(
          anatomyHeaderEl.children,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: anatomyHeaderEl,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (anatomyFooterEl) {
        gsap.fromTo(
          anatomyFooterEl,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: anatomyFooterEl,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (bannerEl) {
        ScrollTrigger.create({
          trigger: bannerEl,
          start: 'top top',
          end: '+=1000',
          pin: true,
          anticipatePin: 1,
          scrub: true,
          onUpdate: (self) => {
            const nextIndex = self.progress >= 0.5 ? 1 : 0;
            if (nextIndex !== currentIndex) {
              currentIndex = nextIndex;
              setActiveBannerIndex(nextIndex);
            }
          },
        });
      }

      if (signalHeaderRef.current) {
        gsap.fromTo(
          signalHeaderRef.current.children,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: signalHeaderRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      signalRowRefs.current.forEach((rowEl) => {
        if (!rowEl) return;
        gsap.fromTo(
          rowEl,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rowEl,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      if (specSectionRef.current && specContentRef.current && specMediaRef.current) {
        const specTl = gsap.timeline({
          scrollTrigger: {
            trigger: specSectionRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });

        specTl
          .fromTo(
            specContentRef.current,
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }
          )
          .fromTo(
            specMediaRef.current,
            { opacity: 0, y: 36 },
            { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out' },
            '-=0.55'
          );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const preset = WAVE_PRESETS[activeFreqTabIndex] || WAVE_PRESETS[0];
    gsap.to(waveParamsRef.current, {
      ...preset,
      duration: 0.85,
      ease: 'power2.out',
    });
  }, [activeFreqTabIndex]);

  useEffect(() => {
    const canvas = waveCanvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let phase = 0;
    let lastTime = performance.now();

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const TOTAL_LAYERS = 7;
    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const params = waveParamsRef.current;
      phase += dt * params.speed;

      ctx.clearRect(0, 0, width, height);

      if (width > 0 && height > 0) {
        const centerY = height / 2;
        const step = 4;

        for (let layer = 0; layer < TOTAL_LAYERS; layer += 1) {
          const isExtraLayer = layer >= 5;
          const layerWeight = isExtraLayer ? params.extraLayerAlpha : 1;
          if (layerWeight <= 0.01) continue;

          const normLayer = (layer - 3) / 3;
          const layerAlpha =
            Math.max(0.15, Math.min(0.42, params.baseOpacity - Math.abs(normLayer) * 0.14)) *
            layerWeight;

          const gradient = ctx.createLinearGradient(0, 0, width, 0);
          gradient.addColorStop(0, 'rgba(250, 250, 250, 0)');
          gradient.addColorStop(0.18, `rgba(250, 250, 250, ${layerAlpha})`);
          gradient.addColorStop(0.5, `rgba(250, 250, 250, ${layerAlpha})`);
          gradient.addColorStop(0.82, `rgba(250, 250, 250, ${layerAlpha})`);
          gradient.addColorStop(1, 'rgba(250, 250, 250, 0)');

          ctx.strokeStyle = gradient;
          ctx.lineWidth = layer === 3 ? 1.25 : 1.05;
          ctx.beginPath();

          const layerFreq = params.frequency * (1 + normLayer * 0.12);
          const layerAmp = params.amplitude * (1 - Math.abs(normLayer) * 0.22);
          const layerPhase = phase * (1 + normLayer * 0.15) + layer * 0.55;

          for (let x = 0; x <= width; x += step) {
            const normX = x / width;
            const gaussian = Math.exp(-Math.pow((normX - 0.5) / 0.21, 2));
            const attenuation = 1 - params.noiseCancelStrength * gaussian;

            const primaryWave = Math.sin(normX * Math.PI * 2 * layerFreq + layerPhase);
            const harmonicWave =
              Math.sin(normX * Math.PI * 4 * layerFreq - layerPhase * 1.4) * params.harmonicMix;

            const y = centerY + (primaryWave + harmonicWave) * layerAmp * attenuation;

            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }

          ctx.stroke();
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.cancelAnimationFrame(animationFrameId);
      gsap.killTweensOf(waveParamsRef.current);
    };
  }, []);

  useEffect(() => {
    const preset = TUNING_TABS[activeTuningTabIndex];
    if (!preset) return undefined;

    const state = tuningStateRef.current;
    const tween = gsap.to(state, {
      y0: preset.ys[0],
      y1: preset.ys[1],
      y2: preset.ys[2],
      y3: preset.ys[3],
      y4: preset.ys[4],
      y5: preset.ys[5],
      y6: preset.ys[6],
      dotX: preset.dotX,
      duration: 0.75,
      ease: 'power2.out',
      onUpdate: () => {
        if (tuningPathRef.current) {
          tuningPathRef.current.setAttribute(
            'd',
            buildTuningCurvePath([
              state.y0,
              state.y1,
              state.y2,
              state.y3,
              state.y4,
              state.y5,
              state.y6,
            ])
          );

          if (tuningDotRef.current) {
            const pt = getPointOnPathAtX(tuningPathRef.current, state.dotX);
            state.dotY = pt.y;
            tuningDotRef.current.setAttribute('cx', pt.x.toFixed(1));
            tuningDotRef.current.setAttribute('cy', pt.y.toFixed(1));
          }
        }
      },
    });

    return () => {
      tween.kill();
    };
  }, [activeTuningTabIndex]);

  const getAnatomyMinOffset = () => {
    const firstEl = slideRefs.current[0];
    const lastEl = slideRefs.current[ANATOMY_SLIDES.length - 1];
    const viewportEl = anatomyViewportRef.current;
    const controlsEl = anatomyControlsRef.current;
    if (!firstEl || !lastEl) return 0;

    const totalTrackWidth = lastEl.offsetLeft - firstEl.offsetLeft + lastEl.offsetWidth;
    if (viewportEl && controlsEl) {
      const viewportRect = viewportEl.getBoundingClientRect();
      const paddingLeft = parseFloat(window.getComputedStyle(viewportEl).paddingLeft) || 0;
      const controlsRect = controlsEl.getBoundingClientRect();
      const visibleWidth = controlsRect.right - (viewportRect.left + paddingLeft);
      if (visibleWidth > 0) {
        return Math.min(0, visibleWidth - totalTrackWidth);
      }
    }

    return -(lastEl.offsetLeft - firstEl.offsetLeft);
  };

  const goToSlide = (nextIndex) => {
    const clamped = Math.max(0, Math.min(ANATOMY_SLIDES.length - 1, nextIndex));
    setActiveSlideIndex(clamped);

    const firstEl = slideRefs.current[0];
    const targetEl = slideRefs.current[clamped];
    if (firstEl && targetEl) {
      const minOffset = getAnatomyMinOffset();
      const rawOffset = -(targetEl.offsetLeft - firstEl.offsetLeft);
      setTrackOffset(Math.max(minOffset, rawOffset));
    }
  };

  const handleSliderPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const baseOffset = trackOffset;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startOffset: baseOffset,
      currentOffset: baseOffset,
    };

    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleSliderPointerMove = (e) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const minOffset = getAnatomyMinOffset();

    let nextOffset = drag.startOffset + (e.clientX - drag.startX);
    if (nextOffset > 0) {
      nextOffset *= 0.3;
    } else if (nextOffset < minOffset) {
      nextOffset = minOffset + (nextOffset - minOffset) * 0.3;
    }

    drag.currentOffset = nextOffset;
    setTrackOffset(nextOffset);
  };

  const handleSliderPointerEnd = (e) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    drag.active = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const firstEl = slideRefs.current[0];
    if (!firstEl) {
      goToSlide(activeSlideIndex);
      return;
    }

    const minOffset = getAnatomyMinOffset();
    const deltaX = e.clientX - drag.startX;
    let nearestIndex = activeSlideIndex;
    let minDistance = Infinity;

    slideRefs.current.forEach((slideEl, idx) => {
      if (!slideEl) return;
      const slideOffset = Math.max(minOffset, -(slideEl.offsetLeft - firstEl.offsetLeft));
      const dist = Math.abs(drag.currentOffset - slideOffset);
      if (dist < minDistance) {
        minDistance = dist;
        nearestIndex = idx;
      }
    });

    if (nearestIndex === activeSlideIndex && Math.abs(deltaX) > 50) {
      nearestIndex = deltaX < 0 ? activeSlideIndex + 1 : activeSlideIndex - 1;
    }

    goToSlide(nearestIndex);
  };

  return (
    <div ref={pageRef} className={styles.page}>
      <section className={styles.kvSection} aria-label="The Sound Visual">
        <h1 ref={kvTitleRef} className={`${styles.kvTitle} montserrat-hero-kv`}>
          THE SOUND
        </h1>
      </section>

      <section
        ref={engineeringSectionRef}
        className={styles.engineeringSection}
        aria-labelledby="sound-engineering-title"
      >
        <div className={styles.engineeringInner}>
          <div ref={engineeringTextRef} className={styles.engineeringText}>
            <h2 id="sound-engineering-title" className={`${styles.engineeringTitle} montserrat-h1`}>
              Engineering
              <br />
              the Sound
            </h2>
            <p className={`${styles.engineeringDesc} pretendard-acent-body-kr`}>
              SONEX는 소리의 작은 차이까지 섬세하게 전달하기 위해 드라이버 구조와 음향 균형을 정교하게 설계합니다.
            </p>
          </div>

          <div ref={engineeringMediaRef} className={styles.engineeringMedia}>
            <img
              src={sec02Driver}
              alt="SONEX precision acoustic driver"
              className={styles.engineeringImage}
              width={628}
              height={420}
            />
          </div>
        </div>
      </section>

      <section className={styles.anatomySection} aria-labelledby="sound-anatomy-title">
        <div ref={anatomyHeaderRef} className={styles.anatomyHeader}>
          <h2 id="sound-anatomy-title" className={`${styles.anatomyTitle} montserrat-h1`}>
            Anatomy of the Sound
          </h2>
          <p className={`${styles.anatomySubtitle} pretendard-acent-body-kr`}>
            소리를 완성하는 정밀한 기술.
            <br />
            각 부품의 유기적인 연결로 SONEX만의 사운드를 구현합니다.
          </p>
        </div>

        <div
          ref={anatomyViewportRef}
          className={`${styles.anatomySliderViewport} ${
            isDragging ? styles.anatomySliderViewportDragging : ''
          }`}
          onPointerDown={handleSliderPointerDown}
          onPointerMove={handleSliderPointerMove}
          onPointerUp={handleSliderPointerEnd}
          onPointerCancel={handleSliderPointerEnd}
        >
          <div
            className={`${styles.anatomyTrack} ${
              isDragging ? styles.anatomyTrackDragging : ''
            }`}
            style={{ transform: `translate3d(${trackOffset}px, 0, 0)` }}
          >
            {ANATOMY_SLIDES.map((slide, index) => (
              <div
                key={slide.alt}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                className={`${styles.anatomySlide} ${
                  slide.wide ? styles.anatomySlideWide : styles.anatomySlideRegular
                }`}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className={styles.anatomyImage}
                  width={slide.wide ? 845 : 411}
                  height={573}
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        <div ref={anatomyFooterRef} className={styles.anatomyFooter}>
          <p className={`${styles.anatomyDesc} pretendard-body-kr`}>
            SONEX의 조형은 완벽한 착용감을 선사하는 동시에 최적의 어쿠스틱 공명 공간을 설계해 주어, 사운드 하나하나의 디테일에 온전히 몰입할 수 있게 해줍니다.
          </p>

          <div ref={anatomyControlsRef} className={styles.anatomyControls}>
            <button
              type="button"
              className={styles.anchorButton}
              aria-label="Previous slide"
              disabled={activeSlideIndex === 0}
              onClick={() => goToSlide(activeSlideIndex - 1)}
            >
              <img
                src={leftAnchorIcon}
                alt=""
                aria-hidden="true"
                className={styles.anchorIcon}
              />
            </button>
            <button
              type="button"
              className={styles.anchorButton}
              aria-label="Next slide"
              disabled={activeSlideIndex === ANATOMY_SLIDES.length - 1}
              onClick={() => goToSlide(activeSlideIndex + 1)}
            >
              <img
                src={rightAnchorIcon}
                alt=""
                aria-hidden="true"
                className={styles.anchorIcon}
              />
            </button>
          </div>
        </div>
      </section>

      <section
        ref={bannerSectionRef}
        className={styles.bannerSection}
        aria-label="SONEX Sound Philosophy"
      >
        {SOUND_BANNERS.map((banner, index) => {
          const isActive = index === activeBannerIndex;
          return (
            <div
              key={banner.alt}
              className={`${styles.bannerSlide} ${
                isActive ? styles.bannerSlideActive : styles.bannerSlideHidden
              }`}
              aria-hidden={!isActive}
            >
              <img
                src={banner.image}
                alt={banner.alt}
                className={styles.bannerImage}
                width={1920}
                height={978}
              />
              <div className={styles.bannerOverlay} aria-hidden="true" />
              <div className={styles.bannerInner}>
                <div className={styles.bannerText}>
                  <h2 className={`${styles.bannerTitle} montserrat-h1`}>
                    {banner.titleLines[0]}
                    <br />
                    {banner.titleLines[1]}
                  </h2>
                  <p className={`${styles.bannerSubtitle} roboto-acent-body-en`}>
                    {banner.subtitleLines[0]}
                    <br />
                    {banner.subtitleLines[1]}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className={styles.freqSection} aria-labelledby="sound-freq-title">
        <div className={styles.freqHeader}>
          <h2 id="sound-freq-title" className={`${styles.freqTitle} montserrat-h1`}>
            Precision in Every Frequency
          </h2>
          <p className={`${styles.freqSubtitle} pretendard-acent-body-kr`}>
            모든 주파수에 담긴 정밀함
          </p>
        </div>

        <div className={styles.freqTabs} role="tablist" aria-label="Sound Technology Tabs">
          {FREQUENCY_TABS.map((tab, index) => {
            const isActive = index === activeFreqTabIndex;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.freqTabBtn} roboto-spec-title ${
                  isActive ? styles.freqTabBtnActive : ''
                }`}
                onClick={() => setActiveFreqTabIndex(index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className={styles.freqBox}>
          <canvas
            ref={waveCanvasRef}
            className={styles.freqWaveCanvas}
            aria-hidden="true"
          />
          <div className={styles.freqBoxInner}>
            <div className={styles.freqMedia}>
              <img
                src={activeFreqTab.image}
                alt={activeFreqTab.label}
                className={styles.freqImage}
                width={284}
                height={290}
              />
            </div>

            <div key={activeFreqTab.id} className={styles.freqContentText}>
              <div className={styles.freqContentHeading}>
                <h3 className={`${styles.freqContentTitle} roboto-section-label`}>
                  {activeFreqTab.contentTitle}
                </h3>
                <p className={`${styles.freqContentSub} pretendard-spec-dec`}>
                  {activeFreqTab.subtitle}
                </p>
              </div>
              <p className={`${styles.freqContentDesc} pretendard-body-kr`}>
                {activeFreqTab.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.tuningSection} aria-labelledby="sound-tuning-title">
        <div className={styles.tuningInner}>
          <div className={styles.tuningLeft}>
            <div className={styles.tuningTextGroup}>
              <div className={styles.tuningHeader}>
                <h2 id="sound-tuning-title" className={`${styles.tuningTitle} montserrat-h1`}>
                  The Art of Tuning
                </h2>
                <p className={`${styles.tuningSubtitle} pretendard-acent-body-kr`}>
                  소리의 균형을 완성하는 기술
                </p>
              </div>
              <p className={`${styles.tuningDesc} pretendard-body-kr`}>
                저음의 깊이부터 고음의 섬세함까지. 각각의 주파수가 조화를 이룰 수 있도록
                <br />
                사운드를 세밀하게 조율합니다. 음악의 풍부한 울림과 보컬의 선명함,
                <br />
                작은 악기의 디테일까지 놓치지 않도록 소리의 균형을 고민합니다.
              </p>
            </div>

            <div className={styles.tuningTabs} role="tablist" aria-label="Sound Tuning Modes">
              {TUNING_TABS.map((tab, index) => {
                const isActive = index === activeTuningTabIndex;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.tuningTabBtn} pretendard-body-kr ${
                      isActive ? styles.tuningTabBtnActive : ''
                    }`}
                    onClick={() => setActiveTuningTabIndex(index)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.tuningRight}>
            <div className={styles.tuningChartBox}>
              <svg
                className={styles.tuningChartSvg}
                viewBox="0 0 628 280"
                preserveAspectRatio="none"
                aria-label={`${activeTuningTab.label} frequency response curve`}
              >
                <g className={styles.tuningChartGrid}>
                  <line x1="104.6" y1="0" x2="104.6" y2="280" />
                  <line x1="209.3" y1="0" x2="209.3" y2="280" />
                  <line x1="314" y1="0" x2="314" y2="280" />
                  <line x1="418.6" y1="0" x2="418.6" y2="280" />
                  <line x1="523.3" y1="0" x2="523.3" y2="280" />
                  <line x1="0" y1="70" x2="628" y2="70" />
                  <line x1="0" y1="140" x2="628" y2="140" />
                  <line x1="0" y1="210" x2="628" y2="210" />
                </g>
                <path
                  ref={tuningPathRef}
                  d={buildTuningCurvePath(TUNING_TABS[0].ys)}
                  className={styles.tuningCurvePath}
                />
                <circle
                  ref={tuningDotRef}
                  cx={TUNING_TABS[0].dotX}
                  cy={TUNING_TABS[0].dotY}
                  r="4.5"
                  className={styles.tuningCurveDot}
                />
              </svg>
            </div>
            <div className={`${styles.tuningChartAxis} pretendard-body-kr`} aria-hidden="true">
              <span>LOW</span>
              <span>MID</span>
              <span>HIGH</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.signalSection} aria-labelledby="sound-signal-title">
        <div className={styles.signalInner}>
          <div ref={signalHeaderRef} className={styles.signalHeader}>
            <h2 id="sound-signal-title" className={`${styles.signalTitle} montserrat-h1`}>
              Pure Signal Architecture
            </h2>
            <p className={`${styles.signalSubtitle} pretendard-acent-body-kr`}>
              원음의 손실 없는 순수한 전달
            </p>
          </div>

          <div className={styles.signalRows}>
            <div
              ref={(el) => {
                signalRowRefs.current[0] = el;
              }}
              className={`${styles.signalRow} ${styles.signalRowFirst}`}
            >
              <div className={styles.signalMediaSingleTall}>
                <img
                  src={sec07Image1}
                  alt="40 mm custom bio-cellulose driver"
                  className={styles.signalImage}
                  width={628}
                  height={889}
                />
              </div>

              <div className={styles.signalText}>
                <div className={styles.signalTextHeader}>
                  <p className={styles.signalMetric}>
                    <span className={styles.signalMetricStrong}>40</span>{' '}
                    <span className={styles.signalMetricUnit}>mm</span>
                  </p>
                  <p className={`${styles.signalTextSub} pretendard-acent-body-kr`}>
                    커스텀 바이오 셀룰로오스 드라이버
                  </p>
                </div>
                <p className={`${styles.signalTextDesc} pretendard-body-kr`}>
                  초경량 바이오 셀룰로오스 진동판은 불필요한 잔향을 억제하고 미세한 소리의 입자까지 정교하게 포착합니다. 저음역대의 깊이 있는 울림부터 고음역대의 투명한 선명함까지 왜곡 없이 균형 잡힌 사운드를 구현합니다. 원음이 지닌 본연의 질감과 공간감을 손실 없이 그대로 전달합니다.
                </p>
              </div>
            </div>

            <div
              ref={(el) => {
                signalRowRefs.current[1] = el;
              }}
              className={`${styles.signalRow} ${styles.signalRowSecond}`}
            >
              <div className={styles.signalText}>
                <div className={styles.signalTextHeader}>
                  <p className={styles.signalMetric}>
                    <span className={styles.signalMetricStrong}>24-bit</span>{' '}
                    <span className={styles.signalMetricUnit}>/ 96kHz</span>
                  </p>
                  <p className={`${styles.signalTextSub} pretendard-acent-body-kr`}>
                    초고해상도 무손실 오디오 전송
                  </p>
                </div>
                <p className={`${styles.signalTextDesc} pretendard-body-kr`}>
                  고대역폭 무선 전송 프로토콜을 통해 스튜디오 마스터링 수준의 고해상도 음원을 압축 손실 없이 온전히 전달합니다. 일반 스트리밍에서는 놓치기 쉬운 섬세한 배음과 깊은 공간의 여운까지 정밀하게 복원합니다. 언제 어디서나 아티스트가 녹음실에서 마주한 순수한 원음의 감동을 경험할 수 있습니다.
                </p>
              </div>

              <div className={styles.signalMediaPair}>
                <div className={styles.signalMediaPairItem}>
                  <img
                    src={sec07Image2}
                    alt="SONEX lossless audio detail"
                    className={styles.signalImage}
                    width={302}
                    height={584}
                  />
                </div>
                <div className={styles.signalMediaPairItem}>
                  <img
                    src={sec07Image2Sub}
                    alt="SONEX studio listening experience"
                    className={styles.signalImage}
                    width={302}
                    height={584}
                  />
                </div>
              </div>
            </div>

            <div
              ref={(el) => {
                signalRowRefs.current[2] = el;
              }}
              className={`${styles.signalRow} ${styles.signalRowThird}`}
            >
              <div className={styles.signalMediaSingleWide}>
                <img
                  src={sec07Image3}
                  alt="SONEX ultra-low harmonic distortion design"
                  className={styles.signalImage}
                  width={628}
                  height={419}
                />
              </div>

              <div className={styles.signalText}>
                <div className={styles.signalTextHeader}>
                  <p className={styles.signalMetric}>
                    <span className={styles.signalMetricUnit}>&lt;</span>{' '}
                    <span className={styles.signalMetricStrong}>0.05</span>{' '}
                    <span className={styles.signalMetricUnit}>%</span>
                  </p>
                  <p className={`${styles.signalTextSub} pretendard-acent-body-kr`}>
                    전 음역대 초저왜곡 하모닉 설계
                  </p>
                </div>
                <p className={`${styles.signalTextDesc} pretendard-body-kr`}>
                  전 주파수 대역에 걸쳐 총고조파 왜곡률을 0.05% 미만으로 정밀하게 제어하여 신호의 변형을 극소화합니다. 볼륨을 높여도 소리가 뭉개지거나 거칠어지지 않고, 모든 음역대가 맑고 단단한 윤곽을 유지합니다. 불필요한 착색을 덜어낸 순수한 음향 밸런스로 원음 본연의 투명함을 선사합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={specSectionRef}
        className={styles.specSection}
        aria-labelledby="sound-spec-title"
      >
        <div className={styles.specInner}>
          <div ref={specContentRef} className={styles.specContent}>
            <h2 id="sound-spec-title" className={`${styles.specTitle} montserrat-h1`}>
              Our Specifications
            </h2>

            <div className={styles.specGrid}>
              {SPECIFICATION_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className={styles.specItem}
                  style={{ '--spec-icon-gap': `${item.iconGap}px` }}
                >
                  <div className={styles.specIconBox} aria-hidden="true">
                    <img
                      src={item.icon}
                      alt=""
                      className={styles.specIcon}
                      width={36}
                      height={36}
                    />
                  </div>
                  <div className={styles.specItemText}>
                    <h3 className={`${styles.specItemTitle} roboto-spec-title`}>
                      {item.title}
                    </h3>
                    <p className={`${styles.specItemSub} pretendard-body-kr`}>
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div ref={specMediaRef} className={styles.specMedia}>
            <img
              src={sec08Headphone}
              alt="SONEX headphone specifications"
              className={styles.specImage}
              width={411}
              height={665}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default TheSound;
