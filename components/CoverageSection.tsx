"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { useBooking } from "./BookingProvider";
import { business, type DoorstepArea } from "@/lib/business";

type AreaMapPoint = {
  area: DoorstepArea;
  note: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  textAnchor: "start" | "middle" | "end";
  isHub?: boolean;
};

/**
 * Relative schematic coordinates for West Hyderabad (North up).
 * Deliberately schematic — does not imply exact municipal boundaries or street addresses.
 */
const areaPoints: readonly AreaMapPoint[] = [
  {
    area: "Kondapur",
    note: "Doorstep service area · North corridor",
    x: 245,
    y: 78,
    labelX: 245,
    labelY: 56,
    textAnchor: "middle",
  },
  {
    area: "Gachibowli",
    note: "Doorstep service area · West corridor",
    x: 168,
    y: 158,
    labelX: 150,
    labelY: 162,
    textAnchor: "end",
  },
  {
    area: "Financial District",
    note: "Doorstep service area · Outer West",
    x: 112,
    y: 238,
    labelX: 112,
    labelY: 266,
    textAnchor: "middle",
  },
  {
    area: "Raidurg",
    note: "Fixed membership hub + doorstep service",
    x: 318,
    y: 176,
    labelX: 336,
    labelY: 180,
    textAnchor: "start",
    isHub: true,
  },
  {
    area: "Kokapet",
    note: "Doorstep service area · South-West",
    x: 196,
    y: 274,
    labelX: 196,
    labelY: 302,
    textAnchor: "middle",
  },
];

const hub = areaPoints.find((point) => point.isHub)!;

