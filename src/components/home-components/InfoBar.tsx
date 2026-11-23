import React from "react";

interface InfoBarProps {
  items?: string[];
}

const defaultItems = [
  "20+ Instructor",
  "500+ Online Courses",
  "24 Hours Support",
  "Course Certification",
  "12+ Institutions",
  "75+ Years of Legacy",
];

const InfoBar: React.FC<InfoBarProps> = ({ items = defaultItems }) => {
  return (
    <div
      className="w-full bg-[#073c96] py-[12px] sm:py-[14px] lg:h-[56px] flex items-center select-none overflow-hidden"
      role="region"
      aria-label="Key Highlights"
    >
      <style>{`
        @keyframes infoMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-info-marquee {
          display: flex;
          width: max-content;
          animation: infoMarquee 24s linear infinite;
        }
        .animate-info-marquee:hover,
        .animate-info-marquee:active {
          animation-play-state: paused;
        }
      `}</style>

      {/* 1. Mobile & Tablet View: Infinite Smooth Marquee (< lg) */}
      <div className="lg:hidden w-full overflow-hidden flex items-center">
        <div className="animate-info-marquee">
          {/* First sequence */}
          <div className="flex items-center shrink-0">
            {items.map((item, idx) => (
              <div key={`m1-${idx}`} className="inline-flex items-center shrink-0 pl-3.5 pr-1">
                <span className="text-[13px] sm:text-[14px] font-semibold text-white whitespace-nowrap">
                  {item}
                </span>
                <span
                  className="ml-3.5 text-[14px] font-bold text-[#93c5fd]"
                  aria-hidden="true"
                >
                  +
                </span>
              </div>
            ))}
          </div>

          {/* Second identical sequence for seamless loop */}
          <div className="flex items-center shrink-0" aria-hidden="true">
            {items.map((item, idx) => (
              <div key={`m2-${idx}`} className="inline-flex items-center shrink-0 pl-3.5 pr-1">
                <span className="text-[13px] sm:text-[14px] font-semibold text-white whitespace-nowrap">
                  {item}
                </span>
                <span
                  className="ml-3.5 text-[14px] font-bold text-[#93c5fd]"
                  aria-hidden="true"
                >
                  +
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Desktop View: Static, Centered & Balanced Highlights Bar (lg:) */}
      <div className="hidden lg:flex max-w-[1280px] w-full mx-auto px-6 xl:px-8 items-center justify-between">
        {items.map((item, idx) => (
          <div key={`d-${idx}`} className="inline-flex items-center whitespace-nowrap">
            <span className="text-[15px] xl:text-[16px] font-semibold leading-[24px] text-white">
              {item}
            </span>
            {idx < items.length - 1 && (
              <span
                className="ml-[18px] xl:ml-[24px] text-[16px] font-bold leading-[24px] text-[#93c5fd]"
                aria-hidden="true"
              >
                +
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoBar;
