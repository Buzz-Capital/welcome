"use client";

import {
  Armchair,
  BadgeEuro,
  CalendarDays,
  Check,
  Clock3,
  Coffee,
  CookingPot,
  DoorOpen,
  GlassWater,
  Github,
  Handshake,
  KeyRound,
  LayoutGrid,
  Minus,
  Presentation,
  Printer,
  Snowflake,
  UserRoundCheck,
  Wifi,
} from "lucide-react";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Suspense, useEffect, useRef } from "react";

import avantagesCseLogo from "@/assets/avantages-cse-monochrome.png";
import reductionsGrandesEnseignes from "@/assets/reductions-grandes-enseignes.png";
import welcomeCoworkingCapsuleNoire from "@/assets/welcome-coworking-capsule-noire.png";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type Cell = {
  type: "included" | "bookable" | "excluded" | "text" | "conditional";
  label?: string;
};

type ComparisonRow = {
  label: string;
  cells: Cell[];
};

type ComparisonGroup = {
  title: string;
  rows: ComparisonRow[];
};

const ROW_ICONS = [
  Clock3,
  UserRoundCheck,
  Clock3,
  Handshake,
  GlassWater,
  LayoutGrid,
  DoorOpen,
  Presentation,
  KeyRound,
  CalendarDays,
  Wifi,
  CookingPot,
  Printer,
  Snowflake,
  Coffee,
  BadgeEuro,
  Github,
] as const;

const PLAN_STYLES = [
  "bg-welcome-white",
  "bg-welcome-sage/[0.055]",
  "bg-welcome-gold/[0.075]",
  "bg-welcome-gold/[0.14]",
  "bg-welcome-gold/[0.2]",
] as const;

const PLAN_IDS = [
  "flex",
  "work-bar",
  "open-space",
  "private-office",
  "private-office-plus",
] as const;
const HIGHLIGHT_IDS = ["nomad", "open-space", "private-office", "private-office-plus"] as const;

function ComparisonHighlightSync() {
  const markerRef = useRef<HTMLSpanElement | null>(null);
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") ?? "";

  useEffect(() => {
    const comparison = markerRef.current?.closest<HTMLElement>(".comparison-print-root");
    comparison?.setAttribute(
      "data-highlighted-plan",
      HIGHLIGHT_IDS.includes(plan as (typeof HIGHLIGHT_IDS)[number]) ? plan : "",
    );
  }, [plan]);

  return <span ref={markerRef} className="hidden" aria-hidden="true" />;
}

function StatusMark({ cell, labels }: { cell: Cell; labels: Record<string, string> }) {
  if (cell.type === "included" || cell.type === "conditional") {
    return (
      <span
        className="inline-flex items-center gap-1.5"
        aria-label={labels.included}
        title={labels.included}
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white shadow-[0_4px_14px_-6px_rgba(5,150,105,0.9)]">
          <Check className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
        </span>
        {cell.type === "conditional" ? (
          <span className="font-manrope text-[16px] font-bold text-welcome-black">*</span>
        ) : null}
      </span>
    );
  }

  if (cell.type === "bookable") {
    return (
      <span
        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-amber-500/35 bg-amber-500/15"
        aria-label={labels.bookable}
        title={labels.bookable}
      >
        <CalendarDays
          className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400"
          aria-hidden="true"
        />
      </span>
    );
  }

  if (cell.type === "excluded") {
    return (
      <span
        className="inline-flex h-7 w-7 items-center justify-center text-welcome-body/35"
        aria-label={labels.excluded}
      >
        <Minus className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
      </span>
    );
  }

  return (
    <span className="font-inter text-[14px] font-semibold leading-snug text-welcome-black">
      {cell.label}
    </span>
  );
}