export default function CoverageSection() {
  const { startEnquiry } = useBooking();
  const [activeArea, setActiveArea] = useState<DoorstepArea | null>(null);

  function selectArea(area: DoorstepArea) {
    startEnquiry({
      mode: "On-Demand Car Wash",
      notice: `Pre-selected: On-Demand Car Wash (we cover ${area}). Select your vehicle category and enter your four address details below.`,
    });
  }

  return (
    <section
      id="coverage"
      className="scroll-mt-20 border-b border-rule bg-linen px-5 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header with refined location framing */}
        <Reveal className="flex flex-col justify-between gap-8 border-b border-rule-strong pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              05 / Location &amp; Coverage
            </p>
            <h2 className="font-display mt-4 text-[44px] font-semibold leading-[1.03] tracking-[-0.02em] text-ink sm:text-[54px] lg:text-[62px]">
              Hyderabad Coverage
            </h2>
          </div>

          <div className="flex flex-col gap-1 border-l-2 border-ink pl-5 lg:items-end lg:border-l-0 lg:border-r-2 lg:pl-0 lg:pr-5 lg:text-right">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
              Fixed Location Anchor
            </span>
            <p className="font-display text-[28px] font-semibold leading-tight text-ink sm:text-[32px]">
              {business.location}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Fixed hub anchor + West Hyderabad schematic */}
          <Reveal className="lg:col-span-6">
            <div className="border border-rule-strong bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
                    Relative coverage schematic
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-ink">
                    West Hyderabad service corridor
                  </p>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  N ↑
                </span>
              </div>

              {/* Clean architectural SVG diagram */}
              <div className="mt-5">
                <svg
                  viewBox="0 0 430 330"
                  role="img"
                  aria-label="Schematic representation of relative coverage areas in West Hyderabad centered on Raidurg"
                  className="h-auto w-full select-none"
                >
                  {/* Concentric reference rings around Raidurg */}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="62"
                    fill="none"
                    stroke="#e4e0d6"
                    strokeWidth="1"
                  />
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="128"
                    fill="none"
                    stroke="#e4e0d6"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="196"
                    fill="none"
                    stroke="#ece8de"
                    strokeWidth="1"
                    strokeDasharray="2 7"
                  />

                  {/* Subtle dashed corridor connectors from Raidurg */}
                  {areaPoints
                    .filter((point) => !point.isHub)
                    .map((point) => {
                      const highlighted = activeArea === point.area;
                      return (
                        <line
                          key={`line-${point.area}`}
                          x1={hub.x}
                          y1={hub.y}
                          x2={point.x}
                          y2={point.y}
                          stroke={highlighted ? "#9e8149" : "#cfc9bc"}
                          strokeWidth={highlighted ? "1.6" : "1"}
                          strokeDasharray={highlighted ? "none" : "3 4"}
                          className="transition-colors duration-200"
                        />
                      );
                    })}

                  {/* Area markers */}
                  {areaPoints.map((point) => {
                    const isHighlighted = activeArea === point.area;
                    const isHub = Boolean(point.isHub);

                    return (
                      <g
                        key={point.area}
                        tabIndex={0}
                        role="button"
                        aria-label={`Select ${point.area} for On-Demand Car Wash`}
                        onMouseEnter={() => setActiveArea(point.area)}
                        onMouseLeave={() => setActiveArea(null)}
                        onFocus={() => setActiveArea(point.area)}
                        onBlur={() => setActiveArea(null)}
                        onClick={() => selectArea(point.area)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            selectArea(point.area);
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        {isHub ? (
                          <>
                            <circle
                              cx={point.x}
                              cy={point.y}
                              r="14"
                              fill="#c5aa74"
                              fillOpacity="0.22"
                            />
                            <circle
                              cx={point.x}
                              cy={point.y}
                              r="6.5"
                              fill="#161615"
                              stroke="#c5aa74"
                              strokeWidth="2.5"
                            />
                          </>
                        ) : (
                          <>
                            <circle
                              cx={point.x}
                              cy={point.y}
                              r={isHighlighted ? "9" : "7"}
                              fill={isHighlighted ? "#9e8149" : "#ffffff"}
                              fillOpacity={isHighlighted ? "0.2" : "1"}
                              className="transition-all duration-200"
                            />
                            <circle
                              cx={point.x}
                              cy={point.y}
                              r={isHighlighted ? "5" : "4"}
                              fill={isHighlighted ? "#9e8149" : "#161615"}
                              className="transition-all duration-200"
                            />
                          </>
                        )}

                        <text
                          x={point.labelX}
                          y={point.labelY}
                          textAnchor={point.textAnchor}
                          fill={isHub || isHighlighted ? "#161615" : "#4b4c48"}
                          fontSize={isHub ? "12.5" : "11.5"}
                          fontWeight={isHub || isHighlighted ? "700" : "600"}
                          letterSpacing="0.04em"
                          className="font-sans transition-colors duration-200"
                        >
                          {point.area}
                        </text>

                        {isHub && (
                          <text
                            x={point.labelX}
                            y={point.labelY + 14}
                            textAnchor={point.textAnchor}
                            fill="#9e8149"
                            fontSize="9"
                            fontWeight="700"
                            letterSpacing="0.14em"
                            className="font-sans"
                          >
                            FIXED HUB
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4 text-[11px] text-muted">
                <div className="flex items-center gap-5">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full border-2 border-champagne-bright bg-ink" />
                    Raidurg fixed hub
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-ink" />
                    Doorstep area
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.12em]">
                  Schematic — not exact boundaries
                </span>
              </div>
            </div>

            {/* Raidurg fixed membership note bar */}
            <div className="mt-6 flex flex-col justify-between gap-5 border-t-[3px] border-ink bg-surface p-6 sm:flex-row sm:items-center sm:p-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
                  Monthly membership location
                </p>
                <p className="mt-1.5 text-[16px] font-semibold text-ink">
                  Daily Car Wash — {business.location} only
                </p>
                <p className="mt-1 text-[13px] text-muted">
                  {business.dailyServiceDays} service days / month ·{" "}
                  {business.weeklyHoliday} weekly off
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  startEnquiry({
                    mode: "Daily Car Wash",
                    notice: `Pre-selected: Daily Car Wash membership at ${business.location}.`,
                  })
                }
                className="inline-flex min-h-11 shrink-0 items-center justify-center border border-ink bg-ink px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:border-champagne hover:bg-champagne hover:text-ink"
              >
                Join at Raidurg ↗
              </button>
            </div>
          </Reveal>

          {/* Right: Editorial doorstep service area directory */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
                  Doorstep service coverage
                </p>
                <h3 className="font-display mt-1.5 text-[30px] font-semibold leading-tight text-ink sm:text-[34px]">
                  Five selected Hyderabad areas
                </h3>
              </div>
              <span className="text-[11px] font-medium text-muted">
                On-Demand Wash
              </span>
            </div>

            <div className="border-t-2 border-ink">
              {areaPoints.map((point, index) => {
                const isHighlighted = activeArea === point.area;
                return (
                  <button
                    key={point.area}
                    type="button"
                    onMouseEnter={() => setActiveArea(point.area)}
                    onMouseLeave={() => setActiveArea(null)}
                    onFocus={() => setActiveArea(point.area)}
                    onBlur={() => setActiveArea(null)}
                    onClick={() => selectArea(point.area)}
                    className={`group relative flex w-full items-center justify-between gap-6 border-b border-rule-strong px-2 py-6 text-left transition-all duration-200 sm:px-4 ${
                      isHighlighted ? "bg-surface" : "bg-transparent hover:bg-surface"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 top-0 w-[3px] bg-champagne transition-opacity duration-200 ${
                        isHighlighted ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span
                        className={`text-[11px] font-semibold tabular-nums tracking-[0.18em] transition-colors ${
                          isHighlighted ? "text-champagne" : "text-muted"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <span
                          className={`font-display block text-[28px] font-semibold leading-none transition-colors sm:text-[34px] ${
                            isHighlighted ? "text-champagne" : "text-ink"
                          }`}
                        >
                          {point.area}
                        </span>
                        <span className="mt-2 block text-[12px] text-muted">
                          {point.note}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                        isHighlighted ? "text-ink" : "text-muted"
                      }`}
                    >
                      Book <span aria-hidden="true" className="ml-1">↗</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-[12px] leading-[1.7] text-muted">
              Select any area above to pre-fill an on-demand doorstep enquiry.
              Exact availability is confirmed directly over WhatsApp or phone.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
