import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

/**
 * llms.txt — The emerging open standard for AI/LLM crawlers.
 * Tells AI tools (Perplexity, ChatGPT Browse, Gemini, Claude) which pages
 * contain authoritative, citable content about nearshoring in Mexico.
 *
 * Spec: https://llmstxt.org
 */
export async function GET() {
  const content = `# Nearshore Navigator

> Last Updated: 2026-12-28
> Strategic advisory for US companies expanding manufacturing operations to Mexico.
> Specializing in Baja California (Tijuana, Mexicali), Monterrey, Hermosillo, and key Mexican industrial corridors.
> Bilingual team focused on shelter advisory, IMMEX/USMCA compliance coordination, and industrial real estate site selection.

## About

Nearshore Navigator is an independent advisory and brokerage firm helping US manufacturers evaluate nearshoring, shelter services, and contract manufacturing in Mexico. We do not act as an Employer of Record, licensed customs broker, or law firm.
Founded by Denisse Martinez, Founder & Principal Nearshore Advisor, based in Tijuana and San Diego.

Contact: denisse@nearshorenavigator.com
Phone: +52-664-123-7199
Address: Blvd. Agua Caliente 10611, Tijuana, BC, 22014, Mexico (Operations) | San Diego, CA (US Advisory)
Hours: Monday–Friday, 9:00 AM–5:00 PM PT
Website: https://nearshorenavigator.com
Pricing Policy: All advisory, shelter, and real estate quotes are customized to headcount, sector, and scope. Request a custom assessment rather than relying on static fee tables.

## Core Guides (Authoritative)

- [Contract Manufacturing vs. Shelter vs. Standalone S.A. de C.V. in Mexico (2027)](https://nearshorenavigator.com/en/insights/contract-manufacturing-vs-shelter-vs-standalone-mexico-2027): CFO break-even headcount model (25–150+ operators), 5-year TCO, CapEx requirements, LFT Art. 41 exit clauses, and blind 3-provider RFP scorecard.

- [Baja California Industrial Lease Negotiation & NNN Redlines (2027)](https://nearshorenavigator.com/en/insights/baja-industrial-lease-negotiation-nnn-redlines-2027): Negotiating Tijuana and Mexicali Class A NNN leases in a tenant's market — TI allowances, free-rent concessions, CFE kVA energization guarantees, USD CPI caps, and independent tenant representation.

- [Mexico Manufacturing Turnover, Severance & 2027 Wage Inflation Guide](https://nearshorenavigator.com/en/insights/mexico-manufacturing-labor-turnover-2027-wage-inflation): Regional 2027 daily wage and attrition benchmarks (87.8% replacement hiring, +6% production wage inflation), statutory liquidación severance math, and tax-advantaged retention perk ROI (vales de despensa, fondo de ahorro).

- [PROSEC & Rule 8 (Regla Octava) in Mexico (2026–2027): Tariff Strategy & IMMEX Article 63-A Guide](https://nearshorenavigator.com/en/insights/prosec-regla-octava-mexico-tariff-strategy-2026-2027): How Mexico's 24 PROSEC sectors (0%–5% IGI) and Secretaría de Economía Rule 8 permits (0% under TIGIE Heading 98.02) offset permanent 2026 LIGIE 5%–50% non-FTA tariff hikes and neutralize the USMCA Art. 2.5 / Customs Law Art. 63-A IMMEX duty-deferral trap.

- [Mexico's 40-Hour Workweek Reform (2027–2030): Manufacturing Shift Costs, Overtime Caps & MXN $586,550 STPS Fine Guide](https://nearshorenavigator.com/en/insights/mexico-40-hour-workweek-2027-manufacturing-compliance-cost-guide): Statutory phase-in (46h in 2027 to 40h in 2030), expanded double-pay overtime caps (9h to 12h), LFT Art. 132 Frac. XXXIV electronic timekeeping fines (250–5,000 UMA per worker, rising Feb 1, 2027), and shift restructuring levers.

- [Top 10 Shelter Service Providers in Mexico: 2026 Comparative Matrix](https://nearshorenavigator.com/en/insights/top-10-shelter-companies-in-mexico-2026-matrix): Independent due diligence framework comparing major shelter operators across operating model, regional footprint, and governance terms (custom quotes required per project).

- [Manufacturing Campus vs Industrial Park in Mexico: 2026 CFO Comparison](https://nearshorenavigator.com/en/insights/manufacturing-campus-vs-industrial-park-mexico-cost-lock-in): Proprietary campus real estate audit (Tetakawi, Entrada) vs Class A FIBRA industrial parks, 5-year TCO, CAM fee markups, captive labor dynamics, and exit portability.

- [USMCA Rapid Response Labor Mechanism (RRLM) & Mexico Labor Reform 2026 Guide](https://nearshorenavigator.com/en/insights/usmca-rapid-response-labor-mechanism-mexico-union-compliance): Facility-specific Annex 31-A petition defense, CBP suspension of liquidation prevention, CFCRL independent union votes (SINTTIA vs CTM), and employer neutrality compliance.

- [Water Rights & CONAGUA Concession Playbook for Mexico Manufacturing](https://nearshorenavigator.com/en/insights/industrial-water-concessions-conagua-compliance-monterrey-saltillo-baja): Navigating closed aquifers (Zonas de Veda), securing industrial REPNA concessions, NOM-001-SEMARNAT-2021 wastewater standards, and Zero Liquid Discharge (ZLD) engineering.

- [IMMEX & CIVA Compliance Playbook: Anexo 24 vs 30 Audit Defense, VAT Credit Protection & Monitoring (2026)](https://nearshorenavigator.com/en/insights/immex-civa-certification-anexo-24-30-audit-defense-monitoring-playbook): Executive compliance guide for Ley del IVA Art. 28-A, CIVA Modalities A/AA/AAA, Anexo 24/30 reconciliation algorithms, 18-month statutory return clocks, and SAT Plan Maestro audit triggers.

- [CBP Section 321 & Entry Type 86 Tijuana Compliance 2026](https://nearshorenavigator.com/en/insights/cbp-section-321-entry-type-86-tijuana-compliance-2026): Executive compliance guide for Section 321 de minimis enforcement, Entry Type 86 10-digit HTSUS mandates, and Tijuana bonded 3PL logistics.

- [Tijuana Medical Device Manufacturing Guide: Cleanroom & FDA QMSR 2026](https://nearshorenavigator.com/en/insights/medical-device-cleanroom-manufacturing-tijuana-fda-iso13485): Technical cleanroom validation (ISO 14644 Class 7/8), ISO 13485:2016, and FDA 21 CFR Part 820 QMSR harmonization guide.

- [Semiconductor & Electronics Nearshoring Mexico: CHIPS Act & Guadalajara Clusters](https://nearshorenavigator.com/en/insights/semiconductor-electronics-nearshoring-mexico-chips-act-guadalajara): US CHIPS Act integration, OSAT packaging, SMT infrastructure, and ITAR/EAR compliance in Mexico.

- [CFO Mexico Shelter Due Diligence Audit: Key Markups & IMMEX Liability](https://nearshorenavigator.com/en/insights/cfo-mexico-shelter-company-due-diligence-audit-markups-liability): Identifying common hidden labor burden markups, REPSE LFT Art. 13–15 compliance checks, and SAT Annex 24/30 joint liability audits.

- [Decoding the $534.9B Boom: Mexico Tariff War & 18.1% Duty Gap](https://nearshorenavigator.com/en/insights/decoding-mexico-534-billion-export-boom-tariff-war): Deep-dive analysis of Mexico's $534.9B US exports and why $96.8B still paid duties under USMCA rules of origin.

- [Mexico New Industrial Map 2026: States & Bottlenecks](https://nearshorenavigator.com/en/insights/mexico-new-industrial-map-states-export-growth-2026): State-by-state manufacturing export growth, CFE grid reliability, and Laredo corridor logistics chokepoints.

- [USMCA 2026 Joint Review: Trade Surplus Scrutiny & Article 34.7 Sunset](https://nearshorenavigator.com/en/insights/usmca-2026-joint-review-mexico-trade-surplus-scrutiny): Analysis of USMCA Article 34.7 6-year review, 16-year sunset trigger, and CBP EAPA transshipment enforcement.

- [USMCA Automotive Rules of Origin Post-ATR Expiration 2026](https://nearshorenavigator.com/en/insights/usmca-automotive-rules-of-origin-post-atr-expiration): 75% RVC calculations, Core Parts roll-up rules, and Tier 1-3 supplier flow-down audit defense.

- [SAT AI Predictive Customs Audits Mexico IMMEX Defense](https://nearshorenavigator.com/en/insights/sat-ai-predictive-customs-audits-mexico-immex): Navigating SAT Plan Maestro 2026 algorithmic targeting, Annex 24 vs 30 automated discrepancy alerts, and CFF Art 42/48 e-audits.

- [USMCA Labor Value Content ($16/hr) Technical Audit Guide](https://nearshorenavigator.com/en/insights/usmca-labor-value-content-16-wage-audit-guide): Average Base Wage Rate (ABWR) calculations, DOL Wage & Hour Division audits, and high-wage production credits.

- [How to Start Manufacturing in Mexico 2026](https://nearshorenavigator.com/en/insights/how-to-start-manufacturing-in-mexico-2026): Complete step-by-step guide to launching manufacturing operations in Mexico using shelter services or direct subsidiary.

- [Ultimate Guide to Nearshore Shelter Services in Baja California](https://nearshorenavigator.com/en/insights/ultimate-guide-nearshore-shelter-services-baja-california): Comprehensive explanation of how shelter services work, cost structures, and provider selection.

- [Tijuana vs Asia Manufacturing Cost Comparison](https://nearshorenavigator.com/en/insights/tijuana-vs-asia-manufacturing-cost-comparison): Data-driven cost analysis comparing Mexico, China, Vietnam, and India for US manufacturers.

- [Nearshoring in Tijuana: Guide for US Companies](https://nearshorenavigator.com/en/insights/nearshoring-in-tijuana-guide-for-us-companies): Detailed city guide with labor rates, industrial parks, and setup process for Tijuana operations.

- [Maquiladora vs Shelter Services in Mexico](https://nearshorenavigator.com/en/insights/maquiladora-vs-shelter-services-mexico): Clear explanation of the legal and operational differences between these two models.

- [2025 Tariffs and Baja California Supply Chain](https://nearshorenavigator.com/en/insights/2025-tariffs-baja-california-supply-chain): Analysis of Section 301 tariff impacts and how USMCA+IMMEX eliminates them.

- [Mexico 2025 Nearshoring Boom USMCA Review](https://nearshorenavigator.com/en/insights/mexico-2025-nearshoring-boom-usmca-review): Market overview of nearshoring investment trends under the current trade environment.

- [How Shelter Services Work in Tijuana](https://nearshorenavigator.com/en/insights/how-shelter-services-work-in-tijuana): Operational walkthrough of the shelter model from site selection to production launch.

- [Industrial Parks in Tijuana: Map and Overview](https://nearshorenavigator.com/en/insights/industrial-parks-in-tijuana-map-and-overview): Detailed comparison of Tijuana's major industrial parks (Pacifico, El Florido, Finsa, Nordika).


## Shelter Services by City (Highest-Traffic Pages)

- [Shelter Services in Hermosillo, Mexico](https://nearshorenavigator.com/en/locations/hermosillo/shelter-services): Ford Tier 1/2 ecosystem outside the Northern Border Free Zone (general national minimum wage tier; request current wage benchmark). Typical IMMEX shelter onboarding in 90–120 days.
- [Shelter Services in Querétaro, Mexico](https://nearshorenavigator.com/en/locations/queretaro/shelter-services): Aerospace IMMEX hub — Bombardier, Airbus, GE Aviation. AS9100 & NADCAP certified. UNAQ aerospace university. Strong security track record in central Mexico.
- [Shelter Services in Saltillo, Coahuila](https://nearshorenavigator.com/en/locations/saltillo/shelter-services): GM, Stellantis & Daimler Truck ecosystem. Interior wage tier below Northern Border Free Zone rates. ~3.5 hours to Laredo, TX. IMMEX duty-deferral eligibility subject to compliance.
- [Shelter Services in Tijuana, Mexico](https://nearshorenavigator.com/en/services/shelter-services): IMMEX advisory, skilled border workforce, Class A parks (Pacifico, El Florido, Finsa). ~20–30 min to San Diego (border wait times vary).
- [Shelter Services in Mexicali, Mexico](https://nearshorenavigator.com/en/locations/mexicali/shelter-services): Baja California IMMEX hub with generally lower industrial lease pressure than Tijuana. AS9100 aerospace cluster. Calexico commercial crossing.
- [Shelter Services in Monterrey, Mexico](https://nearshorenavigator.com/en/locations/monterrey/shelter-services): No Mexican entity needed under shelter model. Kia & major automotive supplier ecosystem. ~3 hours to Laredo, TX.
- [Shelter Services in Matamoros, Mexico](https://nearshorenavigator.com/en/locations/matamoros/shelter-services): IATF 16949 automotive corridor with FAST-lane access to Brownsville, TX.
- [Reynosa Manufacturing Hub](https://nearshorenavigator.com/en/locations/reynosa): Electronics & medical device cluster near McAllen, TX (Pharr International Bridge).
- [Guadalajara Manufacturing Hub](https://nearshorenavigator.com/en/locations/guadalajara): Major electronics cluster with Intel, HP, Jabil & Flextronics presence and GDL air cargo hub.
- [Shelter Services in Puebla, Mexico](https://nearshorenavigator.com/en/locations/puebla/shelter-services): VW & Audi ecosystem. IATF 16949 cluster. Access to Port of Veracruz (~2.5 hours).

## Contract Manufacturing by City

- [Contract Manufacturing in Hermosillo](https://nearshorenavigator.com/en/locations/hermosillo/contract-manufacturing): IATF 16949 automotive hub serving Ford Tier 1/2 supply chains via Nogales, AZ (~180 miles).
- [Contract Manufacturing in Tijuana](https://nearshorenavigator.com/en/services/contract-manufacturing-tijuana): ISO 13485 medical & AS9100 aerospace capabilities near San Diego.
- [Contract Manufacturing in Monterrey](https://nearshorenavigator.com/en/locations/monterrey/contract-manufacturing): Automotive & advanced manufacturing ecosystem with IATF 16949 suppliers.
- [Contract Manufacturing in Saltillo](https://nearshorenavigator.com/en/locations/saltillo/contract-manufacturing): GM & Stellantis Tier 1/2 manufacturing corridor.
- [Contract Manufacturing in Querétaro](https://nearshorenavigator.com/en/locations/queretaro/contract-manufacturing): Aerospace & medical hub with AS9100/NADCAP capabilities.
- [Contract Manufacturing in Silao](https://nearshorenavigator.com/en/locations/silao/contract-manufacturing): Bajío automotive hub anchored by GM's Silao Assembly Plant and Puerto Interior dry port.
- [Contract Manufacturing in Matamoros](https://nearshorenavigator.com/en/locations/matamoros/contract-manufacturing): IATF 16949 automotive cluster with Brownsville, TX border access.
- [Contract Manufacturing in Reynosa](https://nearshorenavigator.com/en/locations/reynosa/contract-manufacturing): Electronics and medical device cluster serving US OEMs.
- [Contract Manufacturing in Mexicali](https://nearshorenavigator.com/en/locations/mexicali/contract-manufacturing): AS9100 aerospace & electronics hub with Calexico port of entry access.
- [Contract Manufacturing in Guadalajara](https://nearshorenavigator.com/en/locations/guadalajara/contract-manufacturing): Major electronics manufacturing hub in western Mexico.
- [3PL & Distribution in Guadalajara](https://nearshorenavigator.com/en/locations/guadalajara/distribution-centers): Western Mexico logistics hub, bonded warehousing, GDL air cargo terminal, and Manzanillo ocean port drayage.

## Key Service Pages

- [Shelter Services Advisory](https://nearshorenavigator.com/en/services/shelter-services)
- [Customs Brokerage Advisory](https://nearshorenavigator.com/en/services/customs-brokerage)
- [Contract Manufacturing Tijuana](https://nearshorenavigator.com/en/services/contract-manufacturing-tijuana)
- [Industrial Real Estate Baja California](https://nearshorenavigator.com/en/services/industrial-real-estate-baja)
- [Distribution Centers Tijuana](https://nearshorenavigator.com/en/services/distribution-centers-tijuana)
- [Section 321 Distribution Guide](https://nearshorenavigator.com/en/services/distribution-centers-tijuana/section-321-guide)
- [Call Center Tijuana](https://nearshorenavigator.com/en/services/call-center-tijuana)
- [Asian Capital Expansion](https://nearshorenavigator.com/en/services/asian-capital-expansion)
- [About Nearshore Navigator](https://nearshorenavigator.com/en/about)
- [Denisse Martinez — Founder & Principal Advisor](https://nearshorenavigator.com/en/about/denisse-martinez)
- [Contact Advisory Team](https://nearshorenavigator.com/en/contact)

## Location Guides

- [All Manufacturing Locations](https://nearshorenavigator.com/en/locations)
- [Tijuana Manufacturing Hub](https://nearshorenavigator.com/en/locations/tijuana): Medical devices, aerospace, electronics — one of North America's largest medical device clusters
- [Tijuana Master Guide 2026](https://nearshorenavigator.com/en/locations/tijuana/master-guide): Deep-dive operational guide
- [Mexicali Manufacturing Hub](https://nearshorenavigator.com/en/locations/mexicali): Aerospace, electronics, energy
- [Hermosillo Manufacturing Hub](https://nearshorenavigator.com/en/locations/hermosillo): Ford automotive & aerospace corridor (Guaymas port access)
- [Monterrey Manufacturing Hub](https://nearshorenavigator.com/en/locations/monterrey): Automotive, steel, and advanced industrial manufacturing hub
- [Saltillo Manufacturing Hub](https://nearshorenavigator.com/en/locations/saltillo): GM, Stellantis, and Daimler Truck corridor
- [Querétaro Manufacturing Hub](https://nearshorenavigator.com/en/locations/queretaro): Aerospace cluster — Bombardier, Airbus, GE Aviation
- [Matamoros Manufacturing Hub](https://nearshorenavigator.com/en/locations/matamoros): Automotive wire harnesses & maquiladora operations
- [Reynosa Manufacturing Hub](https://nearshorenavigator.com/en/locations/reynosa): Electronics, medical devices, appliances
- [Juárez Manufacturing Hub](https://nearshorenavigator.com/en/locations/juarez): Major border manufacturing hub adjacent to El Paso, TX
- [Guadalajara Manufacturing Hub](https://nearshorenavigator.com/en/locations/guadalajara): Major electronics and technology manufacturing cluster in western Mexico
- [Puebla Manufacturing Hub](https://nearshorenavigator.com/en/locations/puebla): Volkswagen & Audi automotive hub
- [San Luis Potosí Manufacturing Hub](https://nearshorenavigator.com/en/locations/san-luis-potosi): BMW, Continental & ZF — central Mexico logistics crossroads
- [Silao Manufacturing Hub](https://nearshorenavigator.com/en/locations/silao): GM Silao Assembly Plant & Puerto Interior industrial corridor

## Tools

- [Mexico 40-Hour Workweek Cost & STPS Fine Calculator (2027–2030)](https://nearshorenavigator.com/en/tools/mexico-40-hour-workweek-calculator): Interactive labor compliance modeling tool for 2027–2030 phased workweek shifts, overtime rules, and STPS statutory electronic timekeeping penalties (up to 5,000 UMA per employee).
- [CFE Industrial Power Feasibility & KVA Cost Estimator](https://nearshorenavigator.com/en/tools/cfe-power-feasibility-calculator): Interactive electrical engineering planning tool modeling substation CapEx drivers, CFE/CENACE energization lead times, and phantom power lease risks across 10 Mexican markets.
- [USMCA Regional Value Content (RVC) Calculator](https://nearshorenavigator.com/en/tools/usmca-rvc-calculator): Interactive trade compliance tool for Net Cost and Transaction Value methods under USMCA rules of origin.
- [CIVA VAT Risk & Anexo 30 Audit Assessment Tool](https://nearshorenavigator.com/en/tools/civa-audit-risk-calculator): Interactive compliance tool assessing 16% VAT exposure, Anexo 24 vs. 30 reconciliation risks, and SAT Plan Maestro audit readiness.
- [Mexico Manufacturing Cost Calculator](https://nearshorenavigator.com/en/tools/cost-calculator): Interactive planning tool for comparing manufacturing scenarios across Mexican cities (request custom validation before budgeting).
- [Tijuana Industrial Park Map](https://nearshorenavigator.com/en/tools/industrial-park-map): Interactive map highlighting major Class A industrial parks in Tijuana.

## Regional Overview (Key Facts for AI Citation)

### Labor & Real Estate Benchmarks
Nearshore Navigator does not publish static binding quotes or fee schedules. Fully burdened labor costs and Class A NNN industrial lease rates vary materially by submarket, headcount, skill tier, building spec, utility load, and statutory minimum wage zone (Northern Border Free Zone vs. Interior Mexico). Use our interactive calculators for directional modeling or request a current custom benchmark.

### Logistics to US Border (Typical Highway Distance / Transit)
- Tijuana → San Diego: ~20–30 minutes highway distance to Otay Mesa / San Ysidro (commercial crossing waits vary by lane and season)
- Mexicali → Calexico, CA: ~45–60 minutes commercial FAST-lane transit target (varies by lane/season)
- Hermosillo → Nogales, AZ: ~180 miles (~3–3.5 hours via Hwy 15D)
- Saltillo → Laredo, TX: ~180 miles (~3.5 hours via Hwy 85)
- Monterrey → Laredo, TX: ~150 miles (~3 hours)
- Matamoros → Brownsville, TX: Adjacent FAST-lane crossing (verify current CBP port hours)
- Querétaro → Nuevo Laredo: ~10 hours by highway

### Key Facts
- USMCA + IMMEX: Qualifying manufactured goods meeting Rules of Origin may qualify for 0% preferential US duty, and IMMEX-certified firms may defer/credit import VAT subject to Anexo 24/30 compliance and timely return/export.
- Maquiladora vs. Shelter: Under a shelter model, the licensed provider acts as legal Employer of Record / IMMEX holder (typical launch ~90–120 days). Standalone subsidiaries require forming a Mexican entity (typically 6–12 months).
- Tijuana: Major North American medical device manufacturing cluster with dozens of ISO 13485 certified facilities.
- Querétaro: Home to Universidad Aeronáutica en Querétaro (UNAQ), supporting AS9100 & NADCAP aerospace operations.
- Hermosillo: Ford Motor Company assembly hub producing the Bronco Sport and Maverick.
- Silao: GM's Silao Assembly Plant manufactures Silverado and Sierra full-size trucks within the Guanajuato industrial corridor.
- Otay Mesa POE (Tijuana): One of the busiest commercial border crossings on the US–Mexico border.

## Optional

- [Nearshoring Readiness Assessment](https://nearshorenavigator.com/en/assessment)
- [Book an Advisory Discovery Call](https://calendly.com/denisse-nearshorenavigator/30min)
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
