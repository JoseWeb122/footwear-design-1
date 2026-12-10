import React from 'react';
import { ShoeWidth } from '../types/store';
import { WIDTH_OPTIONS } from '../data/catalog';

interface FootFitIllustrationProps {
  activeWidth: ShoeWidth;
}

/**
 * Refined architectural shoe-last / foot-width illustration comparing
 * Narrow, Medium, Wide, and Extra Wide proportion profiles.
 * Illustrative comfort-fit reference only (not a medical assessment).
 */
export const FootFitIllustration: React.FC<FootFitIllustrationProps> = ({
  activeWidth,
}) => {
  const meta =
    WIDTH_OPTIONS.find((w) => w.id === activeWidth) || WIDTH_OPTIONS[1];

  // Smooth horizontal scale applied around the centerline (x = 180)
  const scaleX = meta.forefootScale;
  const caliperHalf = Math.round(52 * scaleX);
  const leftX = 180 - caliperHalf;
  const rightX = 180 + caliperHalf;

  return (
    <div className="relative flex flex-col justify-between border border-[#38251E]/12 bg-[#F8F4ED] p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-[#38251E]/10 pb-3.5">
        <div>
          <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#A8754E]">
            Last Proportion Study
          </p>
          <p className="mt-0.5 font-serif text-xl text-[#38251E]">
            {meta.title} Profile
          </p>
        </div>
        <span className="border border-[#38251E]/15 bg-[#F1EAE0] px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase tabular-nums text-[#38251E]">
          {meta.code}
        </span>
      </div>

      {/* Clean Editorial Vector Diagram */}
      <div className="relative my-5 flex items-center justify-center">
        <svg
          viewBox="0 0 360 300"
          className="h-64 w-full max-w-[340px]"
          role="img"
          aria-label={`Illustrative width comparison diagram highlighting ${meta.title} shoe fit profile`}
        >
          {/* Subtle architectural measurement grid */}
          <g stroke="#38251E" strokeOpacity="0.08" strokeWidth="1">
            <line x1="40" y1="50" x2="320" y2="50" />
            <line x1="40" y1="115" x2="320" y2="115" strokeDasharray="3 4" />
            <line x1="40" y1="185" x2="320" y2="185" strokeDasharray="3 4" />
            <line x1="40" y1="250" x2="320" y2="250" />
            <line x1="180" y1="24" x2="180" y2="276" strokeDasharray="2 5" />
          </g>

          {/* Ghost reference outlines for Narrow and Extra Wide bounds */}
          <g transform="translate(180 0) scale(0.82 1) translate(-180 0)">
            <path
              d="M180 34 C208 34, 232 62, 234 106 C235 138, 221 162, 214 190 C208 214, 211 244, 198 258 C191 265, 169 265, 162 258 C149 244, 152 214, 148 188 C143 160, 132 135, 134 102 C136 60, 154 34, 180 34 Z"
              fill="none"
              stroke="#A99583"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          </g>
          <g transform="translate(180 0) scale(1.34 1) translate(-180 0)">
            <path
              d="M180 34 C208 34, 232 62, 234 106 C235 138, 221 162, 214 190 C208 214, 211 244, 198 258 C191 265, 169 265, 162 258 C149 244, 152 214, 148 188 C143 160, 132 135, 134 102 C136 60, 154 34, 180 34 Z"
              fill="none"
              stroke="#A99583"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          </g>

          {/* Active animated footbed/last silhouette */}
          <g
            style={{
              transform: `scaleX(${scaleX})`,
              transformOrigin: '180px 150px',
              transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Soft shaded footbed contour */}
            <path
              d="M180 34 C208 34, 232 62, 234 106 C235 138, 221 162, 214 190 C208 214, 211 244, 198 258 C191 265, 169 265, 162 258 C149 244, 152 214, 148 188 C143 160, 132 135, 134 102 C136 60, 154 34, 180 34 Z"
              fill="#E5D4C0"
              fillOpacity="0.68"
              stroke="#38251E"
              strokeWidth="1.5"
            />
            {/* Subtle interior arch & heel cup lines */}
            <path
              d="M156 150 C170 162, 170 198, 160 212"
              fill="none"
              stroke="#A8754E"
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            <ellipse
              cx="180"
              cy="232"
              rx="18"
              ry="20"
              fill="none"
              stroke="#A8754E"
              strokeWidth="1"
              strokeOpacity="0.6"
              strokeDasharray="2 3"
            />
            <path
              d="M148 92 C164 82, 196 82, 214 94"
              fill="none"
              stroke="#A8754E"
              strokeWidth="1"
              strokeOpacity="0.55"
              strokeDasharray="2 3"
            />
          </g>

          {/* Animated Forefoot Caliper Line */}
          <g stroke="#A8754E" strokeWidth="1.35">
            <line
              x1={leftX}
              y1="115"
              x2={rightX}
              y2="115"
              style={{ transition: 'all 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
            <line
              x1={leftX}
              y1="104"
              x2={leftX}
              y2="126"
              style={{ transition: 'all 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
            <line
              x1={rightX}
              y1="104"
              x2={rightX}
              y2="126"
              style={{ transition: 'all 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
          </g>

          {/* Editorial Callout Labels */}
          <g
            fill="#614B40"
            fontSize="9"
            fontFamily="DM Sans, sans-serif"
            letterSpacing="1.4"
          >
            <text x="42" y="112" textAnchor="start">
              FOREFOOT
            </text>
            <text x="42" y="182" textAnchor="start">
              MIDFOOT ARCH
            </text>
            <text x="42" y="247" textAnchor="start">
              HEEL CUP
            </text>
            <text
              x="318"
              y="112"
              textAnchor="end"
              fill="#38251E"
              fontWeight="500"
            >
              {meta.title.toUpperCase()}
            </text>
          </g>
        </svg>
      </div>

      {/* Caption & Non-Medical Note */}
      <div className="space-y-2 border-t border-[#38251E]/10 pt-4">
        <p className="text-xs leading-relaxed text-[#38251E]/90">
          <span className="font-medium text-[#38251E]">Ideal for:</span>{' '}
          {meta.idealFor}.
        </p>
        <p className="text-[10px] leading-relaxed text-[#614B40]/80">
          Note: This interactive illustration is a general comfort &amp; width
          browsing aid only and does not perform a medical or podiatric
          assessment.
        </p>
      </div>
    </div>
  );
};