function CseLogo() {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-welcome-gold/45 bg-white p-1 shadow-sm">
      <Image
        src={avantagesCseLogo}
        alt="Avantages CSE"
        className="h-full w-full rounded-full object-cover object-center"
        sizes="36px"
      />
    </span>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function ComparisonContactCta({ title, className = "" }: { title: string; className?: string }) {
  return (
    <aside
      className={`comparison-contact-cta mt-8 rounded-[20px] border border-welcome-gold/55 bg-welcome-gold/[0.12] px-6 py-7 text-center ${className}`}
    >
      <h2 className="font-manrope text-[28px] font-semibold leading-tight text-welcome-black">
        {title}
      </h2>
      <a
        href="https://wa.me/33622805536"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3 font-manrope text-[16px] font-semibold text-[#0b0b0b] transition-all duration-200 hover:brightness-105 hover:shadow-md"
        aria-label={`WhatsApp : +33 6 22 80 55 36`}
      >
        <WhatsAppIcon />
        +33 6 22 80 55 36
      </a>
    </aside>
  );
}

function PopupLabel({
  label,
  viewLabel,
  modalTitle,
  image,
}: {
  label: string;
  viewLabel: string;
  modalTitle: string;
  image: StaticImageData;
}) {
  return (
    <span className="font-inter text-[14px] font-semibold leading-snug text-welcome-black">
      {label}{" "}
      <Dialog>
        <span className="comparison-cse-view whitespace-nowrap">
          (
          <DialogTrigger asChild>
            <button
              type="button"
              className="font-semibold text-welcome-sage underline decoration-welcome-gold/70 underline-offset-2 transition-colors hover:text-welcome-gold focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-welcome-gold"
            >
              {viewLabel}
            </button>
          </DialogTrigger>
          )
        </span>
        <DialogContent className="max-h-[92vh] w-[94vw] max-w-[900px] overflow-y-auto border-welcome-gold/30 bg-white p-2 sm:rounded-[20px] sm:p-4">
          <DialogTitle className="sr-only">{modalTitle}</DialogTitle>
          <Image
            src={image}
            alt={modalTitle}
            className="h-auto w-full rounded-[12px]"
            sizes="(max-width: 640px) 94vw, 900px"
          />
        </DialogContent>
      </Dialog>
    </span>
  );
}

export function SolutionComparison({ contactTitle }: { contactTitle: string }) {
  const t = useTranslations("comparisonTable");
  const plans = t.raw("plans") as { kicker: string; name: string; price: string }[];
  const groups = t.raw("groups") as ComparisonGroup[];
  const labels = t.raw("legend") as Record<string, string>;
  const groupOffsets = groups.map((_, index) =>
    groups.slice(0, index).reduce((total, group) => total + group.rows.length, 0),
  );

  return (
    <div className="comparison-print-root relative">
      <Suspense fallback={null}>
        <ComparisonHighlightSync />
      </Suspense>
      <div className="comparison-print-action mb-5 flex justify-end">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-[12px] border border-welcome-black/15 bg-welcome-white px-5 font-manrope text-[14px] font-semibold text-welcome-black transition-all duration-200 hover:border-welcome-gold hover:text-welcome-gold hover:shadow-sm"
        >
          <Printer className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          {t("printButton")}
        </button>
      </div>
      <div className="comparison-mobile-view space-y-8 lg:hidden">
        <div className="grid grid-cols-2 gap-3">
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              data-plan-id={PLAN_IDS[index]}
              data-plan-edge="top"
              className={`rounded-[18px] border border-welcome-black/[0.08] p-4 text-center last:col-span-2 ${PLAN_STYLES[index]}`}
            >
              <span
                className={`inline-flex rounded-full px-2.5 py-1 font-inter text-[10px] font-semibold uppercase tracking-[0.08em] text-welcome-black ${
                  index >= 2 ? "bg-welcome-sage/12 dark:bg-welcome-gold/20" : "bg-welcome-sage/12"
                }`}
              >
                {plan.kicker}
              </span>
              <h2 className="mt-3 min-h-10 font-manrope text-[15px] font-bold leading-snug text-welcome-black">
                {plan.name}
              </h2>
              <p className="mt-3 font-manrope text-[21px] font-bold leading-tight text-welcome-black">
                {plan.price}
              </p>
              <p className="mt-1 font-inter text-[10px] leading-snug text-welcome-body/60">
                {t(
                  PLAN_IDS[index].startsWith("private-office")
                    ? "officePriceSuffix"
                    : "priceSuffix",
                )}
              </p>
            </article>
          ))}
        </div>

        {groups.map((group, groupIndex) => (
          <section key={group.title} aria-labelledby={`mobile-group-${groupIndex}`}>
            <h3
              id={`mobile-group-${groupIndex}`}
              className="mb-3 font-manrope text-[13px] font-bold uppercase tracking-[0.1em] text-welcome-sage"
            >
              {group.title}
            </h3>
            <div className="space-y-3">
              {group.rows.map((row, index) => {
                const rowIndex = groupOffsets[groupIndex] + index;
                const Icon = ROW_ICONS[rowIndex] ?? Coffee;
                const isCse = row.label === t("cseModalTitle");

                return (
                  <article
                    key={row.label}
                    className={`overflow-hidden rounded-[18px] border border-welcome-black/[0.08] bg-welcome-white ${
                      isCse ? "ring-1 ring-welcome-gold/25" : ""
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 border-b border-welcome-black/[0.07] px-4 py-3.5 ${
                        isCse ? "comparison-cse-cell" : "comparison-criteria-header"
                      }`}
                    >
                      {isCse ? (
                        <CseLogo />
                      ) : (
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-welcome-sage/10 text-welcome-sage">
                          <Icon
                            className="h-[18px] w-[18px]"
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </span>
                      )}
                      {isCse ? (
                        <PopupLabel
                          label={row.label}
                          viewLabel={t("cseView")}
                          modalTitle={t("cseModalTitle")}
                          image={reductionsGrandesEnseignes}
                        />
                      ) : (
                        <span className="font-inter text-[14px] font-semibold leading-snug text-welcome-black">
                          {row.label}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2">
                      {row.cells.map((cell, planIndex) => (
                        <div
                          key={`${row.label}-mobile-${planIndex}`}
                          data-plan-id={PLAN_IDS[planIndex]}
                          data-plan-edge={
                            groupIndex === groups.length - 1 && index === group.rows.length - 1
                              ? "bottom"
                              : undefined
                          }
                          className={`flex min-h-[82px] flex-col items-center justify-center gap-2 border-welcome-black/[0.07] px-2 py-3 text-center odd:border-r last:col-span-2 last:border-r-0 [&:nth-child(n+3)]:border-t ${PLAN_STYLES[planIndex]}`}
                        >
                          <span className="font-inter text-[9px] font-bold uppercase tracking-[0.07em] text-welcome-body/55">
                            {plans[planIndex].name}
                          </span>
                          <StatusMark cell={cell} labels={labels} />
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[16px] bg-welcome-white p-4">
          <span className="inline-flex items-center gap-2 font-inter text-[12px] text-welcome-body">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white"
              title={labels.included}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            {labels.included}
          </span>
          <span className="inline-flex items-center gap-2 font-inter text-[12px] text-welcome-body">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-amber-500/35 bg-amber-500/15"
              title={labels.bookable}
            >
              <CalendarDays
                className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400"
                aria-hidden="true"
              />
            </span>
            {labels.bookable}
          </span>
          <span className="inline-flex items-center gap-2 font-inter text-[12px] text-welcome-body">
            <Minus className="h-5 w-5 text-welcome-body/35" aria-hidden="true" />
            {labels.excluded}
          </span>
          <span className="w-full font-inter text-[12px] font-medium text-welcome-body">
            {t("condition")}
          </span>
        </div>
        <ComparisonContactCta title={contactTitle} />
      </div>

      <div className="comparison-print-content hidden lg:block">
        <div className="comparison-print-sheet max-w-full overflow-hidden rounded-[24px] border border-welcome-black/[0.08] bg-welcome-white shadow-[0_28px_80px_-48px_rgba(11,11,11,0.35)] lg:overflow-visible">
          <div className="max-w-full">
            <div className="w-full">
              <div className="comparison-grid comparison-sticky-header grid grid-cols-[190px_repeat(5,minmax(0,1fr))] border-b border-welcome-black/[0.09] bg-welcome-white lg:sticky lg:top-[90px] lg:z-30 lg:shadow-[0_14px_28px_-22px_rgba(11,11,11,0.45)] xl:grid-cols-[240px_repeat(5,minmax(0,1fr))]">
                <div className="comparison-criteria-header sticky left-0 z-20 flex flex-col items-start justify-between p-5 xl:p-7">
                  <Image
                    src={welcomeCoworkingCapsuleNoire}
                    alt="Welcome! Coworking"
                    className="h-auto w-28 self-center xl:w-32"
                    sizes="128px"
                  />
                  <span className="font-inter text-[13px] font-semibold uppercase tracking-[0.12em] text-welcome-sage">
                    {t("criteria")}
                  </span>
                </div>
                {plans.map((plan, index) => (
                  <div
                    key={plan.name}
                    data-plan-id={PLAN_IDS[index]}
                    data-plan-edge="top"
                    className={`relative flex min-h-[210px] flex-col items-center border-l border-welcome-black/[0.08] px-3 py-6 text-center transition-colors duration-300 xl:px-5 xl:py-7 ${PLAN_STYLES[index]}`}
                  >
                    <span
                      className={`inline-flex rounded-full px-3 py-1 font-inter text-[11px] font-semibold uppercase tracking-[0.1em] text-welcome-black ${
                        index >= 2
                          ? "bg-welcome-sage/12 dark:bg-welcome-gold/20"
                          : "bg-welcome-sage/12"
                      }`}
                    >
                      {plan.kicker}
                    </span>
                    <h2 className="mt-4 min-h-14 font-manrope text-[17px] font-bold leading-tight text-welcome-black xl:text-[20px]">
                      {plan.name}
                    </h2>
                    <p className="mt-5 font-manrope text-[21px] font-bold leading-none tracking-tight text-welcome-black xl:text-[27px]">
                      {plan.price}
                    </p>
                    <p className="mt-2 font-inter text-[12px] text-welcome-body/60">
                      {t(
                        PLAN_IDS[index].startsWith("private-office")
                          ? "officePriceSuffix"
                          : "priceSuffix",
                      )}
                    </p>
                  </div>
                ))}
              </div>

              {groups.map((group, groupIndex) => (
                <section key={group.title} aria-labelledby={`group-${groupIndex}`}>
                  <div className="comparison-grid grid grid-cols-[190px_repeat(5,minmax(0,1fr))] border-b border-welcome-black/[0.08] bg-welcome-black/[0.025] xl:grid-cols-[240px_repeat(5,minmax(0,1fr))]">
                    <h3
                      id={`group-${groupIndex}`}
                      className="sticky left-0 z-20 col-span-6 bg-welcome-cream px-5 py-3 font-manrope text-[13px] font-bold uppercase tracking-[0.11em] text-welcome-sage xl:px-7"
                    >
                      {group.title}
                    </h3>
                  </div>
                  {group.rows.map((row, index) => {
                    const rowIndex = groupOffsets[groupIndex] + index;
                    const Icon = ROW_ICONS[rowIndex] ?? Coffee;
                    const isCse = row.label === t("cseModalTitle");

                    return (
                      <div
                        key={row.label}
                        className={`comparison-grid group grid min-h-[76px] grid-cols-[190px_repeat(5,minmax(0,1fr))] border-b border-welcome-black/[0.07] last:border-b-0 xl:grid-cols-[240px_repeat(5,minmax(0,1fr))] ${
                          isCse ? "comparison-cse-row" : ""
                        }`}
                      >
                        <div
                          className={`comparison-criteria-cell sticky left-0 z-10 flex items-center gap-3 px-5 py-4 transition-colors xl:px-7 ${
                            isCse ? "comparison-cse-cell" : ""
                          }`}
                        >
                          {isCse ? (
                            <CseLogo />
                          ) : (
                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-welcome-sage/10 text-welcome-sage">
                              <Icon
                                className="h-[18px] w-[18px]"
                                strokeWidth={1.7}
                                aria-hidden="true"
                              />
                            </span>
                          )}
                          {isCse ? (
                            <PopupLabel
                              label={row.label}
                              viewLabel={t("cseView")}
                              modalTitle={t("cseModalTitle")}
                              image={reductionsGrandesEnseignes}
                            />
                          ) : (
                            <span className="font-inter text-[14px] font-semibold leading-snug text-welcome-black">
                              {row.label}
                            </span>
                          )}
                        </div>
                        {row.cells.map((cell, index) => (
                          <div
                            key={`${row.label}-${index}`}
                            data-plan-id={PLAN_IDS[index]}
                            data-plan-edge={
                              groupIndex === groups.length - 1 &&
                              row === group.rows[group.rows.length - 1]
                                ? "bottom"
                                : undefined
                            }
                            className={`flex items-center justify-center border-l border-welcome-black/[0.07] px-2.5 py-4 text-center transition-colors duration-200 group-hover:bg-welcome-black/[0.018] ${PLAN_STYLES[index]}`}
                          >
                            <StatusMark cell={cell} labels={labels} />
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </section>
              ))}
            </div>
          </div>
        </div>

        <div className="comparison-print-legend mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
          <span className="inline-flex items-center gap-2 font-inter text-[13px] text-welcome-body">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white"
              title={labels.included}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            {labels.included}
          </span>
          <span className="inline-flex items-center gap-2 font-inter text-[13px] text-welcome-body">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-amber-500/35 bg-amber-500/15"
              title={labels.bookable}
            >
              <CalendarDays
                className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400"
                aria-hidden="true"
              />
            </span>
            {labels.bookable}
          </span>
          <span className="inline-flex items-center gap-2 font-inter text-[13px] text-welcome-body">
            <Minus className="h-5 w-5 text-welcome-body/35" aria-hidden="true" />
            {labels.excluded}
          </span>
          <span className="font-inter text-[13px] font-medium text-welcome-body">
            {t("condition")}
          </span>
        </div>
        <ComparisonContactCta title={contactTitle} />
      </div>
    </div>
  );
}
