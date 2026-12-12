"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";

const CLONE_OFFSET = 2;
const NUM_REAL = 3;
const AUTOPLAY_INTERVAL = 5000;

interface SlideSpec {
  key: string;
  realIndex: number;
  isClone: boolean;
}

// Infinite loop slide sequence matching handover/dist/index.html:
// [B_clone, C_clone, A(TLP), B(Breed), C(TBR), A_clone, B_clone]
const CAROUSEL_SLIDES: SlideSpec[] = [
  { key: "clone-before-1", realIndex: 1, isClone: true },
  { key: "clone-before-2", realIndex: 2, isClone: true },
  { key: "slide-0", realIndex: 0, isClone: false },
  { key: "slide-1", realIndex: 1, isClone: false },
  { key: "slide-2", realIndex: 2, isClone: false },
  { key: "clone-after-0", realIndex: 0, isClone: true },
  { key: "clone-after-1", realIndex: 1, isClone: true },
];

export default function HomeCaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [currentIndex, setCurrentIndex] = useState(3);
  const [animateTransition, setAnimateTransition] = useState(false);
  const [translateX, setTranslateX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const currentIndexRef = useRef(3);
  const isReducedMotionRef = useRef(false);
  const isSectionVisibleRef = useRef(true);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const autoplayTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const draggingRef = useRef(false);

  const getRealIndex = (idx: number) =>
    (((idx - CLONE_OFFSET) % NUM_REAL) + NUM_REAL) % NUM_REAL;

  const computeAndSetPosition = useCallback((idx: number, animate: boolean) => {
    const viewport = viewportRef.current;
    const targetSlide = slideRefs.current[idx];
    if (!viewport || !targetSlide) return;

    const viewportWidth = viewport.clientWidth;
    const slideOffset = targetSlide.offsetLeft;
    const slideWidth = targetSlide.offsetWidth;
    const nextX = Math.round(viewportWidth / 2 - (slideOffset + slideWidth / 2));

    setAnimateTransition(animate && !isReducedMotionRef.current);
    setTranslateX(nextX);
  }, []);

  const goToSlide = useCallback(
    (targetIdx: number, animate = true) => {
      currentIndexRef.current = targetIdx;
      setCurrentIndex(targetIdx);
      computeAndSetPosition(targetIdx, animate);
    },
    [computeAndSetPosition]
  );

  const stopAutoplay = useCallback(() => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
      autoplayTimerRef.current = null;
    }
  }, []);

  const startAutoplay = useCallback(() => {
    stopAutoplay();
    if (
      isReducedMotionRef.current ||
      !isSectionVisibleRef.current ||
      isHoveredRef.current ||
      isFocusedRef.current
    ) {
      return;
    }
    autoplayTimerRef.current = setInterval(() => {
      goToSlide(currentIndexRef.current + 1, true);
    }, AUTOPLAY_INTERVAL);
  }, [goToSlide, stopAutoplay]);

  const scheduleAutoplayResume = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    stopAutoplay();
    if (
      isReducedMotionRef.current ||
      !isSectionVisibleRef.current ||
      isHoveredRef.current ||
      isFocusedRef.current
    ) {
      return;
    }
    startAutoplay();
  }, [startAutoplay, stopAutoplay]);

  // Initialize start slide, reduced motion, visibility & resize listeners
  useEffect(() => {
    const initialIdx = window.innerWidth >= 1024 ? 3 : 2;
    currentIndexRef.current = initialIdx;
    setCurrentIndex(initialIdx);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    isReducedMotionRef.current = motionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      isReducedMotionRef.current = e.matches;
      if (e.matches) {
        stopAutoplay();
      } else {
        scheduleAutoplayResume();
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    // Align initial position after layout
    const rafId = requestAnimationFrame(() => {
      computeAndSetPosition(initialIdx, false);
    });

    const handleVisibility = () => {
      if (document.hidden) {
        stopAutoplay();
      } else {
        scheduleAutoplayResume();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && sectionRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isSectionVisibleRef.current = entry.isIntersecting;
            if (entry.isIntersecting) {
              startAutoplay();
            } else {
              stopAutoplay();
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(sectionRef.current);
    } else {
      startAutoplay();
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        computeAndSetPosition(currentIndexRef.current, false);
      }, 60);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      stopAutoplay();
      motionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      if (observer) observer.disconnect();
    };
  }, [computeAndSetPosition, scheduleAutoplayResume, startAutoplay, stopAutoplay]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current) return;
    const idx = currentIndexRef.current;
    let wrappedIdx: number | null = null;
    if (idx === 5) wrappedIdx = 2;
    else if (idx === 6) wrappedIdx = 3;
    else if (idx === 1) wrappedIdx = 4;
    else if (idx === 0) wrappedIdx = 3;

    if (wrappedIdx !== null) {
      currentIndexRef.current = wrappedIdx;
      setCurrentIndex(wrappedIdx);
      computeAndSetPosition(wrappedIdx, false);
    }
  };

  const startDrag = (clientX: number, clientY: number) => {
    dragStartXRef.current = clientX;
    dragStartYRef.current = clientY;
    draggingRef.current = true;
    setIsDragging(true);
    stopAutoplay();
  };

  const endDrag = (clientX: number, clientY: number) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    const diffX = clientX - dragStartXRef.current;
    const diffY = clientY - dragStartYRef.current;
    if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX < 0) {
        goToSlide(currentIndexRef.current + 1, true);
      } else {
        goToSlide(currentIndexRef.current - 1, true);
      }
    }
    scheduleAutoplayResume();
  };

  const realActive = getRealIndex(currentIndex);

  const renderSlideContent = (realIdx: number, isClone: boolean) => {
    const tabIdx = isClone ? -1 : undefined;

    if (realIdx === 0) {
      return (
        <div className="floating-item item-left">
          <Link
            href="/portfolio/the-last-page"
            className="floating-canvas canvas-tlp"
            aria-label="View The Last Page case study"
            tabIndex={tabIdx}
            draggable={false}
          >
            <div className="canvas-chrome">
              <div className="chrome-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="chrome-url">thelastpage.club</div>
              <div className="chrome-action" aria-hidden="true">↗</div>
            </div>

            <div className="canvas-viewport viewport-tlp">
              <div className="tlp-web-header">
                <div className="tlp-brand-lockup">
                  <span className="tlp-brand-logo-text">The Last Page</span>
                </div>
                <nav className="tlp-nav-links" aria-hidden="true">
                  <span>Books</span>
                  <span>Journal</span>
                  <span>Community</span>
                </nav>
              </div>

              <div className="tlp-hero-copy">
                <span className="tlp-kicker">CURATED LITERARY COMMUNITY</span>
                <h3 className="tlp-headline">
                  Stories, Ideas &amp; Voices that <em>Linger.</em>
                </h3>
                <p className="tlp-tagline">
                  Where the book ends, the conversation begins.
                </p>
              </div>

              <div className="tlp-hero-visual">
                <img
                  src="/assets/clients/tlp/tlp_reading_scene.jpg"
                  alt="The Last Page literary reading scene"
                  className="tlp-scene-photo"
                  loading="lazy"
                  draggable={false}
                />
                <div className="tlp-book-badge">
                  <small>November Pick</small>
                  <strong>Rain Can Never Know</strong>
                </div>
              </div>

              <div className="tlp-footer-row">
                <span className="tlp-footer-tag">Edition No. 14</span>
                <span className="tlp-cta-btn">Explore the Journal →</span>
              </div>
            </div>
          </Link>

          <div className="floating-item-meta">
            <div className="meta-text">
              <span className="meta-category">Branding · Visual Identity</span>
              <h4 className="meta-title">The Last Page (TLP)</h4>
            </div>
            <Link
              href="/portfolio/the-last-page"
              className="meta-link-btn"
              aria-label="View The Last Page case study"
              tabIndex={tabIdx}
            >
              <span>View Case Study</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      );
    }

    if (realIdx === 1) {
      return (
        <div className="floating-item item-centre">
          <Link
            href="/portfolio/breed-perfumes"
            className="floating-canvas canvas-breed"
            aria-label="View Breed Perfumes case study"
            tabIndex={tabIdx}
            draggable={false}
          >
            <div className="canvas-chrome chrome-dark">
              <div className="chrome-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="chrome-url">breedperfumes.com</div>
              <div className="chrome-action" aria-hidden="true">↗</div>
            </div>

            <div className="canvas-viewport viewport-breed">
              <div className="breed-announce-bar">
                <span>Complimentary bespoke discovery vial with orders</span>
              </div>

              <div className="breed-web-header">
                <div className="breed-brand-logo-text">BREED</div>
                <nav className="breed-nav-links" aria-hidden="true">
                  <span>Fragrances</span>
                  <span>Discovery</span>
                  <span>Craft</span>
                  <span className="breed-cart-badge">Bag [1]</span>
                </nav>
              </div>

              <div className="breed-hero-stage">
                <div>
                  <span className="breed-edition-tag">SIGNATURE LINE · EAU DE PARFUM</span>
                  <h3 className="breed-headline">Define Your Signature.</h3>
                  <p className="breed-desc">
                    Luxury-inspired Nigerian fragrances crafted to inspire confidence and leave a lasting impression across rich ouds, ambers and fresh blends.
                  </p>
                </div>

                <div className="breed-bottle-frame">
                  <img
                    src="/assets/clients/breed/breed_perfume_bottle.jpg"
                    alt="Breed Eau de Parfum luxury fragrance bottle on stone"
                    className="breed-product-photo"
                    loading="lazy"
                    draggable={false}
                  />
                </div>

                <div className="breed-order-row">
                  <div className="breed-price">
                    <strong>₦40,000</strong> <span>/ 100ml</span>
                  </div>
                  <span className="breed-add-btn">Add to Bag →</span>
                </div>
              </div>
            </div>
          </Link>

          <div className="floating-item-meta">
            <div className="meta-text">
              <span className="meta-category">Website · E-Commerce</span>
              <h4 className="meta-title">Breed Perfumes</h4>
            </div>
            <Link
              href="/portfolio/breed-perfumes"
              className="meta-link-btn"
              aria-label="View Breed Perfumes case study"
              tabIndex={tabIdx}
            >
              <span>View Case Study</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      );
    }

    return (
      <div className="floating-item item-right">
        <Link
          href="/portfolio/the-bold-reviews"
          className="floating-canvas canvas-tbr"
          aria-label="View The Bold Reviews case study"
          tabIndex={tabIdx}
          draggable={false}
        >
          <div className="canvas-chrome">
            <div className="chrome-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="chrome-url">theboldreviews.com/rovay-review</div>
            <div className="chrome-action" aria-hidden="true">↗</div>
          </div>

          <div className="canvas-viewport viewport-tbr">
            <div className="tbr-web-header">
              <img
                src="/assets/clients/the_bold_reviews/tbr_logo_official.jpg"
                alt="The Bold Reviews"
                className="tbr-brand-logo-img"
                draggable={false}
              />
              <nav className="tbr-nav-links" aria-hidden="true">
                <span>Wellness</span>
                <span>Tech</span>
                <span>Kitchen</span>
                <span>Home</span>
              </nav>
            </div>

            <div className="tbr-article-info">
              <div className="tbr-category-badge">HEALTH &amp; WELLNESS</div>
              <h3 className="tbr-headline">
                Rovay Review: Don&apos;t Spend A Dime till you&apos;ve read this
              </h3>
              <div className="tbr-rating-row">
                <span className="tbr-stars">★★★★★</span>
                <strong className="tbr-score">4.8 / 5</strong>
                <span className="tbr-tested-badge">Verified Test</span>
              </div>
            </div>

            <div className="tbr-article-media">
              <img
                src="/assets/clients/the_bold_reviews/tbr_rovay_review.jpg"
                alt="Rovay Red Light Therapy Scalp Massager consumer testing"
                className="tbr-review-photo"
                loading="lazy"
                draggable={false}
              />
            </div>

            <p className="tbr-excerpt">
              Independent consumer evaluation testing red-light scalp therapy claims, comfort and durability.
            </p>

            <div className="tbr-author-row">
              <span className="tbr-author">Sarah Jenkins · 8 min read</span>
              <span className="tbr-read-link">Read Review →</span>
            </div>
          </div>
        </Link>

        <div className="floating-item-meta">
          <div className="meta-text">
            <span className="meta-category">WordPress · Editorial Publishing</span>
            <h4 className="meta-title">The Bold Reviews</h4>
          </div>
          <Link
            href="/portfolio/the-bold-reviews"
            className="meta-link-btn"
            aria-label="View The Bold Reviews case study"
            tabIndex={tabIdx}
          >
            <span>View Case Study</span>
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    );
  };

  const slideClassForReal = (realIdx: number) => {
    if (realIdx === 0) return "slide-tlp";
    if (realIdx === 1) return "slide-breed";
    return "slide-tbr";
  };

  const slideAriaLabel = (realIdx: number) => {
    if (realIdx === 0) return "1 of 3: The Last Page — Branding & Visual Identity";
    if (realIdx === 1) return "2 of 3: Breed Perfumes — Website & E-Commerce";
    return "3 of 3: The Bold Reviews — WordPress & Editorial Publishing";
  };

  return (
    <section className="section-three" id="case-studies" ref={sectionRef}>
      <div className="container-wide">
        {/* Section Header: Refined 2-Column Editorial Header */}
        <div className="sec3-header">
          <div className="sec3-header-left">
            <div className="eyebrow-dark" style={{ color: "#9FB0A8" }}>
              <BrandLogo mode="light" variant="mark" className="h-3 w-auto" />
              <span>Selected Case Studies</span>
            </div>
            <h2 className="sec3-headline">
              Crafted across brand, software, and web.
            </h2>
          </div>
          <div className="sec3-header-right">
            <p className="sec3-lead">
              Explore how we bring ideas to life through strategy, design and technology.
            </p>
            <Link href="/case-studies" className="sec3-archive-link">
              <span>View All Case Studies</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Floating Editorial Horizontal Carousel */}
        <div
          className="carousel-container"
          id="caseStudiesCarousel"
          ref={containerRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected Case Studies Portfolio Carousel"
          onMouseEnter={() => {
            isHoveredRef.current = true;
            stopAutoplay();
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
            scheduleAutoplayResume();
          }}
          onFocus={() => {
            isFocusedRef.current = true;
            stopAutoplay();
          }}
          onBlur={(e) => {
            if (
              containerRef.current &&
              !containerRef.current.contains(e.relatedTarget as Node)
            ) {
              isFocusedRef.current = false;
              scheduleAutoplayResume();
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              goToSlide(currentIndexRef.current - 1, true);
              scheduleAutoplayResume();
            } else if (e.key === "ArrowRight") {
              goToSlide(currentIndexRef.current + 1, true);
              scheduleAutoplayResume();
            }
          }}
        >
          <div
            className={`carousel-viewport ${isDragging ? "is-dragging" : ""}`}
            id="carouselViewport"
            ref={viewportRef}
            onTouchStart={(e) =>
              startDrag(e.touches[0].clientX, e.touches[0].clientY)
            }
            onTouchEnd={(e) =>
              endDrag(e.changedTouches[0].clientX, e.changedTouches[0].clientY)
            }
            onDragStart={(e) => e.preventDefault()}
            onPointerDown={(e) => {
              if (e.pointerType === "mouse" && e.button !== 0) return;
              startDrag(e.clientX, e.clientY);
            }}
            onPointerUp={(e) => endDrag(e.clientX, e.clientY)}
            onPointerCancel={() => {
              draggingRef.current = false;
              setIsDragging(false);
              scheduleAutoplayResume();
            }}
          >
            <div
              className="carousel-track"
              id="carouselTrack"
              ref={trackRef}
              onTransitionEnd={handleTransitionEnd}
              style={{
                transition: animateTransition
                  ? "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)"
                  : "none",
                transform: `translate3d(${translateX}px, 0, 0)`,
              }}
            >
              {CAROUSEL_SLIDES.map((slide, idx) => (
                <div
                  key={slide.key}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className={`carousel-slide ${slideClassForReal(slide.realIndex)} ${
                    slide.isClone ? "is-clone" : ""
                  } ${idx === currentIndex ? "is-active" : ""}`}
                  data-slide-index={slide.realIndex}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={slideAriaLabel(slide.realIndex)}
                  aria-hidden={slide.isClone ? "true" : undefined}
                  onClick={(e) => {
                    const target = e.target as HTMLElement;
                    if (target.closest("a")) return;
                    if (idx !== currentIndexRef.current) {
                      e.preventDefault();
                      goToSlide(idx, true);
                      scheduleAutoplayResume();
                    }
                  }}
                >
                  {renderSlideContent(slide.realIndex, slide.isClone)}
                </div>
              ))}
            </div>
          </div>

          {/* Subtle Editorial Carousel Navigation & Progress */}
          <div className="carousel-controls-bar">
            <button
              className="carousel-arrow-btn prev"
              id="carouselPrevBtn"
              type="button"
              aria-label="Previous project"
              title="Previous project"
              onClick={() => {
                goToSlide(currentIndexRef.current - 1, true);
                scheduleAutoplayResume();
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div
              className="carousel-dots-wrap"
              id="carouselDots"
              role="tablist"
              aria-label="Project selection"
            >
              {[
                "Slide 1: The Last Page",
                "Slide 2: Breed Perfumes",
                "Slide 3: The Bold Reviews",
              ].map((label, dIdx) => {
                const isActive = realActive === dIdx;
                return (
                  <button
                    key={label}
                    className={`carousel-dot-btn ${isActive ? "is-active" : ""}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    aria-label={label}
                    onClick={() => {
                      goToSlide(CLONE_OFFSET + dIdx, true);
                      scheduleAutoplayResume();
                    }}
                  />
                );
              })}
            </div>

            <div className="carousel-counter" id="carouselCounter" aria-live="polite">
              <span className="counter-curr">
                {String(realActive + 1).padStart(2, "0")}
              </span>
              <span className="counter-sep"> / </span>
              <span className="counter-total">03</span>
            </div>

            <button
              className="carousel-arrow-btn next"
              id="carouselNextBtn"
              type="button"
              aria-label="Next project"
              title="Next project"
              onClick={() => {
                goToSlide(currentIndexRef.current + 1, true);
                scheduleAutoplayResume();
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Confidential & Private Client Work Notice Banner */}
        <div className="confidential-banner">
          <div className="confidential-content">
            <div className="confidential-icon-wrap" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
            </div>
            <div className="confidential-text">
              <h4 className="confidential-title">
                Confidential &amp; Private Client Work
              </h4>
              <p className="confidential-desc">
                Additional client projects are kept out of public view and can be shared privately upon request.
              </p>
            </div>
          </div>
          <Link
            href="/contact?topic=private-portfolio"
            className="confidential-cta-btn"
          >
            <span>Request Private Projects</span>
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
