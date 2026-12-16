"use client";

import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { FounderBlock } from "@/components/FounderBlock";
import { useLanguage } from "@/app/context/LanguageContext";
import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Target,
  BarChart3,
  ShieldCheck,
  Zap,
  Calendar,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getCFERates, CFERate } from "@/lib/cfe-service";

export default function AssessmentClient() {
  const { t, language } = useLanguage();
  const [cfeRates, setCfeRates] = useState<CFERate[]>([]);

  // 6-Question Ungated 2027 Readiness State
  const [corridor, setCorridor] = useState("baja");
  const [headcount, setHeadcount] = useState("50-150");
  const [timeline, setTimeline] = useState("4-9m");
  const [nonFtaBom, setNonFtaBom] = useState("moderate");
  const [shifts, setShifts] = useState("2");
  const [priority, setPriority] = useState("control");

  useEffect(() => {
    getCFERates().then(setCfeRates);
  }, []);

  const evaluation = useMemo(() => {
    let model = "Unbundled Shelter Service + Direct Class A REIT Lease";
    let modelReason =
      "Balances a 60–90 day launch with 100% IP/operational control, open-book CFDI 4.0/IMSS pass-through, and pre-negotiated LFT Art. 41 exit portability.";

    if (headcount === "20-50" && (priority === "speed" || timeline === "under-4m")) {
      model = "Vetted Contract Manufacturing (CM / OEM Partner)";
      modelReason =
        "At 20–50 operators with an aggressive launch window, vetted contract manufacturing avoids fixed facility lease commitments and lets you validate Mexican unit economics immediately.";
    } else if (headcount === "400+" && priority === "sovereignty" && timeline === "9-18m") {
      model = "Dedicated Single-Client SPV or Standalone S.A. de C.V. + IMMEX";
      modelReason =
        "At 400+ headcount with a 9–18 month runway, establishing a ring-fenced entity maximizes long-term margin—while an unbundled shelter can still bridge your first 12 months.";
    }

    const corridorLabels: Record<string, { name: string; wageRange: string }> = {
      baja: { name: "Baja California Border (Tijuana / Mexicali)", wageRange: "$7.40–$8.50/hr" },
      monterrey: { name: "Monterrey / Saltillo Corridor", wageRange: "$5.50–$8.00/hr" },
      juarez: { name: "Ciudad Juárez / Reynosa", wageRange: "$7.20–$8.10/hr" },
      bajio: { name: "Bajío / Guadalajara / Hermosillo", wageRange: "$5.20–$6.50/hr" },
      compare: { name: "Multi-Corridor Shortlist (Top 3 Markets)", wageRange: "$5.20–$8.50/hr" },
    };

    const selectedCorridor = corridorLabels[corridor] || corridorLabels.baja;

    const tradeAlert =
      nonFtaBom === "high"
        ? "High priority: With >25% Asian/non-FTA BOM, standalone IMMEX triggers USMCA Art. 2.5 / Art. 63-A MFN duties (up to 50%). Pair IMMEX with PROSEC (0%–5%) or Rule 8 (0% under Heading 98.02) via vetted customs brokers."
        : nonFtaBom === "moderate"
        ? "Moderate exposure: Audit non-FTA sub-components for 2026 LIGIE tariff hikes (5%–50%) and confirm whether PROSEC registration reduces landed cost."
        : "Low non-FTA exposure: Focus on USMCA Certificate of Origin documentation and Regional Value Content (RVC) verification.";

    const shiftNote =
      shifts === "3"
        ? "24/6 multi-shift plants face the sharpest 2027 46-hour workweek squeeze (+4.3% effective hourly inflation + ~6% median wage hike). Plan 4-shift relief pools (grupos de relevo) and turnover retention early."
        : "Budget +10.3% combined 2027 labor buffer (~6% median production wage increase + 4.3% effective hourly impact from the Jan 1, 2027 46-hour cap) plus electronic timekeeping readiness.";

    const summary = `2027 Readiness Check: Corridor=${selectedCorridor.name} | Headcount=${headcount} | Timeline=${timeline} | Non-FTA BOM=${nonFtaBom} | Shifts=${shifts} | Priority=${priority} | Suggested Model=${model}. Requesting a 48-hour benchmark across 3–5 vetted providers.`;

    return {
      model,
      modelReason,
      selectedCorridor,
      tradeAlert,
      shiftNote,
      summary,
    };
  }, [corridor, headcount, timeline, nonFtaBom, shifts, priority]);

  const factors = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "15+ Corridor Site Fit",
      desc: "Compare Baja California, Monterrey, Saltillo, Juárez, Querétaro, Guadalajara, and Hermosillo against power, labor, and freight lanes.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "2027 Labor & Power Modeling",
      desc: t("assessment.costModelingDesc"),
      extra: cfeRates.length > 0 && (
        <div className="mt-3 bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider mb-2">
            <Zap className="w-3 h-3" /> {t("assessment.liveData")}
          </div>
          <div className="space-y-1">
            {cfeRates.map((r, idx) => (
              <div key={idx} className="flex justify-between text-xs">
                <span className="text-gray-500 dark:text-gray-400">{r.category.split(" ")[0]}</span>
                <span className="font-mono font-bold text-gray-900 dark:text-white">
                  ${r.rate} {r.currency}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      icon: <ClipboardCheck className="w-6 h-6" />,
      title: "Entry-Model Benchmarking",
      desc: "Neutral side-by-side comparison of Contract Manufacturing, Unbundled Shelter, Bundled Campus, and Standalone S.A. de C.V. models.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Vetted Provider Introductions",
      desc: "Direct introductions to audited shelter operators, industrial developers, and licensed Agentes Aduanales (IMMEX/PROSEC/Rule 8).",
    },
  ];

  return (
    <div className="pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[46vh] py-20 md:py-0 md:h-[52vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
            alt="Mexico Manufacturing Readiness Assessment"
            fill
            className="object-cover premium-image-filter"
            priority
          />
          <div className="absolute inset-0 bg-gray-900/55 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-gray-950/50 z-[1]" />
        </div>

        <div className="container mx-auto px-4 z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary-500/20 backdrop-blur-md px-4 py-2 rounded-full text-primary-200 text-xs sm:text-sm font-bold mb-5 border border-primary-500/30">
              <ClipboardCheck className="w-4 h-4" />
              Ungated 6-Question 2027 Readiness Check
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-5">
              2027 Mexico Manufacturing <span className="text-primary-400">Readiness Assessment</span>
            </h1>
            <p className="text-base sm:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
              Answer 6 executive questions before committing capital—get an instant entry-model recommendation, 2027 46-hour labor buffer, and non-FTA tariff check with zero email wall.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-8 md:-mt-14 relative z-20 space-y-16">
        {/* Interactive 6-Question Assessment + Instant Output */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 6 Questions Panel */}
          <div className="lg:col-span-7 bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-200 dark:border-gray-800 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                6 Questions to Answer Before Manufacturing in Mexico
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Adjust each parameter to benchmark your 2027 operational fit instantaneously.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="q-corridor" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  1. Target Mexico Corridor
                </label>
                <select
                  id="q-corridor"
                  value={corridor}
                  onChange={(e) => setCorridor(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white"
                >
                  <option value="baja">Baja California (Tijuana / Mexicali)</option>
                  <option value="monterrey">Monterrey / Saltillo</option>
                  <option value="juarez">Ciudad Juárez / Reynosa</option>
                  <option value="bajio">Bajío / Guadalajara / Hermosillo</option>
                  <option value="compare">Compare Top 3 Markets</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="q-headcount" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  2. Projected Direct Headcount
                </label>
                <select
                  id="q-headcount"
                  value={headcount}
                  onChange={(e) => setHeadcount(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white"
                >
                  <option value="20-50">20 – 50 operators</option>
                  <option value="50-150">50 – 150 operators</option>
                  <option value="150-400">150 – 400 operators</option>
                  <option value="400+">400+ operators</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="q-timeline" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  3. Target Launch Window
                </label>
                <select
                  id="q-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white"
                >
                  <option value="under-4m">Under 4 months (Urgent)</option>
                  <option value="4-9m">4 – 9 months</option>
                  <option value="9-18m">9 – 18 months</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="q-bom" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  4. Asian / Non-FTA Input BOM
                </label>
                <select
                  id="q-bom"
                  value={nonFtaBom}
                  onChange={(e) => setNonFtaBom(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white"
                >
                  <option value="high">High (&gt;25% China/Asia/Non-FTA)</option>
                  <option value="moderate">Moderate (10% – 25%)</option>
                  <option value="low">Low (&lt;10% / Mostly USMCA)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="q-shifts" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  5. Planned Shift Structure (2027)
                </label>
                <select
                  id="q-shifts"
                  value={shifts}
                  onChange={(e) => setShifts(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white"
                >
                  <option value="1">1 Shift</option>
                  <option value="2">2 Shifts</option>
                  <option value="3">3 Shifts (24/6 Continuous)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="q-priority" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  6. Primary Executive Priority
                </label>
                <select
                  id="q-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white"
                >
                  <option value="control">Full IP &amp; Quality Control + Speed</option>
                  <option value="speed">Lowest CapEx / Fastest Launch</option>
                  <option value="sovereignty">Standalone Entity &amp; Exit Sovereignty</option>
                </select>
              </div>
            </div>

            {/* Instant Result Card */}
            <div className="rounded-2xl bg-gray-950 text-gray-100 p-6 border border-primary-500/30 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-400">
                  Instant 2027 Recommendation
                </span>
                <span className="text-xs text-gray-400">
                  Corridor Benchmark: <strong className="text-white">{evaluation.selectedCorridor.wageRange}</strong>
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">{evaluation.model}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{evaluation.modelReason}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3.5 rounded-xl bg-gray-900 border border-gray-800 space-y-1">
                  <div className="font-bold text-amber-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> 2027 Workweek &amp; Turnover Buffer
                  </div>
                  <p className="text-gray-300 leading-relaxed">{evaluation.shiftNote}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-900 border border-gray-800 space-y-1">
                  <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> 2026–2027 Trade &amp; Tariff Check
                  </div>
                  <p className="text-gray-300 leading-relaxed">{evaluation.tradeAlert}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://calendly.com/denisse-nearshorenavigator/30min?utm_source=assessment_instant_result&utm_campaign=2027_readiness"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (typeof window !== "undefined" && (window as any).gtag) {
                      (window as any).gtag("event", "click_calendly", {
                        event_category: "lead_generation",
                        event_label: "assessment_instant_result",
                      });
                    }
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-xs sm:text-sm font-bold transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book 30-Min Review with Denisse</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href={`/${language}/tools/mexico-40-hour-workweek-calculator`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold transition-all"
                >
                  Model 46h/40h Costs &rarr;
                </Link>
                <Link
                  href={`/${language}/insights/prosec-regla-octava-mexico-tariff-strategy-2026-2027`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold transition-all"
                >
                  PROSEC &amp; Rule 8 Guide &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Pre-populated LeadForm */}
          <div className="lg:col-span-5">
            <LeadForm
              title="Request Your 48-Hour 2027 Proposal Benchmark"
              subtitle="Your 6 answers are pre-loaded below. Receive an NDA-protected comparison across 3–5 vetted shelter, contract manufacturing, and real estate providers."
              source="readiness_assessment_2027"
              defaultMessage={evaluation.summary}
              className="shadow-2xl"
            />
          </div>
        </section>

        {/* Supporting Factors */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white text-center">
            What Your Independent Advisory Review Covers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {factors.map((factor, i) => (
              <div
                key={i}
                className="glass-card p-6 border border-gray-100 dark:border-gray-800"
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
                  {factor.icon}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{factor.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{factor.desc}</p>
                {factor.extra}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center max-w-3xl mx-auto">
            Nearshore Navigator evaluates sites and market-entry models and introduces vetted third-party providers. We do not own facilities, act as employer of record, hold IMMEX/PROSEC permits, or provide legal, tax, accounting, or customs-brokerage advice. Estimates should be verified in independent due diligence.
          </p>
        </section>

        {/* Authority Block */}
        <FounderBlock />
      </div>
    </div>
  );
}
