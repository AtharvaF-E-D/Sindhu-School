import React, { useState, useEffect, useRef, useCallback } from "react";
import khubchandImg from "../../assets/campus-khubchand.jpg";
import gajananImg from "../../assets/campus-gajanan.jpg";
import pharmacyImg from "../../assets/campus-pharmacy.jpg";
import mgHighSchoolImg from "../../assets/schools/mg-high-school-assembly.png";
import mgEnglishPrimaryImg from "../../assets/schools/mg-english-primary-high-school.png";
import mgKindergartenImg from "../../assets/schools/mg-kindergarten.png";
import khubchandJuniorImg from "../../assets/schools/khubchand-junior-college.png";
import chirayuEducationImg from "../../assets/schools/chirayu-education-college.png";
import onkarlalHighImg from "../../assets/schools/onkarlal-sindhu-high-school.png";
import mgHindiPrimaryImg from "../../assets/schools/mg-hindi-primary-school.png";

interface Campus {
  id: number;
  name: string;
  category: string;
  thumb: string;
  large: string;
  href: string;
  objectPosition?: string;
}

const campuses: Campus[] = [
  {
    id: 0,
    name: "Khubchand Bajaj Central Public School",
    category: "CBSE Affiliated",
    thumb: khubchandImg,
    large: khubchandImg,
    href: "#school/khubchand-central",
    objectPosition: "center 50%",
  },
  {
    id: 1,
    name: "Shri Gajanan Maharaj High School",
    category: "State Board (SSC)",
    thumb: gajananImg,
    large: gajananImg,
    href: "#school/gajanan-high",
    objectPosition: "center 22%",
  },
  {
    id: 2,
    name: "K.C. Bajaj College of Pharmacy & Research",
    category: "PCI & AICTE Approved",
    thumb: pharmacyImg,
    large: pharmacyImg,
    href: "#school/kc-pharmacy",
    objectPosition: "center 40%",
  },
  {
    id: 3,
    name: "Mahatma Gandhi Centennial Sindhu High School",
    category: "State Board (SSC)",
    thumb: mgHighSchoolImg,
    large: mgHighSchoolImg,
    href: "#school/mg-high-school",
    objectPosition: "center 50%",
  },
  {
    id: 4,
    name: "M.G. English Primary, High School & Jr. College",
    category: "English Medium / HSC",
    thumb: mgEnglishPrimaryImg,
    large: mgEnglishPrimaryImg,
    href: "#school/mg-english-primary",
    objectPosition: "center 50%",
  },
  {
    id: 5,
    name: "Mahatma Gandhi Kindergarten School",
    category: "Foundational NEP 2020",
    thumb: mgKindergartenImg,
    large: mgKindergartenImg,
    href: "#school/mg-kindergarten",
    objectPosition: "center 50%",
  },
  {
    id: 6,
    name: "Khubchand Bajaj Junior College",
    category: "State Board (HSC) & D.El.Ed",
    thumb: khubchandJuniorImg,
    large: khubchandJuniorImg,
    href: "#school/khubchand-junior",
    objectPosition: "center 50%",
  },
  {
    id: 7,
    name: "Chirayu K.C. Bajaj College of Education",
    category: "B.Ed & D.T.Ed Programs",
    thumb: chirayuEducationImg,
    large: chirayuEducationImg,
    href: "#school/chirayu-education-1",
    objectPosition: "center 50%",
  },
  {
    id: 8,
    name: "Onkarlal Sindhu High School",
    category: "State Board (SSC)",
    thumb: onkarlalHighImg,
    large: onkarlalHighImg,
    href: "#school/onkarlal-high",
    objectPosition: "center 50%",
  },
  {
    id: 9,
    name: "M.G. Centennial Sindhu Hindi Primary School",
    category: "Semi-English & Hindi Medium",
    thumb: mgHindiPrimaryImg,
    large: mgHindiPrimaryImg,
    href: "#school/mg-hindi-primary",
    objectPosition: "center 50%",
  },
];

const AUTOPLAY_INTERVAL = 3800;

