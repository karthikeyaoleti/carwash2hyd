"use client";

import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import Reveal from "./Reveal";
import { useBooking } from "./BookingProvider";
import type { CarBrandEntry } from "@/lib/car-models";
import {
  business,
  dailyPlans,
  formatINR,
  includedServices,
  onDemandPlans,
  whatsappLink,
  type ServiceMode,
} from "@/lib/business";

const inputClass =
  "h-[48px] w-full rounded-md border border-[#c7d2dc] bg-white px-3.5 text-[14px] text-[#263746] outline-none transition-colors placeholder:text-[#647789]/80 hover:border-[#647789] focus:border-[#647789] focus:ring-2 focus:ring-[#647789]/20 disabled:cursor-not-allowed disabled:border-[#dce4eb] disabled:bg-[#f1f5f8] disabled:text-[#647789]";

const selectClass = `${inputClass} custom-select cursor-pointer`;

const labelClass = "mb-1.5 block text-[12px] font-semibold text-[#263746]";

const groupHeadingClass =
  "mb-4 flex items-center gap-2.5 border-b border-[#e9eef2] pb-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#647789]";

const emptySubscribe = () => () => {};

type CatalogStatus = "loading" | "ready" | "empty" | "error";

type CarModelsApiResponse = {
  brands?: CarBrandEntry[];
};

function getLocalTodayString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function normalizePhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  const withoutCountryCode =
    digits.length > 10 && digits.startsWith("91") ? digits.slice(2) : digits;
  return withoutCountryCode.slice(0, 10);
}

