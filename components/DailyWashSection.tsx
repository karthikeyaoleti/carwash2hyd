"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import { useBooking } from "./BookingProvider";
import {
  business,
  dailyPlans,
  formatINR,
  serviceDetails,
  type DailyVehicleCategory,
} from "@/lib/business";

export default function DailyWashSection() {
  const { startEnquiry } = useBooking();
  const [selectedVehicle, setSelectedVehicle] =
    useState<DailyVehicleCategory>(dailyPlans[0].vehicle);

  const activeIndex = dailyPlans.findIndex(
    (plan) => plan.vehicle === selectedVehicle
  );
  const activePlan = dailyPlans[activeIndex] ?? dailyPlans[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % dailyPlans.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + dailyPlans.length) % dailyPlans.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = dailyPlans.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      const nextPlan = dailyPlans[nextIndex];
      setSelectedVehicle(nextPlan.vehicle);
      document.getElementById(`daily-tier-tab-${nextIndex}`)?.focus();
    }
  }

  function bookSelectedPlan(vehicle: DailyVehicleCategory) {
    const plan = dailyPlans.find((item) => item.vehicle === vehicle);
    startEnquiry({
      mode: "Daily Car Wash",
      vehicle,
      notice: plan
        ? `Pre-selected: Daily Car Wash membership for ${vehicle} (${formatINR(plan.price)} / month, ${business.location}).`
        : `Pre-selected: Daily Car Wash membership for ${vehicle} (${business.location}).`,
    });
  }

  return (
    <section
      id="daily-wash"
      className="scroll-mt-20 border-b border-[#c7d2dc] bg-[#e9eef2] px-5 py-20 text-[#263746] lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <Reveal className="flex flex-col justify-between gap-8 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#647789]">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#647789]" />
              02 / Monthly Membership
            </p>
            <h2 className="mt-3 text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#17232e] sm:text-[42px] lg:text-[48px]">
              Daily Car Wash
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-[#263746]">
              Regular monthly car care at our fixed Raidurg location, with all
              five cleaning services included for every vehicle category.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 rounded-lg border border-[#c7d2dc] bg-white px-5 py-4 text-[13px] sm:flex sm:gap-8 sm:px-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#647789]">
                Location
              </p>
              <p className="mt-1 font-semibold text-[#17232e]">Raidurg only</p>
            </div>
            <div className="sm:border-l sm:border-[#e9eef2] sm:pl-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#647789]">
                Monthly cycle
              </p>
              <p className="mt-1 font-semibold tabular-nums text-[#17232e]">
                {business.dailyServiceDays} service days
              </p>
            </div>
            <div className="col-span-2 border-t border-[#e9eef2] pt-3 sm:col-span-1 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#647789]">
                Weekly off
              </p>
              <p className="mt-1 font-semibold text-[#17232e]">
                {business.weeklyHoliday}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Horizontal vehicle category selector */}
        <Reveal delay={50}>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <p
              id="daily-vehicle-tabs-label"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#647789]"
            >
              Select vehicle category
            </p>
            <span className="text-[12px] text-[#263746]">
              Monthly membership pricing
            </span>
          </div>

          <div
            role="tablist"
            aria-labelledby="daily-vehicle-tabs-label"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
          >
            {dailyPlans.map((plan, index) => {
              const isSelected = plan.vehicle === activePlan.vehicle;
              return (
                <button
                  key={plan.vehicle}
                  id={`daily-tier-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="daily-plan-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedVehicle(plan.vehicle)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`group flex min-h-[88px] flex-col items-start justify-between rounded-lg border px-4 py-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17232e] last:col-span-2 sm:px-5 sm:last:col-span-2 lg:last:col-span-1 ${
                    isSelected
                      ? "border-[#647789] bg-[#647789] text-white shadow-[0_4px_14px_rgba(23,35,46,0.1)]"
                      : "border-[#c7d2dc] bg-white text-[#263746] hover:border-[#647789] hover:bg-[#f6f9fb]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`text-[10px] font-semibold tabular-nums tracking-[0.16em] ${
                        isSelected ? "text-[#e9eef2]" : "text-[#647789]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-sm transition-colors ${
                        isSelected
                          ? "bg-white"
                          : "bg-[#c7d2dc] group-hover:bg-[#647789]"
                      }`}
                    />
                  </div>

                  <div className="mt-3 w-full">
                    <span
                      className={`block text-[15px] font-bold leading-snug ${
                        isSelected ? "text-white" : "text-[#17232e]"
                      }`}
                    >
                      {plan.vehicle}
                    </span>
                    <span
                      className={`mt-0.5 block text-[12px] font-medium tabular-nums ${
                        isSelected ? "text-[#e9eef2]" : "text-[#647789]"
                      }`}
                    >
                      {formatINR(plan.price)} / month
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active membership pricing panel + included services with photos */}
        <div
          id="daily-plan-panel"
          role="tabpanel"
          aria-labelledby={`daily-tier-tab-${activeIndex}`}
          key={activePlan.vehicle}
          className="tab-panel-enter mt-5 overflow-hidden rounded-lg border border-[#c7d2dc] bg-white shadow-[0_4px_18px_rgba(23,35,46,0.04)]"
        >
          {/* Top pricing bar */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#e9eef2] p-6 sm:p-8 lg:flex-row lg:items-center lg:p-9">
            <div className="space-y-2">
              <p className="inline-flex items-center rounded-md bg-[#e9eef2] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#263746]">
                Monthly Membership · Raidurg only
              </p>
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 pt-1">
                <h3 className="text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#17232e] sm:text-[32px]">
                  {activePlan.vehicle}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-[22px] font-semibold text-[#647789]">₹</span>
                  <span className="text-[40px] font-bold leading-none tabular-nums tracking-[-0.03em] text-[#17232e] sm:text-[46px]">
                    {activePlan.price.toLocaleString("en-IN")}
                  </span>
                  <span className="ml-1 text-[13px] font-medium text-[#647789]">
                    / month
                  </span>
                </div>
              </div>
              <p className="text-[13px] text-[#647789]">
                {business.dailyServiceDays} service days per month ·{" "}
                {business.weeklyHoliday} weekly off · All 5 services included
              </p>
            </div>

            <button
              type="button"
              onClick={() => bookSelectedPlan(activePlan.vehicle)}
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center rounded-md border border-[#647789] bg-[#647789] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#263746] hover:bg-[#263746] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17232e]"
            >
              Book {activePlan.vehicle} Membership
              <span aria-hidden="true" className="ml-2.5 text-[14px]">
                ↗
              </span>
            </button>
          </div>

          {/* Five included services with photographs */}
          <div className="bg-[#f8fafc] p-6 sm:p-8 lg:p-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#17232e]">
                All 5 services included in every plan
              </p>
              <span className="text-[12px] font-medium text-[#647789]">
                Available at {business.location}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {serviceDetails.map((service, index) => (
                <article
                  key={service.name}
                  className="overflow-hidden rounded-lg border border-[#c7d2dc]/80 bg-white"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e9eef2]">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[11px] font-bold tabular-nums text-[#647789]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h4 className="text-[14px] font-bold leading-snug text-[#17232e]">
                        {service.name}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-[1.55] text-[#263746]">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Quick compare strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-lg border border-[#c7d2dc] bg-white/85 px-5 py-3 text-[12px]">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#647789]">
            Compare monthly rates
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5">
            {dailyPlans.map((plan) => {
              const isSelected = plan.vehicle === activePlan.vehicle;
              return (
                <button
                  key={plan.vehicle}
                  type="button"
                  onClick={() => setSelectedVehicle(plan.vehicle)}
                  className={`tabular-nums transition-colors ${
                    isSelected
                      ? "font-bold text-[#17232e] underline decoration-[#647789] decoration-2 underline-offset-4"
                      : "text-[#647789] hover:text-[#17232e]"
                  }`}
                >
                  {plan.vehicle} {formatINR(plan.price)}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