const OurCampuses: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [displayIdx, setDisplayIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isPausedRef = useRef(false);
  const thumbnailContainerRef = useRef<HTMLDivElement | null>(null);
  const thumbnailItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = campuses.length;

  const goTo = useCallback(
    (idx: number, dir: "next" | "prev" = "next") => {
      if (isAnimating || idx === selectedIdx) return;
      setDirection(dir);
      setIsAnimating(true);
      setSelectedIdx(idx);
      setTimeout(() => {
        setDisplayIdx(idx);
        setIsAnimating(false);
      }, 420);
    },
    [isAnimating, selectedIdx]
  );

  const goNext = useCallback(() => {
    const next = (selectedIdx + 1) % total;
    goTo(next, "next");
  }, [goTo, selectedIdx, total]);

  const goPrev = useCallback(() => {
    const prev = (selectedIdx - 1 + total) % total;
    goTo(prev, "prev");
  }, [goTo, selectedIdx, total]);

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (!isPausedRef.current) {
        setSelectedIdx((prev) => {
          const next = (prev + 1) % total;
          setDirection("next");
          setIsAnimating(true);
          setTimeout(() => {
            setDisplayIdx(next);
            setIsAnimating(false);
          }, 420);
          return next;
        });
      }
    }, AUTOPLAY_INTERVAL);
  }, [total]);

  useEffect(() => {
    startInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startInterval]);

  // When selectedIdx changes, automatically scroll the thumbnail slider to keep active school in view
  useEffect(() => {
    const activeEl = thumbnailItemRefs.current[selectedIdx];
    const container = thumbnailContainerRef.current;
    if (activeEl && container) {
      const containerWidth = container.clientWidth;
      const elOffsetLeft = activeEl.offsetLeft;
      const elWidth = activeEl.clientWidth;
      const targetScroll = elOffsetLeft - containerWidth / 2 + elWidth / 2;
      container.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: "smooth",
      });
    }
  }, [selectedIdx]);

  const handleThumbnailClick = (idx: number) => {
    if (idx === selectedIdx) return;
    isPausedRef.current = true;
    const dir: "next" | "prev" = idx > selectedIdx ? "next" : "prev";
    goTo(idx, dir);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimeout(() => {
      isPausedRef.current = false;
      startInterval();
    }, 6000);
  };

  const handlePrev = () => {
    isPausedRef.current = true;
    goPrev();
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimeout(() => {
      isPausedRef.current = false;
      startInterval();
    }, 6000);
  };

  const handleNext = () => {
    isPausedRef.current = true;
    goNext();
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimeout(() => {
      isPausedRef.current = false;
      startInterval();
    }, 6000);
  };

  // Touch swipe support for mobile
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    isPausedRef.current = true;
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const distance = touchStartX.current - touchEndX.current;
      if (distance > 45) {
        handleNext();
      } else if (distance < -45) {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setTimeout(() => {
      isPausedRef.current = false;
    }, 1000);
  };

  const scrollThumbnails = (dir: "left" | "right") => {
    if (thumbnailContainerRef.current) {
      const scrollDelta = 220;
      thumbnailContainerRef.current.scrollBy({
        left: dir === "left" ? -scrollDelta : scrollDelta,
        behavior: "smooth",
      });
    }
  };

  const current = campuses[displayIdx];

  const slideInClass =
    direction === "next"
      ? "animate-[slideInFromRight_0.42s_ease]"
      : "animate-[slideInFromLeft_0.42s_ease]";

  return (
    <section
      id="campuses"
      className="w-full bg-white pt-[44px] sm:pt-[64px] lg:pt-[84px] pb-[44px] sm:pb-[56px] lg:pb-[94px] select-none"
      aria-label="Our Campuses"
    >
      <style>{`
        @keyframes slideInFromRight {
          from { opacity: 0; transform: translateX(6%); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInFromLeft {
          from { opacity: 0; transform: translateX(-6%); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fillBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row: Left Title & Subtitle + Right Scrollable Thumbnail Slider */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 sm:gap-8">
          {/* Left Copy Block */}
          <div className="w-full lg:w-[460px] xl:w-[490px] shrink-0 flex flex-col gap-[8px] sm:gap-[10px]">
            <span className="text-[12px] font-bold leading-[16px] tracking-[1.2px] text-[#073c96] uppercase">
              Our Schools
            </span>
            <h2 className="text-[24px] sm:text-[32px] lg:text-[36px] font-extrabold leading-[1.18] lg:leading-[40px] text-[#0f172a]">
              Explore our vibrant
              <br />
              Campuses of <span className="text-[#073c96]">Sindhu Education</span>
            </h2>
            <p className="text-[14px] sm:text-[15.5px] font-normal leading-[22px] sm:leading-[24px] text-[#64748b]">
              Sindhu Education Society's glorious journey from humble beginnings to a
              premier educational network across North Nagpur.
            </p>
          </div>

          {/* Right: Scrollable Thumbnails Slider Track */}
          <div className="w-full lg:w-[620px] xl:w-[680px] flex flex-col gap-2">
            {/* Slider Navigation Arrows */}
            <div className="flex items-center justify-end pb-1">
              {/* Slider Left / Right Navigation Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollThumbnails("left")}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:border-[#073c96] text-slate-600 hover:text-[#073c96] flex items-center justify-center transition-colors shadow-xs active:scale-95 cursor-pointer"
                  aria-label="Scroll campuses left"
                  title="Scroll left"
                >
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => scrollThumbnails("right")}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:border-[#073c96] text-slate-600 hover:text-[#073c96] flex items-center justify-center transition-colors shadow-xs active:scale-95 cursor-pointer"
                  aria-label="Scroll campuses right"
                  title="Scroll right"
                >
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Scrollable Thumbnails Carousel Track */}
            <div
              ref={thumbnailContainerRef}
              className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-none scroll-smooth pb-2 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 select-none"
            >
              {campuses.map((campus, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={campus.id}
                    ref={(el) => { thumbnailItemRefs.current[idx] = el; }}
                    type="button"
                    onClick={() => handleThumbnailClick(idx)}
                    className="group w-[150px] sm:w-[165px] lg:w-[172px] shrink-0 flex flex-col items-center text-center cursor-pointer focus:outline-none transition-transform"
                  >
                    <div
                      className={`w-full h-[76px] sm:h-[88px] lg:h-[94px] rounded-[10px] sm:rounded-[12px] overflow-hidden bg-[#f1f5f9] border transition-all duration-300 relative ${
                        isSelected
                          ? "border-[#073c96] ring-2 ring-[#073c96]/20 shadow-md scale-[1.03]"
                          : "border-[#e2e8f0] group-hover:border-[#94a3b8] scale-100"
                      }`}
                    >
                      <img
                        src={campus.thumb}
                        alt={campus.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        style={{ objectPosition: campus.objectPosition || "center" }}
                      />
                    </div>
                    <span
                      className={`pt-[6px] max-w-full text-[10.5px] sm:text-[11.5px] font-semibold leading-[14px] line-clamp-2 transition-colors duration-300 ${
                        isSelected ? "text-[#073c96]" : "text-[#334155] group-hover:text-[#073c96]"
                      }`}
                      title={campus.name}
                    >
                      {campus.name}
                    </span>
                    <span className="text-[9.5px] text-slate-400 font-medium truncate max-w-full mt-0.5">
                      {campus.category}
                    </span>
                    {/* Auto-progress bar under active thumb */}
                    <div className="mt-[5px] w-full h-[2.5px] rounded-full bg-[#e2e8f0] overflow-hidden">
                      {isSelected && (
                        <div
                          key={`bar-${selectedIdx}`}
                          className="h-full bg-[#073c96] rounded-full"
                          style={{
                            animation: `fillBar ${AUTOPLAY_INTERVAL}ms linear forwards`,
                          }}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Large Featured Campus Photo */}
        <div
          className="mt-[28px] sm:mt-[36px] lg:mt-[44px] relative w-full h-[250px] sm:h-[360px] lg:h-[500px] rounded-[16px] sm:rounded-[20px] lg:rounded-[24px] overflow-hidden shadow-[0_20px_45px_-12px_rgba(0,0,0,0.25)] bg-slate-900 group"
          onMouseEnter={() => { isPausedRef.current = true; }}
          onMouseLeave={() => { isPausedRef.current = false; }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            key={displayIdx}
            src={current.large}
            alt={current.name}
            className={`w-full h-full object-cover ${slideInClass}`}
            style={{ objectPosition: current.objectPosition || "center" }}
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

          {/* Campus details badge at bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-6 lg:p-8 pointer-events-none flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
            <div className="space-y-1 sm:space-y-1.5 max-w-full">
              {/* Badge + Mobile Counter row */}
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] sm:text-[11px] font-semibold bg-white/20 backdrop-blur-md text-white border border-white/20">
                  {current.category}
                </span>

                {/* Counter indicator (mobile-only, placed on badge line to prevent height bloat & text overlap) */}
                <div className="sm:hidden text-white/90 font-mono text-[11.5px] font-semibold bg-black/45 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20 shrink-0 shadow-xs">
                  <span className="text-white font-bold">{String(selectedIdx + 1).padStart(2, "0")}</span>
                  <span className="text-white/50 mx-1">/</span>
                  <span>{String(campuses.length).padStart(2, "0")}</span>
                </div>
              </div>

              <a
                href={current.href}
                className="pointer-events-auto group/title block"
                title={`View ${current.name} details page`}
              >
                <p
                  key={`label-${displayIdx}`}
                  className={`text-white text-[15px] sm:text-[20px] lg:text-[24px] font-extrabold drop-shadow-lg leading-snug sm:leading-normal group-hover/title:text-amber-200 transition-colors ${slideInClass}`}
                >
                  {current.name}
                </p>
              </a>
            </div>

            {/* Desktop right controls: Counter + Direct link */}
            <div className="hidden sm:flex items-center gap-2 pointer-events-auto">
              <a
                href={current.href}
                className="text-white/95 text-xs font-semibold bg-white/20 hover:bg-white/35 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25 transition-all shadow-xs flex items-center gap-1.5 hover:scale-105"
                title={`Explore ${current.name}`}
              >
                <span>Campus Details</span>
                <span className="text-amber-300">→</span>
              </a>

              {/* Campus counter indicator (desktop only, sm+) */}
              <div className="text-white/90 font-mono text-[14px] font-semibold bg-black/45 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shrink-0 self-auto shadow-xs">
                <span className="text-white font-bold">{String(selectedIdx + 1).padStart(2, "0")}</span>
                <span className="text-white/50 mx-1">/</span>
                <span>{String(campuses.length).padStart(2, "0")}</span>
              </div>
            </div>
          </div>

          {/* Prev arrow: positioned in the upper photo area (top-[30%]) on mobile to completely clear text badges, centered on desktop */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-2.5 sm:left-4 top-[30%] sm:top-1/2 -translate-y-1/2 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/65 active:scale-95 backdrop-blur-md flex items-center justify-center transition-all duration-200 text-white border border-white/30 cursor-pointer shadow-md z-10"
            aria-label="Previous campus"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Next arrow: positioned in the upper photo area (top-[30%]) on mobile to completely clear text badges, centered on desktop */}
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-2.5 sm:right-4 top-[30%] sm:top-1/2 -translate-y-1/2 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/65 active:scale-95 backdrop-blur-md flex items-center justify-center transition-all duration-200 text-white border border-white/30 cursor-pointer shadow-md z-10"
            aria-label="Next campus"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-[22px] sm:mt-[26px] flex justify-center">
          <a
            href="#schools-curriculum"
            className="inline-flex items-center justify-center gap-[12px] sm:gap-[15px] w-full sm:w-[242px] max-w-[280px] h-[50px] sm:h-[54px] px-[20px] sm:px-[24px] py-[12px] sm:py-[14px] rounded-[10px] sm:rounded-[8px] bg-[#40c843] hover:bg-[#35b538] text-white text-[15px] sm:text-[16px] font-semibold leading-[20px] shadow-[0_12px_24px_-6px_rgba(64,200,67,0.45)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>View All Campuses</span>
            <svg
              className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] shrink-0 stroke-current"
              fill="none"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.43 5.93L20.5 12l-6.07 6.07M3.5 12h16.83"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default OurCampuses;