export default function BookingForm() {
  const {
    serviceMode,
    setServiceMode,
    vehicle,
    setVehicle,
    selectionNotice,
    clearNotice,
  } = useBooking();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carBrand, setCarBrand] = useState("");
  const [carModel, setCarModel] = useState("");

  // Exactly four manually entered text address fields for On-Demand bookings
  const [addressLocation, setAddressLocation] = useState("");
  const [addressArea, setAddressArea] = useState("");
  const [addressBuildingFlat, setAddressBuildingFlat] = useState("");
  const [addressParking, setAddressParking] = useState("");

  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const today = useSyncExternalStore(emptySubscribe, getLocalTodayString, () => "");

  const [catalog, setCatalog] = useState<CarBrandEntry[]>([]);
  const [catalogStatus, setCatalogStatus] = useState<CatalogStatus>("loading");
  const [catalogError, setCatalogError] = useState("");
  const [retryToken, setRetryToken] = useState(0);

  const [formError, setFormError] = useState("");
  const [preparedUrl, setPreparedUrl] = useState("");
  const [preparedMessage, setPreparedMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCarModels() {
      try {
        const response = await fetch("/api/car-models", {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = (await response.json()) as CarModelsApiResponse;
        const brands = Array.isArray(data.brands)
          ? data.brands.filter(
              (entry): entry is CarBrandEntry =>
                typeof entry?.brand === "string" &&
                Array.isArray(entry?.models) &&
                entry.models.length > 0
            )
          : [];

        if (controller.signal.aborted) return;

        setCatalog(brands);
        setCatalogError("");
        setCatalogStatus(brands.length > 0 ? "ready" : "empty");
      } catch (error) {
        if (controller.signal.aborted) return;
        const message =
          error instanceof Error ? error.message : "Unexpected error";
        setCatalog([]);
        setCatalogStatus("error");
        setCatalogError(
          `Could not load car brands and models (${message}). Please try again.`
        );
      }
    }

    loadCarModels();

    return () => controller.abort();
  }, [retryToken]);

  const availableModels = useMemo(() => {
    const entry = catalog.find((item) => item.brand === carBrand);
    return entry ? entry.models : [];
  }, [catalog, carBrand]);

  const isDaily = serviceMode === "Daily Car Wash";
  const activePlans = isDaily ? dailyPlans : onDemandPlans;
  const selectedPlan = activePlans.find((plan) => plan.vehicle === vehicle);

  const summaryItems = useMemo(() => {
    const items: { label: string; value: string }[] = [];

    if (carBrand && carModel) {
      items.push({ label: "Vehicle", value: `${carBrand} ${carModel}` });
    }

    items.push({
      label: "Service",
      value: selectedPlan ? `${serviceMode} · ${selectedPlan.vehicle}` : serviceMode,
    });

    if (selectedPlan) {
      items.push({
        label: isDaily ? "Monthly rate" : "One-time price",
        value: isDaily
          ? `${formatINR(selectedPlan.price)} / month`
          : `${formatINR(selectedPlan.price)} (one-time)`,
      });
    }

    items.push({
      label: isDaily ? "Location" : "Doorstep address",
      value: isDaily
        ? business.location
        : [
            addressLocation.trim(),
            addressArea.trim(),
            addressBuildingFlat.trim(),
            addressParking.trim(),
          ]
            .filter(Boolean)
            .join(", ") || "Enter all 4 address fields",
    });

    return items;
  }, [
    carBrand,
    carModel,
    serviceMode,
    selectedPlan,
    isDaily,
    addressLocation,
    addressArea,
    addressBuildingFlat,
    addressParking,
  ]);

  function handleRetryCatalog() {
    setCatalogStatus("loading");
    setCatalogError("");
    setRetryToken((token) => token + 1);
  }

  function handleBrandChange(nextBrand: string) {
    setCarBrand(nextBrand);
    setCarModel("");
    setPreparedUrl("");
    setFormError("");
  }

  function handleModeChange(mode: ServiceMode) {
    setServiceMode(mode);
    setFormError("");
    setPreparedUrl("");
    clearNotice();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setCopied(false);

    const trimmedName = name.trim();
    const trimmedLocation = addressLocation.trim();
    const trimmedArea = addressArea.trim();
    const trimmedBuildingFlat = addressBuildingFlat.trim();
    const trimmedParking = addressParking.trim();

    if (!trimmedName) {
      setFormError("Please enter your customer name.");
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      setFormError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (catalogStatus !== "ready") {
      setFormError(
        "Car brand and model options are not ready yet. Please retry loading the list."
      );
      return;
    }

    if (!carBrand) {
      setFormError("Please select your car brand.");
      return;
    }

    if (!carModel || !availableModels.includes(carModel)) {
      setFormError("Please select a valid car model for the chosen brand.");
      return;
    }

    if (!vehicle || !selectedPlan) {
      setFormError("Please select your vehicle category.");
      return;
    }

    if (!isDaily) {
      if (!trimmedLocation) {
        setFormError("Please enter your Location.");
        return;
      }
      if (!trimmedArea) {
        setFormError("Please enter your Area.");
        return;
      }
      if (!trimmedBuildingFlat) {
        setFormError("Please enter your Building or Flat No.");
        return;
      }
      if (!trimmedParking) {
        setFormError("Please enter your Parking Area.");
        return;
      }
    }

    const currentToday = today || getLocalTodayString();
    if (preferredDate && preferredDate < currentToday) {
      setFormError(
        "Preferred booking date cannot be in the past. Please choose today or a future date."
      );
      return;
    }

    const details = [
      "Hello CARWASH2HYD, I would like to make a booking enquiry.",
      "",
      `Booking type: ${isDaily ? "Daily Car Wash (Monthly Membership)" : "On-Demand Car Wash (One-Time Visit)"}`,
      `Customer name: ${trimmedName}`,
      `Mobile number: ${phone}`,
      `Car brand: ${carBrand}`,
      `Car model: ${carModel}`,
      `Vehicle category: ${selectedPlan.vehicle}`,
      isDaily
        ? `Monthly price: ${formatINR(selectedPlan.price)}/month (${business.dailyServiceDays} service days, ${business.weeklyHoliday} weekly off)`
        : `One-time price: ${formatINR(selectedPlan.price)} (single visit)`,
      `Included services: ${includedServices.join(", ")}`,
      isDaily
        ? `Service location: ${business.location}`
        : `Location: ${trimmedLocation}`,
      !isDaily ? `Area: ${trimmedArea}` : "",
      !isDaily ? `Building or Flat No.: ${trimmedBuildingFlat}` : "",
      !isDaily ? `Parking Area: ${trimmedParking}` : "",
      preferredDate ? `Preferred date: ${preferredDate}` : "",
      preferredTime ? `Preferred time: ${preferredTime}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = whatsappLink(details);
    setPreparedMessage(details);
    setPreparedUrl(url);

    // Attempt to open WhatsApp directly; inline fallback link stays visible
    // even if a browser or popup blocker prevents opening a new tab.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function handleCopyMessage() {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const directWhatsappUrl = whatsappLink(
    "Hello CARWASH2HYD, I would like to enquire about your car wash services."
  );

  const brandPlaceholder =
    catalogStatus === "loading"
      ? "Loading car brands..."
      : catalogStatus === "empty"
      ? "No car brands available"
      : catalogStatus === "error"
      ? "Unable to load brands"
      : "Select car brand";

  const modelPlaceholder =
    catalogStatus === "loading"
      ? "Loading models..."
      : !carBrand
      ? "Select a car brand first"
      : availableModels.length === 0
      ? "No models found for this brand"
      : "Select car model";

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#c7d2dc] bg-[#e9eef2] px-5 py-20 text-[#263746] lg:px-10 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left info rail */}
        <Reveal className="lg:col-span-4 lg:pt-2">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#647789]">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#647789]" />
            06 / Booking
          </p>
          <h2 className="mt-3 text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#17232e] sm:text-[42px]">
            Book via WhatsApp
          </h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-[#263746]">
            Enter your vehicle, service, and booking details to prepare a
            complete WhatsApp message. We confirm scheduling directly with you.
          </p>

          <div className="mt-8 space-y-4 rounded-lg border border-[#c7d2dc] bg-white p-5 sm:p-6">
            <div className="border-b border-[#e9eef2] pb-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#647789]">
                Call / WhatsApp
              </p>
              <a
                href={business.phoneHref}
                className="mt-1.5 inline-block text-[19px] font-bold tabular-nums text-[#17232e] transition-colors hover:text-[#647789]"
              >
                +91 {business.phoneDisplay}
              </a>
            </div>

            <div className="border-b border-[#e9eef2] pb-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#647789]">
                Daily Car Wash location
              </p>
              <p className="mt-1 text-[14px] font-semibold text-[#17232e]">
                {business.location} (only)
              </p>
              <p className="mt-0.5 text-[12px] text-[#647789]">
                {business.dailyServiceDays} service days / month ·{" "}
                {business.weeklyHoliday} weekly off
              </p>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#647789]">
                On-Demand service coverage
              </p>
              <p className="mt-1 text-[13px] leading-[1.6] text-[#263746]">
                {business.doorstepAreas.join(" · ")}
              </p>
            </div>
          </div>

          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-md border border-[#647789] bg-white px-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#263746] transition-colors hover:border-[#263746] hover:bg-[#263746] hover:text-white sm:w-auto"
          >
            Chat directly on WhatsApp
            <span aria-hidden="true" className="ml-2">
              ↗
            </span>
          </a>
        </Reveal>

        {/* Right clean white booking form */}
        <Reveal delay={80} className="lg:col-span-8">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-lg border border-[#c7d2dc] bg-white p-6 shadow-[0_6px_22px_rgba(23,35,46,0.05)] sm:p-8 lg:p-10"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e9eef2] pb-5">
              <div>
                <h3 className="text-[24px] font-bold tracking-[-0.02em] text-[#17232e] sm:text-[26px]">
                  Booking details
                </h3>
                <p className="mt-1 text-[13px] text-[#647789]">
                  Fields marked * are required to prepare your WhatsApp message.
                </p>
              </div>
              <span className="rounded-md bg-[#e9eef2] px-2.5 py-1 text-[11px] font-semibold text-[#263746]">
                5 services included
              </span>
            </div>

            {selectionNotice && (
              <div
                role="status"
                className="mt-6 flex items-start justify-between gap-4 rounded-md border border-[#c7d2dc] border-l-[3px] border-l-[#647789] bg-[#f4f7f9] px-4 py-3 text-[13px] text-[#263746]"
              >
                <span>{selectionNotice}</span>
                <button
                  type="button"
                  onClick={clearNotice}
                  aria-label="Dismiss selection notice"
                  className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#647789] hover:text-[#17232e]"
                >
                  Clear
                </button>
              </div>
            )}

            {/* 01 — Customer details */}
            <div className="mt-7">
              <p className={groupHeadingClass}>01 — Customer details</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="customer-name" className={labelClass}>
                    Customer name *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="customer-phone" className={labelClass}>
                    Mobile number *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    autoComplete="tel-national"
                    pattern="[6-9][0-9]{9}"
                    title="Enter a valid 10-digit Indian mobile number"
                    value={phone}
                    onChange={(event) =>
                      setPhone(normalizePhoneInput(event.target.value))
                    }
                    placeholder="10-digit mobile number"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* 02 — Vehicle details */}
            <div className="mt-8">
              <p className={groupHeadingClass}>02 — Vehicle details</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="car-brand" className={labelClass}>
                    Car brand *
                  </label>
                  <select
                    id="car-brand"
                    required
                    disabled={catalogStatus !== "ready"}
                    aria-busy={catalogStatus === "loading"}
                    value={carBrand}
                    onChange={(event) => handleBrandChange(event.target.value)}
                    className={selectClass}
                  >
                    <option value="">{brandPlaceholder}</option>
                    {catalog.map((entry) => (
                      <option key={entry.brand} value={entry.brand}>
                        {entry.brand}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="car-model" className={labelClass}>
                    Car model *
                  </label>
                  <select
                    id="car-model"
                    required
                    disabled={
                      catalogStatus !== "ready" ||
                      !carBrand ||
                      availableModels.length === 0
                    }
                    value={carModel}
                    onChange={(event) => {
                      setCarModel(event.target.value);
                      setPreparedUrl("");
                      setFormError("");
                    }}
                    className={selectClass}
                  >
                    <option value="">{modelPlaceholder}</option>
                    {availableModels.map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {catalogStatus === "loading" && (
                <p role="status" className="mt-2.5 text-[12px] text-[#647789]">
                  Loading car brands and models...
                </p>
              )}

              {catalogStatus === "empty" && (
                <div
                  role="status"
                  className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#c7d2dc] bg-[#f4f7f9] px-4 py-3 text-[12px] text-[#263746]"
                >
                  <span>No car brands are currently available to select.</span>
                  <button
                    type="button"
                    onClick={handleRetryCatalog}
                    className="font-semibold uppercase tracking-[0.12em] text-[#17232e] underline underline-offset-4 hover:text-[#647789]"
                  >
                    Reload
                  </button>
                </div>
              )}

              {catalogStatus === "error" && (
                <div
                  role="alert"
                  className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#d8a7a7] bg-[#fdf4f4] px-4 py-3 text-[12px] text-[#7a2929]"
                >
                  <span>{catalogError}</span>
                  <button
                    type="button"
                    onClick={handleRetryCatalog}
                    className="shrink-0 font-semibold uppercase tracking-[0.12em] underline underline-offset-4"
                  >
                    Retry
                  </button>
                </div>
              )}
            </div>

            {/* 03 — Service selection */}
            <div className="mt-8">
              <p className={groupHeadingClass}>03 — Service selection</p>
              <fieldset>
                <legend className={labelClass}>Choose service *</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      {
                        value: "Daily Car Wash" as const,
                        subtitle: `Monthly membership · ${business.location} only`,
                      },
                      {
                        value: "On-Demand Car Wash" as const,
                        subtitle: "Fixed one-time price · Single visit",
                      },
                    ] as const
                  ).map((option) => {
                    const active = serviceMode === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`flex cursor-pointer items-start gap-3 rounded-md border px-4 py-3.5 transition-colors ${
                          active
                            ? "border-[#647789] bg-[#e9eef2]"
                            : "border-[#c7d2dc] bg-white hover:border-[#647789]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="service-mode"
                          value={option.value}
                          checked={active}
                          onChange={() => handleModeChange(option.value)}
                          className="mt-0.5 h-4 w-4 accent-[#647789]"
                        />
                        <span>
                          <span className="block text-[14px] font-bold leading-snug text-[#17232e]">
                            {option.value}
                          </span>
                          <span className="mt-0.5 block text-[12px] text-[#647789]">
                            {option.subtitle}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-5">
                <label htmlFor="vehicle-category" className={labelClass}>
                  {isDaily
                    ? "Vehicle category (monthly membership price) *"
                    : "Vehicle category (one-time fixed price) *"}
                </label>
                <select
                  id="vehicle-category"
                  required
                  value={vehicle}
                  onChange={(event) => {
                    setVehicle(event.target.value);
                    setPreparedUrl("");
                    setFormError("");
                  }}
                  className={selectClass}
                >
                  <option value="">Select your vehicle category</option>
                  {activePlans.map((plan) => (
                    <option key={plan.vehicle} value={plan.vehicle}>
                      {plan.vehicle} — {formatINR(plan.price)}{" "}
                      {isDaily ? "/ month" : "(one-time)"}
                    </option>
                  ))}
                </select>
                <p className="mt-2 rounded-md bg-[#f4f7f9] px-3.5 py-2.5 text-[12px] leading-[1.6] text-[#263746]">
                  <span className="font-semibold text-[#17232e]">
                    All 5 services included:
                  </span>{" "}
                  {includedServices.join(", ")}.
                  {isDaily
                    ? ` (${business.dailyServiceDays} service days/month · ${business.weeklyHoliday} weekly off.)`
                    : " (Fixed one-time price for a single visit.)"}
                </p>
              </div>
            </div>

            {/* 04 — Location / Address details */}
            <div className="mt-8">
              <p className={groupHeadingClass}>
                {isDaily ? "04 — Service location" : "04 — Doorstep address"}
              </p>

              {isDaily ? (
                <div className="rounded-md border border-[#c7d2dc] bg-[#f4f7f9] px-4 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#647789]">
                    Fixed service location
                  </p>
                  <p className="mt-1 text-[15px] font-bold text-[#17232e]">
                    {business.location}
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.55] text-[#263746]">
                    Daily Car Wash monthly membership is available at{" "}
                    {business.location} only.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="mb-4 text-[12px] leading-[1.6] text-[#647789]">
                    Enter your complete doorstep address below. All four fields
                    are required for On-Demand bookings.
                  </p>

                  {/* Exactly four separate manually entered text input fields */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="address-location" className={labelClass}>
                        Location *
                      </label>
                      <input
                        id="address-location"
                        name="location"
                        type="text"
                        required
                        autoComplete="off"
                        value={addressLocation}
                        onChange={(event) => {
                          setAddressLocation(event.target.value);
                          setPreparedUrl("");
                          setFormError("");
                        }}
                        placeholder="Enter your location"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="address-area" className={labelClass}>
                        Area *
                      </label>
                      <input
                        id="address-area"
                        name="area"
                        type="text"
                        required
                        autoComplete="off"
                        value={addressArea}
                        onChange={(event) => {
                          setAddressArea(event.target.value);
                          setPreparedUrl("");
                          setFormError("");
                        }}
                        placeholder="Enter your area"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="address-building-flat"
                        className={labelClass}
                      >
                        Building or Flat No. *
                      </label>
                      <input
                        id="address-building-flat"
                        name="buildingOrFlat"
                        type="text"
                        required
                        autoComplete="off"
                        value={addressBuildingFlat}
                        onChange={(event) => {
                          setAddressBuildingFlat(event.target.value);
                          setPreparedUrl("");
                          setFormError("");
                        }}
                        placeholder="Enter building or flat number"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="address-parking" className={labelClass}>
                        Parking Area *
                      </label>
                      <input
                        id="address-parking"
                        name="parkingArea"
                        type="text"
                        required
                        autoComplete="off"
                        value={addressParking}
                        onChange={(event) => {
                          setAddressParking(event.target.value);
                          setPreparedUrl("");
                          setFormError("");
                        }}
                        placeholder="Enter parking area details"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 05 — Preferred booking date & time */}
            <div className="mt-8">
              <p className={groupHeadingClass}>
                05 — Preferred booking date &amp; time{" "}
                <span className="font-normal normal-case tracking-normal text-[#647789]">
                  (optional)
                </span>
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="preferred-date" className={labelClass}>
                    Preferred booking date
                  </label>
                  <input
                    id="preferred-date"
                    type="date"
                    min={today || undefined}
                    value={preferredDate}
                    onChange={(event) => {
                      setPreferredDate(event.target.value);
                      setFormError("");
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="preferred-time" className={labelClass}>
                    Preferred booking time
                  </label>
                  <input
                    id="preferred-time"
                    type="time"
                    value={preferredTime}
                    onChange={(event) => setPreferredTime(event.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Live enquiry summary */}
            <div className="mt-8 rounded-md border border-[#c7d2dc] border-l-[3px] border-l-[#17232e] bg-[#f4f7f9] px-5 py-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#647789]">
                Booking summary
              </p>
              <dl className="mt-2.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {summaryItems.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#647789]">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-[13px] font-semibold text-[#17232e]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {formError && (
              <p
                role="alert"
                className="mt-5 rounded-md border border-[#d8a7a7] bg-[#fdf4f4] px-4 py-3 text-[13px] font-medium text-[#7a2929]"
              >
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 flex min-h-[54px] w-full items-center justify-center rounded-md border border-[#263746] bg-[#263746] px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.15em] text-white transition-colors hover:border-[#647789] hover:bg-[#647789] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17232e]"
            >
              Prepare &amp; Open WhatsApp
              <span aria-hidden="true" className="ml-2.5 text-[15px]">
                ↗
              </span>
            </button>

            {preparedUrl && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-md border border-[#647789] bg-[#f4f7f9] p-5"
              >
                <p className="text-[13px] font-semibold text-[#17232e]">
                  Your WhatsApp booking enquiry is ready.
                </p>
                <p className="mt-1 text-[12px] leading-[1.6] text-[#263746]">
                  If WhatsApp did not open automatically (for example due to a
                  popup blocker), use the direct link below or copy your message.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#263746] bg-[#263746] px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#647789] hover:bg-[#647789]"
                  >
                    Open WhatsApp enquiry ↗
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#c7d2dc] bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#263746] transition-colors hover:border-[#263746] hover:text-[#17232e]"
                  >
                    {copied ? "Message copied" : "Copy message"}
                  </button>
                </div>
              </div>
            )}

            <p className="mt-4 text-center text-[11px] leading-[1.6] text-[#647789]">
              This prepares a booking enquiry, not an instant confirmed
              appointment. CARWASH2HYD will respond directly to confirm details.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
